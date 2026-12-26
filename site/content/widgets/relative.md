---
title: "Relative Overlay"
name: "Relative"
seoTitle: "Free Relative Overlay for iRacing, LMU & F1"
subtitle: "The cars around you on track, with live gaps, class colors, and pit status. Free, for iRacing, Le Mans Ultimate, F1 25, and F1 24."
description: "RacePulse's Relative widget is a free relative overlay for iRacing, Le Mans Ultimate, F1 25, and F1 24: the drivers around you with live gaps, class colors, iRating, license, and pit status."
card: "The drivers around you on track, their gaps, and who's catching you."
sims: "iRacing · Le Mans Ultimate · F1"
image: "relative"
imageAlt: "RacePulse Relative widget listing seven drivers around you with position, car number, country flag, license, iRating, and gap"
weight: 1
---

{{< shot "relative" "RacePulse Relative widget listing seven drivers around you with position, car number, country flag, license, iRating, and gap" >}}

Relative lists the cars nearest to you on track, the ones ahead above you and the ones behind below, with the gap to each in seconds. It's the widget to watch in traffic: who is closing, who is a lap down, and who has just left the pits. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **You in the middle**, with 3 to 15 drivers around you. **Visible Drivers** sets how many; 7 is the default.
- **The gap** to each car in seconds. Rows above you are ahead and rows below are behind, so gaps have no sign unless you turn on **Show Gap Sign**.
- **Position**, overall or in class, and the **car number**.
- **Class colors** as a bar at the start of each row, for multiclass races.
- **Country flags** and, if you turn them on, each car's **manufacturer logo**.
- **PIT** for a car in the pit lane, and **OUT** on its lap after leaving it.
- In iRacing: **iRating**, **safety rating and license class**, and a headset next to the driver talking on the radio.

## Options

{{< shot "relative-header" "RacePulse Relative widget with a header line showing the session, time left, your place in class, and strength of field, a last lap column, and colored gaps" "Header, last lap, and colored gaps turned on" >}}

Everything below is on Relative's Customize page, where a live preview shows each change.

- **Show Header** adds a line above the list. **Header Style** chooses what it says: strength of field, the session with your place, or a chip for each class.
- **Show Best Lap** and **Show Last Lap** add each driver's lap times.
- **Color Lapped Traffic** shows drivers a lap or more ahead of you in orange and a lap or more behind in blue, in races.
- **Color Gaps Ahead/Behind** makes gaps to cars ahead green and gaps to cars behind red.
- **Highlight Close Battles** turns a gap gold when the car is within the gap you set, from 0.3 to 2 seconds.
- **Name Format** writes names in full, as a first initial and surname, or as the team name.
- **Hide Parked Cars** leaves out cars parked in their pit stall. **Hide Cars in the Pit Lane** leaves out every car in the pit lane.
- **Your Row Color** changes the highlight behind your own row, which is red by default.
- **Font Size**, **Background Opacity**, **Animations**, and **Frame Rate** (60, 30, or 15 FPS).

## Which sims

Relative works in [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), and [F1 24](/f1-24-overlay/).

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 |
| --- | --- | --- | --- |
| Gaps, positions, pit status | Yes | Yes | Yes |
| Class colors | Yes | Yes | One class |
| Country flags | From each driver's profile flair | Online servers | Yes |
| Manufacturer logos | From the car | From the car | From the team |
| iRating, license, and who's talking | Yes | No | No |

In iRacing, **Show iRating Change (Beta)** also shows each driver's projected iRating gain or loss in races and qualifying.

Relative needs data about every car, which ACC, Assetto Corsa, Assetto Corsa EVO, and Assetto Corsa Rally don't send. If you start one of them with Relative on, the widget hides and RacePulse says why. It comes back in the same place when you switch to a sim that supports it.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Relative** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing needs no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Relative widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Does it work in multiclass races?

Yes. Each row has its class color, **Position** can show your place overall or in class, and the header can show a chip for each class.

### Why is a column missing?

Relative leaves out a column that no driver has data for. iRating and license only show in iRacing, and Le Mans Ultimate has no country flags in single-player sessions.

### Can I show it on my stream?

Yes. Each widget is a normal window, so display capture picks it up, and you can add it to your streaming software as its own window capture.

## Related widgets

- [Standings](/widgets/standings/) shows the whole field by class, in six layouts.
- [Flat Track Map](/widgets/flat-track-map/) and [Track Map](/widgets/track-map/) show where every car is on the lap.
- [All 16 widgets](/widgets/)
