---
title: "Celeste"
description: "The original 2018 Celeste running on the MiSTer's ARM processor and drawn by an FPGA graphics core."
updated: 2026-12-31
game: "Celeste"
platform: "PC"
target: mister
authors:
  - id: gmcnaught
    role: "MiSTer port"
  - id: johnnyonflame
    role: "Fnapatches"
  - id: catallo
    role: "Pinedra GPU"
stage: released
status: "v0.2.1, in Pinedra Collection"
basedOn: "The game's itch.io Linux build (C# on FNA) with JohnnyonFlame's fnapatches, Mono 6.12 and FNA3D 21.03"
ownFiles: true
source: "https://github.com/gmcnaught/celeste-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/celeste"
updates:
  - date: 2026-12-31
    version: "v0.2.1"
    text: "It can now be installed from Pinedra Collection. The sound takes less processor time, and fewer of the game's files are needed."
    url: "https://github.com/gmcnaught/celeste-mister/releases/tag/v0.2.1"
---

This port runs the game's own Linux build on Mono, with Pinedra GPU's OpenGL ES 2 core drawing it at 320x240. The author measured 13.0 and 15.5 ms per frame in two test rooms, and about 59 frames per second in the prologue's first room and 33 on the title screen with the released build. Pinedra Collection installs it, with your own copy of itch.io's Linux download; Steam's copy does not work.
