---
title: "Pilotwings 64"
description: "A native MiSTer build of Pilotwings 64 with higher resolutions, widescreen and a 60 fps option."
updated: 2026-12-31
game: "Pilotwings 64"
platform: "Nintendo 64"
target: mister
authors:
  - id: turbochop
    role: "MiSTer port"
  - id: n64decomp-pw64-contributors
    role: "Decompilation"
stage: released
status: "Released, version 0.1.3"
basedOn: "n64decomp/pw64"
ownFiles: true
source: "https://github.com/Turbochop/pilotwings64-pinedra"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/pilotwings64"
updates:
  - date: 2026-12-31
    version: "0.1.3"
    text: "Aircraft shadows no longer jump ahead over steep ground, the floating pads in the Rocket Belt tests are back, and the picture stays steady between screens."
    url: "https://github.com/pinedra-collection/collection/releases/tag/v20261231b"
---

The port compiles the Nintendo 64 decompilation for the MiSTer's ARM and draws it with the Pinedra GPU core. It offers 640x480, 1024x768 and 1280x720 modes at 30 or 60 fps, plus an analogue camera. It needs a dump of the player's own US cartridge.
