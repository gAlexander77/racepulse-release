---
title: "Track Map Overlay"
name: "Track Map"
seoTitle: "Free Track Map Overlay for Sim Racing"
subtitle: "The circuit's shape with its turns numbered, the turn you're coming to, and the cars on it. Free, in every sim RacePulse supports."
description: "RacePulse's Track Map is a free track map overlay for iRacing, Le Mans Ultimate, F1 25, F1 24, ACC, Assetto Corsa, and Assetto Corsa EVO, with numbered turns."
card: "The circuit with its turns numbered, the turn ahead, and the cars on it."
sims: "Every sim"
image: "track-map"
imageAlt: "RacePulse Track Map widget showing Circuit de Spa-Francorchamps with its 19 turns numbered, a colored dot for each car, and Turn 11, Pouhon, named as the turn ahead"
weight: 3
---

{{< shot "track-map" "RacePulse Track Map widget showing Circuit de Spa-Francorchamps with its 19 turns numbered, a colored dot for each car, and Turn 11, Pouhon, named as the turn ahead" >}}

Track Map draws the circuit you're driving, with its turns numbered, the turn you're coming to named under the map, and the cars where they are on the lap. Use it to learn a track and to see where the field is. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **The circuit's shape**, with the track's name above it and a checkered line where the lap starts.
- **Turn numbers** beside the turns, as the circuit's own map numbers them.
- **The turn ahead**: its number is lit on the map and written under it, with the turn's name where RacePulse has one.
- **Your car**, a step larger than the others, with a ring around it.
- **The other cars** in iRacing, Le Mans Ultimate, and F1. Cars in the pit lane are dimmed.
- **Class colors** on the markers in multiclass races.
- **Yellow flags**: the part of the track under a local yellow turns amber, in Le Mans Ultimate and F1.

## Tracks

More than 500 layouts are built in, across every supported sim, and a built-in layout needs no saved lap. Most have their turn numbers; the rest are drawn without them.

On a track RacePulse doesn't know, it draws the map from a lap you saved in [Sessions](/sessions/), without turn numbers. Sessions is experimental and off until you turn on **Record sessions**, so there's nothing to show until it's on and you've driven a lap.

## Options

{{< shot "track-map-numbers" "RacePulse Track Map widget with each car's number in its marker, ticks across the track where the sectors start, and a small mark over each class leader" "Car numbers, sector lines, and class leader marks" >}}

Everything below is on Track Map's Customize page, where a live preview shows each change.

- **Show Turn Numbers**, **Show the Turn Ahead**, **Show Track Name**, and **Show Start/Finish Line** turn each part on or off.
- **Car Markers** are dots, or each car's position, class position, car number, or driver initials.
- **Car Marker Size** and **Text Size**: Small, Medium, or Large.
- **Show Other Cars** off leaves only your car, **Show Pit Cars** off leaves out cars in the pit lane, and **Classes Shown** can show only your class.
- **Leader Marks** puts a small mark over the overall leader, or over each class leader.
- **Lapped Cars** dims the cars you've lapped in a race, or also outlines them in blue and the cars lapping you in red.
- **Show Sector Lines** draws a tick across the track where each sector starts. **Show Yellow Flags** is on by default.
- **Track Line Width**, **Track Color**, **Track Outline Width**, and **Track Outline Color** set the track line and its outline. An outline width of 0 removes it.
- **Your Marker Color** changes the ring around your car.
- **Color by Class**, **Background Opacity**, and **Frame Rate** (60, 30, or 15 FPS).

{{< shot "track-map-frameless" "RacePulse Track Map widget with no background or frame, only the track, its turn numbers, the car dots, the track name, and the turn ahead" "Background Opacity at 0" >}}

With **Background Opacity** at 0 the frame goes too, so the map floats over the game.

## Which sims

Track Map works in every sim RacePulse supports except Assetto Corsa Rally: [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), [F1 24](/f1-24-overlay/), [ACC](/acc-overlay/), [Assetto Corsa](/assetto-corsa-overlay/), and [Assetto Corsa EVO](/assetto-corsa-evo-overlay/).

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 | ACC, Assetto Corsa, Assetto Corsa EVO |
| --- | --- | --- | --- | --- |
| The circuit, its turns, and your car | Yes | Yes | Yes | Yes |
| The other cars | Yes | Yes | Yes | No |
| Class colors | Yes | Yes | No | No |
| Sector lines | Yes | Yes | Yes | No |
| Yellow flags | No | Yes | Yes | No |

In Le Mans Ultimate, RacePulse learns each sector line as cars cross it.

ACC, Assetto Corsa, and Assetto Corsa EVO don't send the data about the other cars that the map needs, so it shows your car only.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Track Map** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing, ACC, Assetto Corsa, and Assetto Corsa EVO need no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Track Map widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Why does it show Spa-Francorchamps?

With no game running, Track Map shows Spa-Francorchamps while you arrange your widgets, so you can place and size it. When a game is sending telemetry, it shows the track you're on.

### Does it work in multiclass races?

Yes. In iRacing and Le Mans Ultimate, each marker has its class color. **Classes Shown** can show only your class, and **Leader Marks** can mark each class leader.

## Related widgets

- [Flat Track Map](/widgets/flat-track-map/) shows every car on one straight line of the lap.
- [Relative](/widgets/relative/) lists the cars nearest to you, with the gap to each.
- [All 16 widgets](/widgets/)
