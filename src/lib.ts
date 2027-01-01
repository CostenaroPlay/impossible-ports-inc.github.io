import { getCollection, type CollectionEntry } from 'astro:content';
import { KINDS } from './kinds';
import { rankApart, score } from './leaderboard';

/** Anything in the catalogue. */
export type Project = CollectionEntry<'ports' | 'emulators' | 'homebrew' | 'independent'>;

/** Homebrew and independent releases: made for the console, so they come from nowhere else. */
export type Original = CollectionEntry<'homebrew' | 'independent'>;

/** What it brings to the console: the platform a port comes from, or the systems an emulator runs. */
export const origins = (project: Project): string[] =>
  project.collection === 'emulators'
    ? project.data.emulates
    : 'platform' in project.data && project.data.platform
      ? [project.data.platform]
      : [];

/** The consoles and arcade boards it was made for, the main one first. */
export const madeFor = ({ data }: Project): string[] => [...new Set([data.target, ...data.alsoOn])];

/** Consoles that run the releases of another one. */
export const loaders = (await getCollection('consoles'))
  .sort((a, b) => a.data.order - b.data.order)
  .flatMap(({ id, data }) => (data.runs ? [{ key: id, name: data.name, ...data.runs }] : []));

/** The consoles that run it too, through a program that loads the releases of another console. */
export const loadedOn = (project: Project) =>
  loaders.filter(
    ({ key, console, except }) =>
      project.data.stage === 'released' &&
      // Tools often need the hardware of the console itself.
      !('type' in project.data && project.data.type === 'utility') &&
      madeFor(project).includes(console) &&
      !except.includes(project.id) &&
      !madeFor(project).includes(key),
  );

/** Every console and arcade board it runs on, the main one first. */
export const hosts = (project: Project): string[] => [
  ...madeFor(project),
  ...loadedOn(project).map(({ key }) => key),
];

export interface Emulation {
  port: CollectionEntry<'ports'>;
  emulator: CollectionEntry<'emulators'>;
}

let emulations: Promise<Emulation[]> | undefined;

/** Which port runs under which emulator, from what the emulators say they play. */
export const getEmulations = () => (emulations ??= emulate());

async function emulate() {
  const keys = new Map((await getConsoles()).flatMap(({ id, data }) => [data.name, ...data.aka].map((name) => [name, id])));
  const ports = await getPorts();
  return (await getEmulators()).flatMap((emulator) => {
    const { emulates, plays, playsNot } = emulator.data;
    const systems = emulates.map((name) => keys.get(name));
    const fits = (port: Project) => madeFor(port).some((key) => systems.includes(key));
    const wrong = plays !== 'all' && ports.find((port) => plays.includes(port.id) && !fits(port));
    if (wrong) throw new Error(`emulators/${emulator.id}.md: ${wrong.id} is not for a system it emulates.`);
    return ports
      .filter((port) =>
        plays === 'all'
          ? fits(port) && port.data.stage === 'released' && !playsNot.includes(port.id)
          : plays.includes(port.id),
      )
      .map((port) => ({ port, emulator }));
  });
}

const byUpdated = (a: Project, b: Project) =>
  b.data.updated.valueOf() - a.data.updated.valueOf() || a.id.localeCompare(b.id);

export const getNews = async () =>
  (await getCollection('news')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );

export const getPorts = async () => (await getCollection('ports')).sort(byUpdated);

export const getEmulators = async () => (await getCollection('emulators')).sort(byUpdated);

/** The whole catalogue. */
export const getProjects = async (): Promise<Project[]> =>
  (await Promise.all(KINDS.map(({ key }) => getCollection(key)))).flat().sort(byUpdated);

export const getConsoles = async () =>
  (await getCollection('consoles')).sort((a, b) => a.data.order - b.data.order);

/** Display names by key, in display order. */
export const getConsoleNames = async (): Promise<Record<string, string>> =>
  Object.fromEntries((await getConsoles()).map(({ id, data }) => [id, data.name]));

/** The homes of the consoles, in the order of the consoles. */
export const getCommunities = async () => {
  const order = (await getConsoles()).map(({ id }) => id);
  const communities = (await getCollection('communities')).filter(({ data }) => data.consoles.length);
  const covered = communities.flatMap(({ data }) => data.consoles);
  const twice = covered.find((key, i) => covered.indexOf(key) !== i);
  if (twice) throw new Error(`More than one community in src/content/communities has ${twice}.`);
  const first = (consoles: string[]) => Math.min(...consoles.map((key) => order.indexOf(key)));
  return communities.sort((a, b) => first(a.data.consoles) - first(b.data.consoles));
};

export type Author = CollectionEntry<'authors'>;

/** An author, and all that follows from what the files say about them. */
export interface Profile {
  author: Author;
  /** What they are credited on, last updated first. */
  works: Project[];
  /** For a team: who is in it, and what they are credited on without it. */
  members: Author[];
  memberWorks: Project[];
  teams: Author[];
  /** Credited together, most often first. */
  partners: { author: Author; count: number }[];
  /** Keys of the consoles they work on, in display order. */
  consoles: string[];
  communities: { community: CollectionEntry<'communities'>; profile?: string }[];
}

const byName = (a: Author, b: Author) =>
  a.data.name.localeCompare(b.data.name, 'en', { numeric: true, sensitivity: 'base' });

let profiles: Promise<Map<string, Profile>> | undefined;

/** Every author by key, by name. Worked out once, because every page needs it. */
export const getProfiles = () => (profiles ??= relate());

async function relate() {
  const authors = (await getCollection('authors')).sort(byName);
  const projects = await getProjects();
  const consoles = (await getConsoles()).map(({ id }) => id);
  const communities = new Map((await getCollection('communities')).map((c) => [c.id, c]));
  const byKey = new Map(authors.map((author) => [author.id, author]));

  const works = new Map<string, Project[]>(authors.map(({ id }) => [id, []]));
  const together = new Map<string, Map<string, number>>(authors.map(({ id }) => [id, new Map()]));
  for (const project of projects) {
    const ids = [...new Set(project.data.authors.map(({ id }) => id))];
    for (const id of ids) {
      works.get(id)!.push(project);
      const counts = together.get(id)!;
      for (const other of ids) if (other !== id) counts.set(other, (counts.get(other) ?? 0) + 1);
    }
  }
  for (const { id, data } of authors) {
    for (const team of data.teams) {
      if (byKey.get(team)!.data.kind !== 'team') throw new Error(`authors/${id}.md: ${team} is not a team.`);
    }
  }

  return new Map(
    authors.map((author): [string, Profile] => {
      const own = works.get(author.id)!;
      const members = authors.filter(({ data }) => data.teams.includes(author.id));
      const theirs = new Set(members.flatMap(({ id }) => works.get(id)!));
      const targets = new Set(own.flatMap(madeFor));
      return [
        author.id,
        {
          author,
          works: own,
          members,
          memberWorks: projects.filter((project) => theirs.has(project) && !own.includes(project)),
          teams: author.data.teams.map((id) => byKey.get(id)!).sort(byName),
          partners: [...together.get(author.id)!]
            .map(([id, count]) => ({ author: byKey.get(id)!, count }))
            .sort((a, b) => b.count - a.count || byName(a.author, b.author)),
          consoles: consoles.filter((key) => targets.has(key)),
          communities: author.data.communities.map(({ id, profile }) => ({ community: communities.get(id)!, profile })),
        },
      ];
    }),
  );
}

/** For counting guests, hosts and pairings. */
export const entryOf = (project: Project) => ({
  kind: project.collection,
  hosts: hosts(project),
  platforms: origins(project),
});

/** The consoles by how many ports and emulators they run, best first, and then the FPGA ones. The rest was made for them anyway. */
export const getRanking = async () => {
  const names = await getConsoleNames();
  const scoring = [...(await getPorts()), ...(await getEmulators())];
  const fpga = new Set((await getConsoles()).filter(({ data }) => data.fpga).map(({ id }) => id));
  return rankApart(score(scoring, await getEmulations(), hosts), fpga).map((r) => ({ ...r, name: names[r.target] }));
};
