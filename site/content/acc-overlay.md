---
title: "Free ACC Overlay"
seoTitle: "Free ACC Overlay for Assetto Corsa Competizione"
subtitle: "See your throttle and brake traces, lap delta and fuel as you drive in Assetto Corsa Competizione. Load into a session and RacePulse connects automatically."
description: "See pedal inputs, ABS activity and live lap delta in Assetto Corsa Competizione. Download the free ACC overlay for Windows and start a practice session."
ogImage: "assets/acc-overlay-preview.jpg"
videoUploadDate: "2026-12-04"
---

## Free Telemetry Overlay for Assetto Corsa Competizione

RacePulse is a free, standalone telemetry overlay for Assetto Corsa Competizione. It reads telemetry directly from ACC's shared memory buffers — the same interface the game uses to expose physics, graphics, and session data. No plugins, no dashboards to import, no configuration. Download and race.

<div style="margin: 2rem 0; overflow: hidden; border: 1px solid #232323;">
  <video playsinline autoplay muted loop preload="metadata" poster="/assets/acc-overlay-preview.jpg" style="width: 100%; display: block;" aria-label="The RacePulse Inputs Telemetry widget showing throttle, brake, gear, speed, and steering as an overlay in Assetto Corsa Competizione at Spa-Francorchamps">
    <source src="/assets/acc-overlay-preview.mp4" type="video/mp4">
    <img src="/assets/acc-overlay-preview.gif" alt="The RacePulse Inputs Telemetry widget showing throttle, brake, gear, speed, and steering as an overlay in Assetto Corsa Competizione at Spa-Francorchamps" style="width: 100%; display: block; margin: 0; border: 0;">
  </video>
</div>

The Spa clip shows the Inputs Telemetry overlay in ACC. The red brake trace lets you see how gradually you release the pedal into a corner. The green trace shows when you pick up the throttle. To see your own traces, turn on [Inputs Telemetry](/widgets/inputs-telemetry/) in RacePulse. In ACC the brake line can also change color when ABS engages.

## Setup

1. Download `RacePulse.exe` from the [Releases page](https://github.com/gAlexander77/racepulse-release/releases)
2. Run `RacePulse.exe` (no installation needed)
3. Launch ACC and enter a session (practice, qualifying, or race)
4. RacePulse automatically detects ACC and begins streaming telemetry

No plugins to enable, no ports to configure. ACC can't be detected from the main menu, so load into a session first. Widgets receive data while you're driving.

> **Tip:** For best results, run ACC in **Borderless Windowed** mode. This allows RacePulse widgets to float over the game without alt-tab interruptions.

## Available Widgets for ACC

ACC supports 13 of the 16 RacePulse widgets:

### Core Widgets

- **Speed** — Live speed in KPH or MPH
- **Gear** — Large gear indicator for peripheral visibility
- **RPM** — The number, or a row of rev lights
- **Lap Times** — Current lap, last lap, and personal best, with an optional strike-through when ACC invalidates your lap
- **Delta** — Real-time delta to best lap using ACC's built-in delta calculation
- **Inputs** — Throttle, brake, and clutch as vertical bars
- **Fuel** — Fuel remaining with estimated laps of fuel
- **G-Force** — 2D lateral and longitudinal G-force visualization

### Advanced Widgets

- **[Telemetry Core](/widgets/telemetry-core/)** — Combined display with rev lights, gear, and readouts you choose, such as speed, RPM, position, track temperature, and lap count. ACC doesn't send elapsed session time, so that reading shows a dash.
- **[Inputs Telemetry](/widgets/inputs-telemetry/)** — Scrolling input graph with pedal bars, a steering wheel, gear, and speed. ABS can color the brake line.
- **[Track Map](/widgets/track-map/)** — The circuit's shape with its turns numbered, the turn you're coming to under it, and your car on it (the other cars show in iRacing, LMU, and F1)
- **[Lap Log](/widgets/lap-log/)** — Every lap you drive with its delta, sectors, and lap validity, under your best lap
- **[Flag Panel](/widgets/flag-panel/)** — An LED flag box that lights with ACC's flag: green, yellow, blue, white, red, black, the meatball, and checkered. Run a second one with Flag Panel II.

### Partial Support

- **[Flat Track Map](/widgets/flat-track-map/)** — Not currently available for ACC (requires per-car data that ACC's shared memory does not expose in a compatible format)
- **Relative** and **Standings** — Not currently available for ACC, for the same reason. If one is open when you connect ACC, it hides with a notice and comes back when you switch to a supported sim.

## ACC-Specific Telemetry

RacePulse captures ACC-specific data beyond standard telemetry:

- **Traction Control** level and activation
- **ABS** level and activation
- **Engine Map** setting
- **Brake Bias** front/rear percentage
- **Fuel Per Lap** estimation
- **Rain Intensity** and forecast
- **Track Grip** status (Green, Fast, Optimum, etc.)
- **Weather data** — ambient temperature, track temperature, wind speed, rain level

The Delta widget uses ACC's native `iDeltaLapTime` field, giving you accurate delta-to-best directly from the sim's own calculation.

## Customization

Every widget can be individually customized:

- Metric or imperial units per widget
- Toggle display elements on or off
- Configurable frame rate (60, 30, or 15 FPS)
- Drag-to-reposition while arranging, then lock for racing
- Settings persist automatically between sessions

## How It Works

ACC exposes telemetry through three Windows shared memory buffers:

- **Physics** (~60Hz) — speed, G-forces, tire data, fuel, inputs, temperatures
- **Graphics** (~5Hz) — session info, positions, gaps, delta, flags, weather
- **Static** (once on connect) — car model, track name, max RPM, pit window

RacePulse reads these buffers directly using Windows API calls. The connection is read-only and adds minimal overhead. Each widget runs as a separate transparent window that floats over ACC, passing through mouse clicks so they never interfere with the game.

## Racing in Assetto Corsa or Assetto Corsa EVO?

RacePulse supports the original Assetto Corsa and Assetto Corsa EVO too, each with its own setup and widgets. See the [Assetto Corsa overlay page](/assetto-corsa-overlay/) or the [Assetto Corsa EVO overlay page](/assetto-corsa-evo-overlay/).

## Why RacePulse for ACC

- **Free** — No subscription, no premium tier, no feature locks
- **Single executable** — 26MB `.exe`, no installer, no runtime dependencies
- **VR overlays** — Your widgets in your headset through SteamVR (experimental). See the [VR Guide](/vr/)
- **Zero configuration** — No imports, no plugin setup, no dashboard files
- **Lightweight** — Designed to run alongside demanding sims without impacting FPS
- **Multi-sim support** — The same app works with iRacing, Assetto Corsa, Assetto Corsa EVO, Le Mans Ultimate, F1 25, and F1 24

---

Get started in under a minute. [Download RacePulse](/install/), launch ACC, and your overlays appear automatically. See the full [feature list](/features/) or check the [changelog](/changelog/) for recent updates.
