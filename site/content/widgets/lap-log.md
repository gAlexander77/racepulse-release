---
title: "Lap Log Overlay"
name: "Lap Log"
seoTitle: "Free Lap Time Log Overlay for Sim Racing"
subtitle: "The laps you drive, each with its time and delta, under the session best and your best lap. Free, in every sim RacePulse supports."
description: "RacePulse's Lap Log is a free lap time overlay for iRacing, Le Mans Ultimate, F1, ACC, Assetto Corsa, and Assetto Corsa EVO: each lap with its delta."
card: "The laps you drive, each with its delta, under the session best and yours."
sims: "Every sim"
image: "lap-log"
imageAlt: "RacePulse Lap Log widget with the session best and your best lap at the top, the lap you're driving tagged LIVE, and eight finished laps with their times, deltas, and track temperatures"
weight: 7
---

{{< shot "lap-log" "RacePulse Lap Log widget with the session best and your best lap at the top, the lap you're driving tagged LIVE, and eight finished laps with their times, deltas, and track temperatures" >}}

Lap Log lists the laps you drive in a session, under the session best and your own best lap. Each lap has its time and its delta, so one look tells you whether you're getting faster or losing time. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **The session best** at the top, in purple, with the driver who set it.
- **Your best** under it, in green. When the session best is yours, the two become one row.
- **The lap you're driving**, tagged **LIVE**, with its running time. In iRacing, Le Mans Ultimate, ACC, and Assetto Corsa EVO, it also has its live delta to your best.
- **Your latest laps** with their times. **Laps Shown** sets how many, from 3 to 20; 8 is the default.
- **The delta** for each lap, green for faster and red for slower. **Delta To** compares each lap with your best, the session best, the lap before it, or the average of your last five.
- **IN** and **OUT** tags on the laps you drive into and out of the pits. An out-lap has no delta.
- **Track temperature** when each lap ended.

Lap Log has its full size before your first lap, so you can place it before you drive.

## Options

{{< shot "lap-log-columns" "RacePulse Lap Log widget with fuel, top speed, and position columns beside each lap's time, delta, and track temperature" "Fuel used, top speed, and position turned on" >}}

Everything below is on Lap Log's Customize page, where a live preview shows each change.

- **Show Sectors**, **Show Fuel Used**, **Show Air Temperature**, **Show Top Speed**, and **Show Position** each add a column.
- **Order** lists the newest lap first or the oldest first.
- **Session Best From** takes the session best from your class or from the whole field, for multiclass sessions in iRacing and Le Mans Ultimate.
- **Invalid Laps** strikes through, dims, or hides the laps the sim marks invalid.
- **Pit Laps** tags in-laps and out-laps, or hides them.
- **Show Session Best**, **Show Your Best**, **Show Current Lap**, **Show Live Delta**, **Show Delta**, **Show Track Temperature**, **Show Header**, and **Show Column Labels** turn each part on or off.
- **Highlight Best Laps** colors your best lap green and the session best purple in the list. **Colored Deltas** colors the deltas.
- **Speed Unit** (KPH or MPH), **Temperature Unit** (°C or °F), and **Fuel Unit** (liters or US gallons).
- **Font Size**, **Background Opacity**, and **Frame Rate** (60, 30, or 15 FPS).

## Which sims

Lap Log works in every sim RacePulse supports except Assetto Corsa Rally: [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), [F1 24](/f1-24-overlay/), [ACC](/acc-overlay/), [Assetto Corsa](/assetto-corsa-overlay/), and [Assetto Corsa EVO](/assetto-corsa-evo-overlay/). Some rows and columns depend on the sim.

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 | ACC | Assetto Corsa | Assetto Corsa EVO |
| --- | --- | --- | --- | --- | --- | --- |
| Each lap with its time and delta | Yes | Yes | Yes | Yes | Yes | Yes |
| Session best | Yes | Yes | Yes | No | No | No |
| Sector times | No | Yes | Yes | Yes | Yes | No |
| Invalid laps | No | No | Yes | Yes | No | Yes |
| Live delta on the lap you're driving | Yes | Yes | No | Yes | No | Yes |

The session best comes from data about the other cars, which ACC, Assetto Corsa, and Assetto Corsa EVO don't send. [Widget Support by Game](/features/#widget-support-by-game) covers every widget.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Lap Log** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing, ACC, Assetto Corsa, and Assetto Corsa EVO need no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Lap Log widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Does Lap Log keep my laps?

Lap Log lists the laps of the session you're driving and starts a new list with each new session. Laps you drive while the widget is off aren't listed. To keep your laps and compare them later, turn on [Sessions](/sessions/), an experimental page in RacePulse that saves laps on your PC.

### Why is a row or column missing?

Lap Log leaves out what the sim can't fill: the session best row in ACC, Assetto Corsa, and Assetto Corsa EVO, and the sector columns in iRacing and Assetto Corsa EVO. On the Customize page, settings that only some sims support are marked with those sims.

### Can I show it on my stream?

Yes. Each widget is a normal window, so display capture picks it up, and you can add it to your streaming software as its own window capture.

## Related widgets

- [Standings](/widgets/standings/) shows the whole field by class, in six layouts.
- [Lap Times](/features/#lap-times) shows your current, last, and best lap, and [Delta](/features/#delta) your live delta to your best lap.
- [All 16 widgets](/widgets/)
