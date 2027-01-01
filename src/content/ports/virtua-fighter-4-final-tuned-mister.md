---
title: "Virtua Fighter 4: Final Tuned"
description: "A NAOMI 2 arcade fighting game running natively on MiSTer with reduced detail."
updated: 2026-12-31
game: "Virtua Fighter 4: Final Tuned"
platform: "Arcade"
target: mister
authors:
  - id: tourniquet
    role: "MiSTer port"
  - id: djanice1980
    role: "Decompilation"
stage: released
status: "Released, version 0.12.0"
basedOn: "djanice1980/VF4-Final-Tuned-Rev-B-Decomp-Source"
ownFiles: true
source: "https://gitlab.com/DecompRecomp/vf4ft-recomp"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/virtuafighter4"
youtube:
  - url: https://www.youtube.com/watch?v=F-5cseeloPE
    title: "MiSTer FPGA - Pinedra GPU - Virtya Fighter 4 F.T"
    channel: "majisu"
image: /images/ports/virtua-fighter-4-final-tuned-mister.jpg
imageCredit:
  name: "majisu"
  url: "https://www.youtube.com/watch?v=F-5cseeloPE"
updates:
  - date: 2026-12-31
    version: "0.12.0"
    text: "Fights run at up to 60 frames a second instead of 30, buttons answer sooner, and you can play online against another MiSTer."
    url: "https://github.com/pinedra-collection/collection/releases/tag/v20261231"
---

The decompiled arcade game runs on the MiSTer's ARM and is drawn by the Pinedra SPEC VR2 core. Fights run at up to 60 frames per second, and character models, scenes, lighting and ground deformation are simplified to fit a polygon budget. It needs the ARM set to 1000 MHz, above the stock 800 MHz.
