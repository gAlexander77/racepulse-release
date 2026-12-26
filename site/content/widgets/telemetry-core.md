---
title: "Telemetry Core"
name: "Telemetry Core"
seoTitle: "Sim Racing HUD Overlay: Rev Lights, Gear & Speed"
subtitle: "Rev lights, a large gear, and six readings you choose, in one widget. Free, for every sim RacePulse supports."
description: "RacePulse's Telemetry Core widget is a free sim racing HUD overlay for iRacing, LMU, F1, ACC, and Assetto Corsa: rev lights, gear, and readings you choose."
card: "Rev lights, a large gear, and six readings you choose, in one widget."
sims: "Every sim"
image: "telemetry-core"
imageAlt: "RacePulse Telemetry Core widget with rev lights over 234 KPH, sixth gear, and 7040 RPM, and a row showing track temperature, position, session time, and lap"
weight: 5
---

{{< shot "telemetry-core" "RacePulse Telemetry Core widget with rev lights over 234 KPH, sixth gear, and 7040 RPM, and a row showing track temperature, position, session time, and lap" >}}

Telemetry Core puts your main readings in one widget: rev lights, a large gear, a readout on each side of it, and a row of four smaller readings underneath. You choose what each of the six shows. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **Rev lights** across the top, 13 by default, that fill green, then amber, then red. They all flash blue while the pit limiter is on.
- **The gear**, large and in the middle, with N for neutral and R for reverse.
- **Two readouts** beside the gear: speed on the left and RPM on the right by default.
- **An info row** of four readings under the gear: track temperature, race position, elapsed session time, and lap number by default.

## Choose your readings

**Left Readout** and **Right Readout** set the two large numbers beside the gear. **Info Row: Slot 1** to **Info Row: Slot 4** set the four under it. Each can show any of 19 readings, or Nothing:

- Speed and RPM
- Position, Class Position, Lap, Time Left, and Elapsed Time
- Current Lap, Last Lap, Best Lap, and Delta to Best
- Fuel and Fuel Laps Left
- Track Temp, Air Temp, and Water Temp
- Brake Bias, TC / ABS Levels, and ERS Battery

A reading your sim doesn't send shows a dash, so the widget keeps its shape. [Which sims](#which-sims) has the list.

## Options

{{< shot "telemetry-core-full" "RacePulse Telemetry Core widget with a delta bar under the gear reading plus 0.021, a brake bar on the left edge, a throttle bar on the right edge, and a fuel bar along the bottom" "Delta bar, pedal bars, and fuel bar turned on" >}}

Everything below is on Telemetry Core's Customize page, where a live preview shows each change.

- **Show Delta Bar** adds a bar under the gear that grows green when you're faster than your best lap and red when slower. **Delta Bar Range** sets its ends to 0.5, 1, or 2 seconds.
- **Show Pedal Bars** adds thin bars at the widget's edges: brake on the left, throttle on the right. **Show Fuel Bar** adds a fuel level bar along the bottom.
- **Show Flags** lights the widget's edge with the flag you are shown: yellow and blue flash, and checkered shows a band. **Show ABS Light** glows while ABS is working.
- **Rev Light Count** gives you 10, 13, 15, or 20 lights. **Rev Light Colors** can use F1's green, red, and blue.
- **Show Gear Shift Color** turns the gear to your **Shift Point Color** at the shift point. **Show Neutral Warning** flashes it amber when you are in neutral at speed.
- **Size** makes the whole widget Small, Medium, or Large. **Unit System** is metric (KPH, °C, liters) or imperial (MPH, °F, US gallons).
- **Show Readout Labels**, **Show Glow**, **Background Opacity**, and **Frame Rate** (60, 30, or 15 FPS).

## Which sims

Telemetry Core works in every sim RacePulse supports: [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), [F1 24](/f1-24-overlay/), [ACC](/acc-overlay/), [Assetto Corsa](/assetto-corsa-overlay/), [Assetto Corsa EVO](/assetto-corsa-evo-overlay/), and [Assetto Corsa Rally](/assetto-corsa-rally-overlay/).

Some readings and options need data that only some sims send:

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 | ACC | Assetto Corsa | Assetto Corsa EVO | Assetto Corsa Rally |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Position, laps, fuel, flags, and the pit limiter | Yes | Yes | Yes | Yes | Yes | Yes | No |
| Elapsed Time | Yes | Yes | Yes | No | No | No | No |
| Class Position | Yes | Yes | No | No | No | No | No |
| Delta to Best, the delta bar, and Water Temp | Yes | Yes | No | Yes | No | Yes | No |
| Fuel Laps Left | No | No | Yes | Yes | No | Yes | No |
| Brake Bias | No | Yes | No | No | Yes | Yes | No |
| TC / ABS Levels | No | No | No | Yes | No | Yes | No |
| ABS light | Yes | No | No | Yes | No | Yes | No |

ERS Battery shows the battery charge in F1 25 and F1 24.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Telemetry Core** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing, ACC, Assetto Corsa, Assetto Corsa EVO, and Assetto Corsa Rally need no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Telemetry Core widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Why does a reading show a dash?

Your sim doesn't send that reading. Choose another one for that spot on the Customize page. Position also shows a dash until you have one.

### How do I make it bigger or smaller?

Set **Size** to Small, Medium, or Large. Telemetry Core keeps one fixed size, so resizing its window doesn't scale it.

## Related widgets

- [Inputs Telemetry](/widgets/inputs-telemetry/) graphs your throttle and brake, with pedal bars, gear, speed, and a steering wheel.
- [Flag Panel](/widgets/flag-panel/) is an LED flag box that lights with the flag the sim is showing you.
- [All 16 widgets](/widgets/)
