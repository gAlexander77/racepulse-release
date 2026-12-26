---
title: "Inputs Telemetry Overlay"
name: "Inputs Telemetry"
seoTitle: "Free Input Telemetry Overlay: Throttle & Brake Trace"
subtitle: "Your throttle and brake as a scrolling graph, with pedal bars, gear, speed, and a steering wheel that turns with yours. Free, in every supported sim."
description: "RacePulse's Inputs Telemetry widget is a free input overlay with a live throttle and brake trace, for iRacing, ACC, Assetto Corsa, LMU, and F1."
card: "Your throttle and brake as a scrolling graph, with gear and speed."
sims: "Every sim"
image: "inputs-telemetry"
imageAlt: "RacePulse Inputs Telemetry widget with a graph of throttle in green and brake in red, three pedal bars, third gear, 129 KPH, and a steering wheel"
weight: 4
---

{{< shot "inputs-telemetry" "RacePulse Inputs Telemetry widget with a graph of throttle in green and brake in red, three pedal bars, third gear, 129 KPH, and a steering wheel" >}}

Inputs Telemetry draws your throttle and brake as a scrolling graph, beside your pedal bars, gear, speed, and a steering wheel that turns with yours. It can also draw a lap you saved behind the one you're driving. It's one of RacePulse's [Advanced widgets](/widgets/), and free like the rest.

## What it shows

- **A scrolling graph** of your throttle and brake. **Graph Length** sets it to 3, 5, or 8 seconds; 5 is the default.
- **ABS on the brake line.** The line changes color while ABS is working, in iRacing, ACC, and Assetto Corsa EVO.
- **Pedal bars** for clutch, brake, and throttle, each with its percentage.
- **Gear** and **speed**, in KPH or MPH.
- **A steering wheel** that turns with yours.
- **Rev lights** across the top and a **clutch line** on the graph, if you turn them on.

## Drive against your reference lap

{{< shot "inputs-telemetry-reference" "RacePulse Inputs Telemetry widget with the reference lap's throttle and brake as dashed lines behind your own, carrying on to the right of a thin line that marks now, and the time to the reference lap, plus 0.96, in red at the top left" "Show Reference Lap and Show Time to Reference on, with Look Ahead at 2 s" >}}

- **Show Reference Lap** draws your reference lap's throttle and brake as dashed lines behind your own, at the same place on track.
- **Show Time to Reference** shows how far ahead or behind you are, at the top left of the graph: green ahead, red behind. It is off until you turn it on.
- **Look Ahead** shows what the reference lap does in the next 1 to 3 seconds, to the right of a line that marks now, so you see its braking point coming. It is 2 seconds unless you change it.
- **Reference Lap** picks your reference lap, this session's fastest, or your last lap.

Your reference lap is your fastest valid lap on the track in that car, or the lap you chose with **Set as reference** in [Sessions](/sessions/). That can be a lap another RacePulse driver sent you.

Sessions is experimental and off until you turn on **Record sessions**, so the reference lap has nothing to show until that is on and you've driven a lap.

## Options

Everything below is on Inputs Telemetry's Customize page, where a live preview shows each change.

- **Show Graph**, **Show Input Bars**, **Show Steering Wheel**, **Show Gear**, and **Show Speed** turn each part on or off.
- **Vertical Grid Lines**, **Horizontal Grid Lines**, **Line Width**, **Glowing Lines**, and **Show Graph Fill** change how the graph is drawn. **Show Graph Labels** names each line below it.
- **Show Rev Bar** adds the rev lights. **Show Pit Limiter** flashes them blue while the pit limiter is on.
- **Wheel Position** puts the wheel at the left or right end, and **Wrap Border Around Wheel** rounds that end around it.
- **Throttle Color**, **Brake Color**, **Clutch Color**, **ABS Color**, and **Gear Color**.
- **Unit System**, **Background Opacity**, and **Frame Rate** (60, 30, or 15 FPS).

## Which sims

Inputs Telemetry works in every supported sim: [iRacing](/iracing-overlay/), [Le Mans Ultimate](/lmu-overlay/), [F1 25](/f1-25-overlay/), [F1 24](/f1-24-overlay/), [ACC](/acc-overlay/), [Assetto Corsa](/assetto-corsa-overlay/), [Assetto Corsa EVO](/assetto-corsa-evo-overlay/), and [Assetto Corsa Rally](/assetto-corsa-rally-overlay/).

| | iRacing | Le Mans Ultimate | F1&nbsp;25 / F1&nbsp;24 | ACC | Assetto Corsa | Assetto Corsa EVO | Assetto Corsa Rally |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Graph, pedal bars, gear, speed, steering wheel | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Reference lap | Yes | Yes | Yes | Yes | Yes | Yes | No |
| ABS color on the brake line | Yes | No | No | Yes | No | Yes | No |

With **Steering Lock** on Auto, the wheel turns as far as your car's wheel does in iRacing, Le Mans Ultimate, and Assetto Corsa EVO. In the other sims Auto uses 540°, or choose 360° to 1080° to match your own wheel.

## Turn it on

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases) and run it. There is nothing to install; the [Install Guide](/install/) has the details.
2. In **All widgets**, turn on **Inputs Telemetry** and drag it where you want it. You don't need a game running.
3. Choose **Lock for racing** in the bottom bar, so your clicks go to the game, and start your sim.

iRacing, ACC, Assetto Corsa, Assetto Corsa EVO, and Assetto Corsa Rally need no setup. Le Mans Ultimate and F1 each need one setting turned on in the game, once: see the [Le Mans Ultimate](/lmu-overlay/#setup) and [F1 25](/f1-25-overlay/#setup) pages.

## Questions

### Is the Inputs Telemetry widget free?

Yes. Every RacePulse widget is free, with no subscription and no locked features. The reference lap is free too.

### Why don't I see my reference lap?

It needs a lap saved on that track in that car. Turn on **Record sessions** on the Sessions page and drive a complete lap. Out laps and in laps aren't saved.

### Can I use my own steering wheel picture?

Yes. **Wheel Image** uses your own picture in place of RacePulse's wheel, and it turns with your wheel. A square PNG with a clear background works best.

## Related widgets

- [Telemetry Core](/widgets/telemetry-core/) puts rev lights, a large gear, and your choice of readings in one display.
- [Lap Log](/widgets/lap-log/) lists every lap with its delta.
- [Inputs](/features/#inputs) is the basic widget: the pedal bars on their own.
- [All 16 widgets](/widgets/)
