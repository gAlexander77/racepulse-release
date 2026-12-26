---
title: "Flag Panel"
name: "Flag Panel"
seoTitle: "Free Sim Racing Flag Overlay: LED Flag Panel"
subtitle: "An LED flag box on your screen that lights with the flag your sim is showing you. Free, for every sim RacePulse supports."
description: "RacePulse's Flag Panel is a free LED flag overlay for iRacing, Le Mans Ultimate, F1 25, F1 24, ACC, Assetto Corsa, and Assetto Corsa EVO. Run one or two."
card: "An LED flag box that lights with the flag your sim is showing you."
sims: "Every sim"
image: "flag-panel-yellow"
imageAlt: "RacePulse Flag Panel widget, an 8 by 8 grid of round LEDs in a dark box, all lit yellow for a yellow flag"
weight: 8
---

{{< shot "flag-panel-yellow" "RacePulse Flag Panel widget, an 8 by 8 grid of round LEDs in a dark box, all lit yellow for a yellow flag" >}}

Flag Panel is an LED flag box on your screen. It lights with the flag your sim is showing you, like a hardware flag box on your rig. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **Yellow and red flash.** Blue flashes at half that pace, and green and white stay lit.
- **Checkered** is a checkerboard that swaps its squares, **debris** yellow and red stripes, the **meatball** an orange disc, and **black** a lit frame around a dark panel.
- **SC, VSC, and FCY** in white letters over a flashing yellow bar, for the safety car, virtual safety car, and full course yellow.
- **The more urgent flag** when two are out.
- **Nothing between flags.** By default the panel hides while no flag is out, and green shows for 3 seconds.

## Every flag

{{< shots >}}
{{< shot "flag-panel-green" "Flag Panel with every LED lit green" "Green" >}}
{{< shot "flag-panel-yellow" "Flag Panel with every LED lit yellow" "Yellow" >}}
{{< shot "flag-panel-sc" "Flag Panel showing the letters SC in white above a yellow bar" "SC" >}}
{{< shot "flag-panel-vsc" "Flag Panel on a 16 by 16 grid showing the letters VSC in white between two yellow bars" "VSC" >}}
{{< shot "flag-panel-fcy" "Flag Panel on a 16 by 16 grid showing the letters FCY in white between two yellow bars" "FCY" >}}
{{< shot "flag-panel-blue" "Flag Panel with every LED lit blue" "Blue" >}}
{{< shot "flag-panel-white" "Flag Panel with every LED lit white" "White" >}}
{{< shot "flag-panel-red" "Flag Panel with every LED lit red" "Red" >}}
{{< shot "flag-panel-black" "Flag Panel with a frame of white LEDs around a dark middle, for the black flag" "Black" >}}
{{< shot "flag-panel-meatball" "Flag Panel with an orange disc of LEDs on a dark panel, for the meatball flag" "Meatball" >}}
{{< shot "flag-panel-debris" "Flag Panel with yellow and red stripes, for the debris flag" "Debris" >}}
{{< shot "flag-panel-checkered" "Flag Panel with a white checkerboard, for the checkered flag" "Checkered" >}}
{{< /shots >}}

On the default 8 × 8 grid, VSC and FCY are too wide to fit, so they scroll across. A 16 × 8 or 16 × 16 grid fits them whole, and these two pictures use 16 × 16.

Each sim sends its own set of flags, so the panel shows what that sim reports.

| Flag | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 | ACC | Assetto Corsa | Assetto Corsa EVO |
| --- | --- | --- | --- | --- | --- | --- |
| Green | Yes | Yes | Yes | Yes | Yes | Yes |
| Yellow | Yes | Yes | Yes | Yes | Yes | Yes |
| Safety car (SC) | Yes | No | Yes | No | No | No |
| Virtual safety car (VSC) | No | No | Yes | No | No | No |
| Full course yellow (FCY) | No | Yes | No | No | No | No |
| Blue | Yes | Yes | Yes | Yes | Yes | Yes |
| White | Yes | No | No | Yes | Yes | Yes |
| Red | Yes | No | No | Yes | No | Yes |
| Black | Yes | No | No | Yes | Yes | Yes |
| Meatball | Yes | No | No | Yes | Yes | Yes |
| Debris | Yes | No | No | No | No | Yes |
| Checkered | Yes | Yes | No | Yes | Yes | Yes |

In iRacing, a caution shows as SC, and white is the last lap. In Le Mans Ultimate and F1, a local yellow on your part of the track lights the panel yellow too.

## Two panels

{{< shots >}}
{{< shot "flag-panel-yellow" "Flag Panel I, an 8 by 8 grid of round LEDs lit yellow" "Flag Panel I" >}}
{{< shot "flag-panel-2" "Flag Panel II, an 8 by 8 grid of round LEDs lit yellow" "Flag Panel II" >}}
{{< /shots >}}

**Flag Panel I** and **Flag Panel II** each have their own place and settings, so you can put one on each side of the screen.

## Options

{{< shots >}}
{{< shot "flag-panel-16x16" "Flag Panel with a 16 by 16 grid of small round LEDs, all lit yellow" "LED Grid 16 × 16" >}}
{{< shot "flag-panel-16x8" "Flag Panel with a wide 16 by 8 grid of round LEDs, all lit yellow" "LED Grid 16 × 8" >}}
{{< shot "flag-panel-square" "Flag Panel with an 8 by 8 grid of square LEDs and no glow, all lit yellow" "Square LEDs, glow off" >}}
{{< shot "flag-panel-name" "Flag Panel lit blue with the word BLUE on a label under it" "Show Flag Name on" >}}
{{< /shots >}}

Everything below is on the panel's Customize page. Pick a flag from the bar under the preview to see it, or choose **Play all**.

- **LED Grid** is 8 × 8, 16 × 8, or 16 × 16.
- **LED Shape** is Round or Square, and **LED Glow** adds a soft glow around lit LEDs.
- **Brightness** goes from 40 to 100.
- **Flashing** is Steady, Slow, Normal, or Fast. Yellow and red flash 1, 2, or 3 times a second, never faster, and Steady lights every flag without flashing.
- **Show Green** is For 3 Seconds, While It Is Out, or Never.
- **Show Blue Flags** and **Show White Flags** turn those two flags on or off.
- **Hide When No Flag**, on by default, hides the panel between flags.
- **Show Housing** draws the dark box around the LEDs.
- **Show Flag Name** writes the flag in words under the panel.

## Which sims

Flag Panel works in every sim RacePulse supports except Assetto Corsa Rally: [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), [F1 24](/f1-24-overlay/), [ACC](/acc-overlay/), [Assetto Corsa](/assetto-corsa-overlay/), and [Assetto Corsa EVO](/assetto-corsa-evo-overlay/). Each sends its own set of flags, listed under [Every flag](#every-flag).

On the Customize page, hover a flag to see which sims send it. The flags a connected sim doesn't send are dimmed.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Flag Panel I** and drag it where you want it. You don't need a game running. For a second panel, turn on **Flag Panel II**.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing, ACC, Assetto Corsa, and Assetto Corsa EVO need no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Flag Panel widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features.

### Why can't I see the panel?

By default it hides while no flag is out, and green goes after 3 seconds. Turn off **Hide When No Flag** to keep the dark panel on screen between flags. While you arrange your widgets, it shows either way, so you can place it.

### What if two flags are out at once?

The more urgent one shows. Red comes first, then SC, VSC, and FCY, then yellow, debris, black, the meatball, checkered, blue, white, and green.

## Related widgets

- [Telemetry Core](/widgets/telemetry-core/) can light its edge with the flag you're shown.
- [Flat Track Map](/widgets/flat-track-map/) and [Track Map](/widgets/track-map/) mark local yellows on the lap, in Le Mans Ultimate and F1.
- [All 16 widgets](/widgets/)
