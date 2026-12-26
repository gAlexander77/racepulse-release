---
title: "Standings Overlay"
name: "Standings"
seoTitle: "Free Standings Overlay & Timing Tower: iRacing, LMU & F1"
subtitle: "The whole field by class, with gaps, lap times, and pit stops, in six layouts. Free, for iRacing, Le Mans Ultimate, F1 25, and F1 24."
description: "RacePulse's Standings widget is a free standings overlay and timing tower for iRacing, Le Mans Ultimate, F1 25, and F1 24, with six layouts to choose from."
card: "The whole field by class, with gaps and lap times, in six layouts."
sims: "iRacing · Le Mans Ultimate · F1"
image: "standings"
imageAlt: "RacePulse Standings widget listing GTP, LMP2, and GT3 drivers under class headers, with position, car number, country flag, license, iRating, gap, and best and last lap"
weight: 2
---

{{< shot "standings" "RacePulse Standings widget listing GTP, LMP2, and GT3 drivers under class headers, with position, car number, country flag, license, iRating, gap, and best and last lap" >}}

Standings lists the field in order, class by class, with each driver's gap and lap times: who leads each class, how far back you are, and who just set the fastest lap. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **Each class under its own header** in a multiclass race, with its car count and, in iRacing, its strength of field.
- **Each class's leaders, then the drivers around you.** **Leaders per Class** and **Drivers Around You** set how many.
- **The gap** to the class leader, the overall leader, or the car ahead. **Gap To** chooses which.
- **Best and last lap**, with purple for the fastest lap in a class and green for a personal best.
- **Position**, in class or overall, the **car number**, **country flag**, and **manufacturer logo**.
- **PIT** for a car in the pit lane, and **OUT** on its lap after leaving it.
- In iRacing: **iRating**, **safety rating and license class**, and a headset next to the driver talking on the radio.

In a race the list follows the running order. In practice and qualifying it sorts by best lap.

## Six layouts

**Layout** sets how the list is arranged and which columns it starts with.

### Classic Multiclass

The default, shown at the top of this page: every class under its own header, with license, iRating, gap, and best and last lap.

### Timing Tower

{{< shot "standings-timing-tower" "RacePulse Standings widget in the Timing Tower layout: 14 drivers in one list with overall position, places gained or lost, three-letter names, and the gap to the car ahead" >}}

One narrow list of the whole field in overall order, with three-letter names, places gained or lost, and the gap to the car ahead.

### Class Columns

{{< shot "standings-class-columns" "RacePulse Standings widget in the Class Columns layout: GTP, LMP2, and GT3 side by side, each with position, car number, driver name, and gap to the class leader" >}}

Each class in its own column, side by side, to keep every class in view in a multiclass race.

### Battle View

{{< shot "standings-battle-view" "RacePulse Standings widget in the Battle View layout: the seven GT3 drivers with places gained, iRating, and the gap to the car ahead, a strip of class leaders above them, and the gaps ahead of and behind you below" >}}

Your class only, centered on you, for a close fight. A strip on top names each class's leader, and a bottom line gives the gaps ahead and behind and, in a race, whether each is closing.

### Analyst

{{< shot "standings-analyst" "RacePulse Standings widget in the Analyst layout: the GT3 class with car model, tire, pit stops, stint, gap, interval, and best and last lap for each driver" >}}

Your class as a wide table, for watching strategy: car model, tire (beta), pit stops, stint, gap, interval, and lap times.

### Practice and Qualifying

{{< shot "standings-practice-qualifying" "RacePulse Standings widget in the Practice and Qualifying layout: each class sorted by best lap, with the gap to the class's fastest lap, last lap, and laps completed" >}}

Each class sorted by best lap, with the gap to its fastest lap and laps completed.

## Options

Everything below is on the Standings Customize page, where a live preview shows each change.

- Every column and section can follow the layout or be set to Show or Hide, so you can add **Show Pit Stops** to Timing Tower.
- **Name Format** writes names in full, as a first initial and surname, as three letters, or as the team name.
- **Highlight Close Battles** turns the gap to the car ahead gold when it is within the gap you set, from 0.3 to 2 seconds.
- **Flash Fastest Laps** flashes a row purple when it sets its class's fastest lap.
- **Fill Window** lists more drivers when the window has room.
- **Your Row Color** changes the highlight behind your own row, which is red by default.
- **Font Size**, **Background Opacity**, **Animations**, and **Frame Rate** (60, 30, or 15 FPS).

## Which sims

Standings works in [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), and [F1 24](/f1-24-overlay/).

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 |
| --- | --- | --- | --- |
| Positions, gaps, lap times, pit status | Yes | Yes | Yes |
| Pit stops | Counted while RacePulse is running | Yes | Yes |
| Positions gained | Yes | No | Yes |
| Country flags | From each driver's profile flair | Online servers | Yes |
| Manufacturer logos | From the car | From the car | From the team |
| Tire (beta) | Cars of your class | No | Yes |
| iRating, license, who's talking, car model, and stint | Yes | No | No |

In iRacing, **Show iRating Change (Beta)** also shows each driver's projected iRating gain or loss in races and qualifying.

Standings needs data about every car, which ACC, Assetto Corsa, Assetto Corsa EVO, and Assetto Corsa Rally don't send. If you start one of them with Standings on, the widget hides and RacePulse says why. It comes back in the same place when you switch to a sim that supports it.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Standings** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing needs no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Standings widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Can I use it as a timing tower?

Yes. Set **Layout** to Timing Tower for one narrow list of the whole field.

### Why is a column missing?

Standings leaves out a column that no driver has data for. iRating and license only show in iRacing, and positions gained only show in races. In iRacing, they also need RacePulse running before the green flag.

## Related widgets

- [Relative](/widgets/relative/) shows the cars around you on track, with live gaps.
- [Flat Track Map](/widgets/flat-track-map/) and [Track Map](/widgets/track-map/) show where every car is on the lap.
- [All 16 widgets](/widgets/)
