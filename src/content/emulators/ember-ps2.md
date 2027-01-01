---
title: "Ember"
description: "A PlayStation emulator that runs on the PlayStation 2 from USB, memory card adapters or hard disk."
updated: 2026-12-31
emulates: ["PlayStation"]
target: "ps2"
authors: [gageformer]
stage: released
status: "Released, in active development (v0.812)"
technique: "Dynamic recompiler (PS1 MIPS to PS2 MIPS), with memory mapped through the PS2 MMU"
basedOn: "Described by its author as a personal project; no upstream emulator is stated."
bios: required
source: "https://github.com/Gageformer/Ember"
website: "https://gageformer.github.io/Ember/"
youtube:
  - url: https://www.youtube.com/watch?v=GaJn694D9LA
    title: "PSBBN Update: Goodbye POPStarter! Hello Ember, RetroAchievements, RiptOPL & More!"
    channel: "CosmicScale"
  - url: https://www.youtube.com/watch?v=9oE6MpSWNFc
    title: "EMBER PS1 emulator for PS2: 480p mode"
    channel: "ragen-fio"
image: /images/emulators/ember-ps2.jpg
imageCredit:
  name: "ragen-fio"
  url: "https://www.youtube.com/watch?v=9oE6MpSWNFc"
updates:
  - date: 2026-12-31
    version: "v0.812"
    text: "Fixes problems that came with v0.81: a freeze with the BIOS for some users, exiting games, and graphics corruption. Input delay is slightly lower."
    url: "https://github.com/Gageformer/Ember/releases/tag/v0.812"
---

Ember compiles PS1 code into PS2 code at run time and maps the PS1's memory layout onto the PS2's memory manager, leaving graphics and sound to the PS2's own chips where possible. It loads CUE/BIN disc images and needs a PS1 BIOS dump supplied by the user. It is free but closed source.

The author says most games run at full speed, based on PS2 performance counters, with Spyro and Crash locked at 30 fps. The author also says some games can still hang, a few movies run slowly, and the heaviest scenes can dip.
