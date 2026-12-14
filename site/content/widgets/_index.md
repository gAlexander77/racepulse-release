---
title: "Widgets"
seoTitle: "Sim Racing Overlay Widgets: Relative, Standings, Track Map & More"
subtitle: "16 free overlay widgets that float over your sim. Here is what each one looks like."
description: "Every RacePulse overlay widget, with a picture of each: Relative, Standings, Track Map, Flat Track Map, Inputs Telemetry, Telemetry Core, Lap Log, Flag Panel, and eight basic widgets. All free."
outputs: ["HTML"]
screenAlt: "All 16 RacePulse widgets arranged on one screen: Standings, Relative, and Lap Log on the left, Flat Track Map and two Flag Panels at the top, Track Map on the right, and Telemetry Core and Inputs Telemetry at the bottom, with the eight basic widgets around them"
screenNote: "Every widget at its default size on a 1920 × 1080 screen. You choose which are on and where they sit."
# Where each widget sits on the 1920 × 1080 screen at the top of the page: its left, top, and width in pixels.
screen:
  - { image: "standings", x: 24, y: 24, w: 654 }
  - { image: "relative", x: 1376, y: 388, w: 520 }
  - { image: "lap-log", x: 24, y: 687, w: 438 }
  - { image: "flat-track-map", x: 702, y: 24, w: 638 }
  - { image: "flag-panel-yellow", x: 726, y: 84, w: 148 }
  - { image: "flag-panel-2", x: 1192, y: 84, w: 148 }
  - { image: "delta", x: 944, y: 90, w: 152 }
  - { image: "track-map", x: 1556, y: 24, w: 340 }
  - { image: "lap-times", x: 1762, y: 642, w: 134 }
  - { image: "fuel", x: 1728, y: 729, w: 168 }
  - { image: "telemetry-core", x: 780, y: 744, w: 358 }
  - { image: "inputs-telemetry", x: 600, y: 907, w: 718 }
  - { image: "speed", x: 1344, y: 922, w: 131 }
  - { image: "rpm", x: 1344, y: 998, w: 172 }
  - { image: "gear", x: 1540, y: 964, w: 60 }
  - { image: "inputs", x: 1614, y: 916, w: 110 }
  - { image: "g-force", x: 1736, y: 899, w: 160 }
basic:
  - { name: "Speed", image: "speed", anchor: "speed", alt: "RacePulse Speed widget showing 234 KPH", desc: "Live speed in KPH or MPH, as a number or a small pill." }
  - { name: "Gear", image: "gear", anchor: "gear", alt: "RacePulse Gear widget showing sixth gear", desc: "A large gear number, with its own colors for neutral and reverse." }
  - { name: "RPM", image: "rpm", anchor: "rpm", alt: "RacePulse RPM widget showing 7040 RPM", desc: "The number, or a row of 8 to 15 rev lights." }
  - { name: "Lap Times", image: "lap-times", anchor: "lap-times", alt: "RacePulse Lap Times widget showing the current, last, and best lap", desc: "Current, last, and best lap." }
  - { name: "Delta", image: "delta", anchor: "delta", alt: "RacePulse Delta widget showing plus 0.009 seconds", desc: "Up or down on your best lap, live." }
  - { name: "Inputs", image: "inputs", anchor: "inputs", alt: "RacePulse Inputs widget showing clutch, brake, and throttle bars", desc: "Throttle, brake, and clutch as bars, with percentages." }
  - { name: "Fuel", image: "fuel", anchor: "fuel", alt: "RacePulse Fuel widget showing fuel left and laps left", desc: "Fuel left, laps left, and what to add to finish." }
  - { name: "G-Force", image: "g-force", anchor: "g-force", alt: "RacePulse G-Force widget showing cornering and braking forces on a circle", desc: "Cornering and braking forces, with a fading trail." }
---

## How widgets work

Each widget is its own small window that stays on top of your sim. You pick the ones you want, put them where you want them, and RacePulse remembers the rest.

1. **Turn a widget on** in **All widgets**. It appears on your screen in **Arrange**, where you can drag it into place. You don't need a game running.
2. **Customize it.** Every widget has a Customize page with a live preview and its own settings: what it shows, units, colors, size of text, and how solid its background is.
3. **Lock for racing.** Locked widgets are click-through, so your mouse goes to the game.

Save the widgets on screen as a [widget layout](/features/#widget-layouts) to keep one setup for each sim or car, and switch between them from the bottom bar.

## Which sims

Most widgets work in all seven supported sims: iRacing, Assetto Corsa Competizione, Assetto Corsa, Assetto Corsa EVO, Le Mans Ultimate, F1 25, and F1 24. Relative, Standings, and Flat Track Map need data about every car, which iRacing, Le Mans Ultimate, and F1 send. [Widget Support by Game](/features/#widget-support-by-game) has the full table.

Widgets also show inside a VR headset in four sims. VR widgets are experimental; the [VR Guide](/vr/) has the setup.

## Get RacePulse

RacePulse is free, with no account and nothing to install. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it, or read the [Install Guide](/install/) first.
