---
title: "Free Assetto Corsa Rally Overlay"
subtitle: "Lightweight telemetry overlay for Assetto Corsa Rally with automatic detection, customizable widgets, and nothing to set up."
description: "Free Assetto Corsa Rally telemetry overlay, no plugins or mods: speed, gear, RPM with rev lights, pedal inputs, G-force, and the stage clock over your game."
ogImage: "assets/application-preview.jpg"
---

## Free Telemetry Overlay for Assetto Corsa Rally

RacePulse is a free telemetry overlay for Assetto Corsa Rally. It reads the shared memory the game publishes for external tools, and shows your speed, gear, RPM, pedals, steering, G-force, and the stage clock as transparent widgets over the game.

No mods, no in-game apps, no dashboards to import. The shared memory is built into the game, so there is nothing to install or turn on.

Assetto Corsa Rally support needs RacePulse 0.6.0 or later.

## Setup

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases)
2. Run `RacePulse.exe` (no installation needed)
3. Launch Assetto Corsa Rally and drive a stage
4. RacePulse automatically detects the game and begins streaming telemetry

The game sends live data only while you drive a stage, so the widgets have nothing to show in its menus, in a replay, or on the results.

> **Tip:** Use **Borderless Windowed** mode for the best overlay experience. Widgets float on top of the game without interrupting fullscreen rendering.

## Available Widgets for Assetto Corsa Rally

Assetto Corsa Rally supports 8 of the 16 RacePulse widgets:

### Advanced Widgets

- **[Telemetry Core](/widgets/telemetry-core/)** — All-in-one display with rev lights, gear, speed, RPM, pedal bars, and road temperature
- **[Inputs Telemetry](/widgets/inputs-telemetry/)** — Live scrolling graph of throttle and brake, with an optional clutch line, pedal bars, gear, speed, and a steering wheel that turns with yours

### Core Widgets

- **Speed** — Live speed readout in KPH or MPH
- **Gear** — Large, bold gear indicator
- **RPM** — The number, or a row of rev lights
- **Lap Times** — The stage clock
- **Inputs** — Throttle, brake, and clutch as vertical bars
- **G-Force** — 2D lateral and longitudinal G-force dot

The Telemetry dashboard for a second screen works too, with a dash for fuel, laps, and position.

### Not Available

- **Lap Log, Delta, Fuel, Flag Panel, Track Map, Flat Track Map, Relative, and Standings** — the game doesn't send laps, flags, or other cars, and RacePulse leaves out what it can't be sure of, such as fuel. If one of these is open when you connect the game, it hides with a notice and comes back when you switch to a supported sim.
- **[Sessions](/sessions/)** — it compares laps of a circuit, and a stage has none
- **[VR widgets](/vr/)**

## Customization

Every widget is independently customizable:

- Choose between KPH and MPH
- Toggle display elements on or off
- Configurable frame rate (60, 30, or 15 FPS)
- Reposition widgets while arranging, then lock them for racing
- All settings persist across sessions

## How It Works

Assetto Corsa Rally publishes telemetry through Windows shared memory. RacePulse only reads what the game creates; it never creates or changes it. Each widget is a separate transparent, always-on-top, click-through window.

## Racing on a circuit too?

RacePulse supports [Assetto Corsa](/assetto-corsa-overlay/), [Assetto Corsa EVO](/assetto-corsa-evo-overlay/), and [Assetto Corsa Competizione](/acc-overlay/) as well, each with its own setup and widgets.

## Why RacePulse for Assetto Corsa Rally

- **Free** — No subscription, no paid features
- **Single executable** — One 26MB file, no installer needed
- **No mods** — Nothing to install inside the game, no in-game apps, no dashboards to import
- **Lightweight** — Minimal resource usage, won't impact your FPS
- **Multi-sim** — Same overlay app works across iRacing, ACC, Assetto Corsa, Assetto Corsa EVO, Le Mans Ultimate, F1 25, and F1 24

---

[Download RacePulse](/install/) and have your Assetto Corsa Rally overlays running in under a minute. See all available widgets on the [features page](/features/) or check the [changelog](/changelog/) for updates.
