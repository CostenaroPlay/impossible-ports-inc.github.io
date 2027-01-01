---
title: "X-Men 2: Clone Wars"
description: "The Mega Drive game recompiled to run natively on the N64, at 60fps and now for up to 4 players."
updated: 2027-01-01
game: "X-Men 2: Clone Wars (Headgames / Sega, 1995)"
platform: "Mega Drive / Genesis"
target: "n64"
authors: [sunshinin11]
stage: released
status: "v1.0.1"
basedOn: "crabsmack/xmen2-pc static recompilation (segagenesisrecomp), built with libdragon"
ownFiles: true
source: "https://github.com/Sunshinin11/X-men-2-clone-wars-64"
image: /images/ports/x-men-2-clone-wars-n64.jpg
imageCredit:
  name: "Sunshinin11"
  url: "https://github.com/Sunshinin11/X-men-2-clone-wars-64"
updates:
  - date: 2027-01-01
    version: "v1.0.1"
    text: "A one-click builder for Windows makes the ROM. The game is the same as in v1.0.0."
    url: "https://github.com/Sunshinin11/X-men-2-clone-wars-64/releases/tag/v1.0.1"
---

The 68000 game code was translated to C, the RDP draws the graphics and the GEMS sound driver runs on the RSP. It runs at 60fps with 1-2 players and 30fps with 3-4, which the original never supported. Needs the Expansion Pak and a ROM built from your own cartridge dump.
