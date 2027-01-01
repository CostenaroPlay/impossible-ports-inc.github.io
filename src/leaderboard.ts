/** What one console has on the site. */
export interface Score {
  target: string;
  released: number;
  upcoming: number;
  emulators: number;
  /** Ports for other consoles that run under its emulators. */
  emulated: number;
}
export interface Ranked extends Score {
  rank: number;
  ports: number;
  total: number;
}

interface Counted {
  id: string;
  collection: string;
  data: { target: string; alsoOn: string[]; stage: string };
}

/** Counts ports and emulators for each console they run on. Consoles with neither are left out. */
export function score<T extends Counted>(
  projects: T[],
  emulations: { port: T; emulator: T }[] = [],
  hosts: (project: T) => string[] = ({ data }) => [data.target, ...data.alsoOn],
): Score[] {
  const on = (project: T) => new Set(hosts(project));
  const scores = new Map<string, Score>();
  for (const project of projects) {
    const { collection, data } = project;
    for (const target of on(project)) {
      const entry = scores.get(target) ?? { target, released: 0, upcoming: 0, emulators: 0, emulated: 0 };
      if (collection === 'emulators') entry.emulators++;
      else if (data.stage === 'upcoming') entry.upcoming++;
      else entry.released++;
      scores.set(target, entry);
    }
  }
  // A port counts once for a console, natively or under however many emulators.
  const seen = new Set<string>();
  for (const { port, emulator } of emulations) {
    for (const target of on(emulator)) {
      const key = `${target}/${port.id}`;
      if (on(port).has(target) || seen.has(key)) continue;
      seen.add(key);
      scores.get(target)!.emulated++;
    }
  }
  return [...scores.values()];
}

/** FPGA consoles run what was made for others, so they are ranked among themselves, after the rest. */
export const rankApart = (scores: Score[], fpga: Set<string>) =>
  [false, true].flatMap((is) => rank(scores.filter(({ target }) => fpga.has(target) === is)).map((r) => ({ ...r, fpga: is })));

/** Most ports and emulators first. More ports breaks a tie; a full tie shares the rank. */
export function rank(scores: Score[]): Ranked[] {
  const sorted = scores
    .map((s) => ({ ...s, ports: s.released + s.upcoming, total: s.released + s.upcoming + s.emulators + s.emulated }))
    .sort((a, b) => b.total - a.total || b.ports - a.ports || a.target.localeCompare(b.target));
  let place = 0;
  return sorted.map((s, i) => {
    const above = sorted[i - 1];
    if (!above || above.total !== s.total || above.ports !== s.ports) place = i + 1;
    return { ...s, rank: place };
  });
}
