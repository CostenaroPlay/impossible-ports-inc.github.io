---
title: "Ratchet & Clank"
description: "The first PS2 Ratchet & Clank recompiled to run natively on the PSP."
updated: 2027-01-01
game: "Ratchet & Clank"
platform: "PlayStation 2"
target: "psp"
authors: [psp-ports-lab]
stage: released
status: "Test version 0.2.2; 0.1.3 is the stable one"
basedOn: "Static recompilation of the PS2 executable"
ownFiles: true
source: "https://github.com/psp-ports-lab/ratchet-psp"
updates:
  - date: 2027-01-01
    version: "0.2.2 (test version)"
    text: "Since 0.1.3, the test versions add moving skies and lights from explosions and lamps, draw effects and animations that were missing, and keep what you did on a planet when you return. They were tested in an emulator; the author recommends 0.1.3 to play it safe."
    url: "https://github.com/psp-ports-lab/ratchet-psp/releases/tag/v0.2.2"
---

A builder reads your own European v2.00 PS2 disc and translates the game's code to the PSP's processor, with graphics, sound and saving rewritten for the PSP. All 19 planets load on a PSP-2000, mostly above 25fps, but nobody has finished the game yet. It needs a PSP-2000 or later with custom firmware.
