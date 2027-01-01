import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readdirSync } from 'node:fs';

/** One of the files in a folder, by its name. A typo in one stops the build. */
const keyOf = (folder: string) => {
  const keys = readdirSync(`./src/content/${folder}`)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.slice(0, -'.md'.length));
  return z.enum(keys as [string, ...string[]], { error: ({ input }) => `There is no ${folder}/${input}.md` });
};
const consoleKey = keyOf('consoles');
const authorKey = keyOf('authors');
const portKey = keyOf('ports');

const consoles = defineCollection({
  loader: glob({ base: './src/content/consoles', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    /** Other names that emulators have for it, or for the models that share its ports. */
    aka: z.array(z.string()).default([]),
    /** Is it built around an FPGA, which becomes other consoles? These have a leaderboard of their own. */
    fpga: z.boolean().default(false),
    /** Place in lists, lowest first. */
    order: z.number(),
    /** Another console whose releases it runs too, and the program that makes it so. Each counts for it. */
    runs: z
      .object({
        console: consoleKey,
        via: z.string(),
        url: z.url(),
        /** Ports and emulators that do not work this way. */
        except: z.array(z.union([portKey, keyOf('emulators')])).default([]),
      })
      .optional(),
  }),
});

const communities = defineCollection({
  loader: glob({ base: './src/content/communities', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    url: z.url(),
    /** Its Discord server. */
    chat: z.url().optional(),
    /** Consoles it is the home of. A console has one community. None for a general one. */
    consoles: z.array(consoleKey).default([]),
  }),
});

const authors = defineCollection({
  loader: glob({ base: './src/content/authors', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(['person', 'team']).default('person'),
    /** Other names they go by in public. Search finds them too. */
    aliases: z.array(z.string()).default([]),
    website: z.url().optional(),
    blog: z.url().optional(),
    /** GitHub user or organisation name. */
    github: z.string().optional(),
    /** Teams they are in. The team's page lists its members by itself. */
    teams: z.array(authorKey).default([]),
    /** Where they are active, with their own page there if it is public. */
    communities: z
      .array(
        z.union([
          keyOf('communities').transform((id) => ({ id, profile: undefined })),
          z.object({ id: keyOf('communities'), profile: z.url().optional() }),
        ]),
      )
      .default([]),
  }),
});

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
  }),
});

/** Fields that everything in the catalogue shares. */
const project = {
  title: z.string(),
  description: z.string(),
  /** Latest release, not last commit. For upcoming ones, the latest announcement. Sets the order. */
  updated: z.coerce.date(),
  /** Set when only the month or the year is known. The date is then its first day. */
  updatedIn: z.enum(['month', 'year']).optional(),
  /** Console it runs on. */
  target: consoleKey.default('dreamcast'),
  /** Other consoles and arcade boards that it, or a build of it, has been shown to run on. */
  alsoOn: z.array(consoleKey).default([]),
  /** Files in src/content/authors, with what they did if it is not the whole thing. */
  authors: z
    .array(
      z.union([
        authorKey.transform((id) => ({ id, role: undefined })),
        z.object({ id: authorKey, role: z.string().optional() }),
      ]),
    )
    .min(1),
  /** upcoming = announced, or still early in development. */
  stage: z.enum(['released', 'upcoming']),
  status: z.string(),
  basedOn: z.string().optional(),
  source: z.url().optional(),
  website: z.url().optional(),
  /** Its own community, shown before the one of its console. */
  community: keyOf('communities').optional(),
  /** An article about it, for when it has no page of its own. */
  coverage: z.url().optional(),
  /** Up to 3 videos. Put the author's own first, then press coverage. */
  youtube: z
    .array(
      z.object({
        url: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/),
        title: z.string(),
        channel: z.string(),
      }),
    )
    .max(3)
    .default([]),
  /** Optional image in /public. Without one, a title card is drawn. */
  image: z.string().optional(),
  /** Who made the image, and the page it comes from. */
  imageCredit: z.object({ name: z.string(), url: z.url() }).optional(),
  /** What newer releases brought since it was listed, shown as a notice on its page. */
  updates: z
    .array(
      z.object({
        date: z.coerce.date(),
        version: z.string(),
        text: z.string(),
        /** Its release notes. */
        url: z.url().optional(),
      }),
    )
    .default([]),
};

const ports = defineCollection({
  loader: glob({ base: './src/content/ports', pattern: '**/*.md' }),
  schema: z.object({
    ...project,
    game: z.string(),
    /** Platform of the version the port is based on. Leave out if the author has not said. */
    platform: z.string().optional(),
    /** Does it need the player's own game files? Leave out if the author has not said. */
    ownFiles: z.boolean().optional(),
    /** Page that builds a disc image from the player's own files, in the browser. */
    onlineBuilder: z.url().optional(),
  }),
});

const emulators = defineCollection({
  loader: glob({ base: './src/content/emulators', pattern: '**/*.md' }),
  schema: z.object({
    ...project,
    /** Systems it emulates. */
    emulates: z.array(z.string()).min(1),
    /**
     * Listed ports it has been shown to run, which then count for its console too. "all" is for pure
     * FPGA cores, which rebuild the console itself: every released port for the systems it runs.
     */
    plays: z.union([z.literal('all'), z.array(portKey)]).default([]),
    /** Ports that are known not to work, when it plays "all". */
    playsNot: z.array(portKey).default([]),
    /** How it works, like "Dynamic recompiler". */
    technique: z.string().optional(),
    /** Does it need a BIOS dump? Leave out if the author has not said. */
    bios: z.enum(['required', 'optional', 'none']).optional(),
  }),
});

/** Fields that homebrew and independent releases share. */
const original = {
  ...project,
  type: z.enum(['game', 'utility']),
  /** Like "Shoot 'em up" or "Music tracker". */
  genre: z.string().optional(),
  /** What it is built with, like KallistiOS. */
  sdk: z.string().optional(),
  /** Can it be had for free? Leave out if the author has not said. */
  free: z.boolean().optional(),
};

/** Original games and utilities by the community. */
const homebrew = defineCollection({
  loader: glob({ base: './src/content/homebrew', pattern: '**/*.md' }),
  schema: z.object(original),
});

/** Published without the console maker's official SDK. The publisher is an author with that role. */
const independent = defineCollection({
  loader: glob({ base: './src/content/independent', pattern: '**/*.md' }),
  schema: z.object({
    ...original,
    /** What it came out on. */
    media: z.array(z.enum(['cartridge', 'disc', 'download'])).default([]),
  }),
});

export const collections = { authors, consoles, communities, news, ports, emulators, homebrew, independent };
