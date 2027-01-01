---
title: "NJEMU CPS3"
description: "CPS-3 arcade emulator for the PSP, covering Street Fighter III and the other boards' games."
updated: 2026-12-31
emulates: ["Arcade"]
target: "psp"
authors:
  - kiwanowski
  - id: nj
    role: "NJEMU"
  - id: phoe-nix
    role: "NJEMU"
  - id: francisco-javier-trujillo-mata
    role: "NJEMU"
  - finalburn-neo-team
  - id: notaz
    role: "PicoDrive SH-2 recompiler"
  - id: irixxxx
    role: "PicoDrive SH-2 recompiler"
stage: released
status: "Released, active (v1.0.3)"
technique: "SH-2 dynarec with a MIPS back end; the Media Engine draws about half of each frame"
basedOn: "NJEMU, FinalBurn Neo's CPS-3 driver and PicoDrive's SH-2 recompiler"
source: "https://github.com/kiwanowski/NJEMU-CPS3"
website: "https://github.com/kiwanowski/NJEMU-CPS3/releases"
updates:
  - date: 2026-12-31
    version: "v1.0.3"
    text: "Faster, and clone sets that failed before now start."
    url: "https://github.com/kiwanowski/NJEMU-CPS3/releases/tag/v1.0.3"
---

Game code runs through PicoDrive's SH-2 recompiler, and drawing is shared between the PSP's two processors. Graphics that do not fit in memory are copied to the memory stick on first launch and read in blocks as needed. It needs a 64 MB PSP (PSP-2000 or later), custom firmware, a raised CPU clock and FinalBurn Neo or MAME ROM sets.

The author gives no overall frame rate. The readme recommends 333 MHz or an overclock and says games run well below full speed at the default 222 MHz; the technical notes include timings taken on a PSP-3000 at 454 MHz.
