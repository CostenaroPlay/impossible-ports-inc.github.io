# impossibleports.org

The [Impossible Ports Inc](https://impossibleports.org) website, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # local preview
npm test         # search tests
npm run build    # type check and build into dist/
npm run previews # render link preview images into dist/og/, after a build (needs Chrome)
```

Pushing to `main` builds and deploys the site with GitHub Actions. Pull requests are built, not deployed.

## Add or update a port

One Markdown file per port in `src/content/ports/`; the file name becomes the URL. Please open one PR per port.

We do not list ports based on leaked source code. Decompilations, open-source engines and original code are fine.

```md
---
title: My Port
description: One sentence for the card.
updated: 2026-12-21        # latest release, not last commit; sets the order
game: The Original Game
platform: Nintendo 64      # optional, platform of the version it is ported from
alsoOn: [naomi]            # optional, others that it, or a build of it, has been shown to run on; each gets a point on the leaderboard
target: saturn             # optional, the console it runs on; dreamcast if left out. A file name from src/content/consoles/
authors: [someone]         # file names from src/content/authors/, see below
stage: released            # or upcoming: announced, or still early in development
status: Playable
basedOn: some decompilation # optional
ownFiles: true             # optional, needs the player's own game files
source: https://github.com/someone/my-port # optional
website: https://example.com # optional
youtube:                   # optional, up to 3; the author's own video first, then press coverage
  - url: https://www.youtube.com/watch?v=xxxxxxxxxxx
    title: Title of the video
    channel: Name of the channel
onlineBuilder: https://example.com/build # optional, builds a disc image in the browser
image: /images/my-port.jpg # optional, in public/images; otherwise a title card is drawn
imageCredit:               # optional
  name: someone
  url: https://example.com/where-it-comes-from
---

Longer description.
```

Emulators that run on a console go in `src/content/emulators/`, in the same format, one PR each. Leave out `game`, `platform`, `ownFiles` and `onlineBuilder`, and add:

```yaml
emulates: [Saturn]         # the systems it runs
target: dreamcast          # the console it runs on
technique: Dynamic recompiler # optional
bios: required             # optional; required, optional or none
plays: [some-port]         # optional, listed ports it has been shown to run; "all" for a complete, pure FPGA core
playsNot: [other-port]     # optional, exceptions to "all"
```

## Add homebrew or an independent release

- **Homebrew**, in `src/content/homebrew/`: original games and utilities by the community.
- **Independently published**, in `src/content/independent/`: games sold or published without the console maker's official SDK or licence, after the console's commercial life. If a homebrew game got such a release, it goes here only.

Ports of existing games go with the ports, and emulators with the emulators. Not for us: ROM hacks, bootlegs, and unlicensed games from the console's own commercial era.

The format is that of a port, one PR each. Leave out `game`, `platform`, `ownFiles` and `onlineBuilder`, and add:

```yaml
type: game                 # or utility
genre: Shoot 'em up        # optional
sdk: KallistiOS            # optional, what it is built with
free: true                 # optional
coverage: https://example.com/article # optional, an article, when there is no page of its own
media: [disc, download]    # optional, independent releases only; cartridge, disc or download
authors:
  - someone
  - id: some-publisher
    role: Publisher
```

They are listed for each console and on author pages, but do not score on the leaderboard.

If only the month or the year of the latest release is known, use its first day and say so. This works for everything in the catalogue:

```yaml
updated: 2007-01-01
updatedIn: year            # or month
```

When something that is listed gets a newer release, change `updated`, `status` and whatever the text no longer has right, and add a notice. It stays on the page; the newest is shown first:

```yaml
updates:
  - date: 2026-12-31
    version: v0.2.0
    text: What the release brought, in a sentence or two.
    url: https://github.com/someone/my-port/releases/tag/v0.2.0 # optional, its release notes
```

## Add an author

People and teams are in `src/content/authors/`; the file name is what `authors` refers to, and becomes the URL. Everything else on their page follows from the other files: what they made, who they work with, their consoles, and the members of a team.

```yaml
name: someone
kind: team                 # only for a team
aliases: [other name]      # optional, only names they use in public themselves
website: https://example.com # optional
blog: https://example.com/blog # optional
github: someone            # optional, user or organisation name
teams: [some-team]         # optional, file names of the teams they are in
communities:               # optional, where they are active; file names from src/content/communities/
  - segaxtreme
  - id: atariage
    profile: https://example.com/their-page-there
```

When someone did a part of the work, say which:

```yaml
authors:
  - someone
  - id: someone-else
    role: Sound
```

Do not connect a nickname to a real name unless that person does so in public. We change or remove a page when its author asks.

## Add a console or a community

Consoles are in `src/content/consoles/`; the file name is what `target` refers to.

```yaml
name: Saturn
order: 20                  # place in lists, lowest first
```

If a console runs the releases of another one through some program, say so with `runs`, and they all count for it:

```yaml
runs:
  console: dreamcast
  via: DreamShell
  url: https://github.com/DC-SWAT/DreamShell
  except: [some-emulator]  # optional, ports and emulators that do not work this way
```

The community at the centre of each console is in `src/content/communities/`, with a one line note as the text. A console has one community. Leave out `consoles` for a general one, which only shows on author pages. The others are shown on `/central/`, and on every port and emulator page.

```md
---
name: SpritesMind
url: https://gendev.spritesmind.net/forum/
consoles: [megadrive, segacd, '32x']
---

What people find there.
```

A `chat` link to its Discord server is optional. A project with a community of its own, like DreamShell, names it with `community: dc-swat`; it is then shown before the one of the console.

The leaderboard counts by itself. A console gets a point for each port and emulator that runs on it, and for each port that its emulators play. Consoles with `fpga: true`, like MiSTer, have a leaderboard of their own.

## Images

For `image`, use a screenshot of the port itself, not the original game or its box art, at most 800 pixels wide, and credit it.

Leave out what the author has not said, rather than guessing.

The home page shows the 5 most recently updated released ports and the 2 most recently updated upcoming ones. The list tracks releases, not code drops: change `updated` when a port gets a new release, not when its repository changes. For an upcoming port, use the date of the author's latest announcement.

## Add a news entry

One Markdown file per entry in `src/content/news/`, with `title`, `description`, `date`, and optionally `image` and `imageAlt`. The home page shows the newest 3. Please open one PR per entry.
