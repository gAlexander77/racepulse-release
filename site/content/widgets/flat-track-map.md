---
title: "Flat Track Map Overlay"
name: "Flat Track Map"
seoTitle: "Free Flat Track Map Overlay for iRacing, LMU & F1"
subtitle: "Every car on one straight line of the lap, as dots or tags, across the screen or down its edge. Free, for iRacing, Le Mans Ultimate, F1 25, and F1 24."
description: "RacePulse's Flat Track Map widget is a free flat track map overlay for iRacing, Le Mans Ultimate, F1 25, and F1 24: every car on one straight line of the lap."
card: "Where every car is on the lap, on one line across or down your screen."
sims: "iRacing · Le Mans Ultimate · F1"
image: "flat-track-map"
imageAlt: "RacePulse Flat Track Map widget, a thin strip with a checkered start line at the left and a colored dot for each car along the lap, your car ringed in white"
weight: 6
---

{{< shot "flat-track-map" "RacePulse Flat Track Map widget, a thin strip with a checkered start line at the left and a colored dot for each car along the lap, your car ringed in white" >}}

Flat Track Map draws the lap as one straight line and puts every car on it. The start/finish line is at the left and the cars drive to the right, so one look shows you where the packs are, where the track is clear, and which cars are in the pit lane. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **The whole lap as one line**, with a checkered start/finish line.
- **A marker for every car** at its place on the lap.
- **Your car**, with a white ring around it. **Your Marker Color** changes it.
- **Cars in the pit lane**, dimmed.
- In iRacing and Le Mans Ultimate: **class colors** on the markers in multiclass sessions.
- In Le Mans Ultimate and F1: **yellow flag zones**. The part of the track under a local yellow is shaded.

## Options

{{< shot "flat-track-map-classes" "RacePulse Flat Track Map widget with a lane each for GTP, LMP2, and GT3, a numbered position tag for each car in its class color, sector lines, and your car outlined in white" "One lane per class, position tags, and sector lines" >}}

Everything below is on Flat Track Map's Customize page, where a live preview shows each change.

- **Orientation** makes the map a strip across the screen, or a column for the screen's edge with the start line at the bottom.
- **Lanes** puts everyone on one line or gives each class its own lane, fastest class first. **Classes Shown** can show only the cars in your class.
- **Car Markers** chooses dots, or tags with each car's position, class position, car number, or driver initials. **Tag Style** fills the tags or outlines them. Tags for cars side by side sit above and below the line.
- **Bar Height** sets the size of the map, its markers, and its labels.
- **Leader Marks** puts a small mark over the overall leader, or over each class leader.
- **Lapped Cars** dims the cars you have lapped in a race, and can also outline them in blue and the cars lapping you in red.
- **Show Sector Lines** marks where each sector starts. **Show Your Lap Progress** shades the line from the start to your car.
- **Show Position Label** puts your position beside your marker. **Show Header** adds the track, the lap, and your positions above the map.
- **Pit Cars Show As** keeps pit cars dimmed where they are, or moves them to a pit lane row under the track.
- **Warn of Faster Classes** pulses a ring around a faster-class car closing on you, and shows its class and gap by your car. **Warning Gap** sets how close, from 1 to 10 seconds.
- **Show Who's Talking** puts a small radio mark beside the car transmitting, in iRacing.
- **Show Pit Cars**, **Color by Class**, **Show Start/Finish Line**, **Show Yellow Flags**, **Background Opacity**, and **Frame Rate** (60, 30, or 15 FPS).

{{< shot "flat-track-map-vertical" "RacePulse Flat Track Map widget as a tall column with the start line at the bottom, a car number tag for each car, and your car outlined in white" "Vertical, with car numbers" >}}

## Which sims

Flat Track Map works in [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), and [F1 24](/f1-24-overlay/).

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 |
| --- | --- | --- | --- |
| Car positions, pit cars, leader marks, lapped cars | Yes | Yes | Yes |
| Sector lines | Yes | Yes | Yes |
| Class colors, class lanes, faster-class warnings | Yes | Yes | No |
| Yellow flag zones | No | Yes | Yes |
| Who's talking | Yes | No | No |

In Le Mans Ultimate, RacePulse learns the sector lines as cars cross each one. In F1 and in single-class sessions, the other cars are gray.

Flat Track Map needs data about every car, which ACC, Assetto Corsa, Assetto Corsa EVO, and Assetto Corsa Rally don't send. If you start one of them with Flat Track Map on, the widget hides and RacePulse says why. It comes back in the same place when you switch to a sim that supports it.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Flat Track Map** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing needs no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Flat Track Map widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### How is it different from Track Map?

Flat Track Map straightens the lap into one line, so it fits in a thin strip. [Track Map](/widgets/track-map/) draws the circuit's shape with its turns numbered.

### Does it work in multiclass races?

Yes, in iRacing and Le Mans Ultimate. Each marker has its class color, **Lanes** can give each class its own lane, and **Warn of Faster Classes** points out a faster car closing on you.

## Related widgets

- [Track Map](/widgets/track-map/) draws the circuit with its turns numbered and the cars on it.
- [Relative](/widgets/relative/) lists the cars around you with the gap to each, and [Standings](/widgets/standings/) shows the whole field by class.
- [All 16 widgets](/widgets/)
