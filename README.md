![RacePulse Banner](site/static/assets/racepulse-readme-banner.png)

![Go](https://img.shields.io/badge/Go-00ADD8?style=flat-square&logo=go&logoColor=white)
![Wails](https://img.shields.io/badge/Wails-DF0000?style=flat-square)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Windows](https://img.shields.io/badge/Windows-0078D4?style=flat-square&logo=windows&logoColor=white)

RacePulse gives you real-time telemetry overlays for sim racing. Lightweight, modular widgets that float over your game for speed, throttle/brake inputs, lap times, fuel, standings, and more. Auto-detects iRacing, Assetto Corsa Competizione, Assetto Corsa, Assetto Corsa EVO, Assetto Corsa Rally, Le Mans Ultimate, F1 25, and F1 24. Single `.exe`, no installer.

**Main Application**

![RacePulse Preview](site/static/assets/application-preview.gif)

If RacePulse improves your setup, please consider giving this repo a star. It helps more sim racers discover the project.

[![Star on GitHub](https://img.shields.io/badge/Star_on_GitHub-Support_RacePulse-111827?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gAlexander77/racepulse-release/stargazers)

**Website:** [racepulse.racing](https://racepulse.racing/) - full feature breakdown, live previews, and setup guides.

**Download:** [Latest Release](https://github.com/gAlexander77/racepulse-release/releases)

## Free Features (Current)

- iRacing, Assetto Corsa Competizione, Assetto Corsa, Assetto Corsa EVO, Assetto Corsa Rally, Le Mans Ultimate, F1 25, and F1 24 support with auto-detection
- 16 overlay widgets
  - Basic: Speed, Gear, RPM, Lap Times, Delta, Inputs, Fuel, and G-Force
  - Advanced: Telemetry Core, Inputs Telemetry, Flat Track Map, Track Map, Relative, Standings, Lap Log, and Flag Panel
- Flag Panel: an LED flag box that lights with the sim's flag, including SC, VSC, and FCY; run two, one on each side of the screen
- Per-widget customization on a Customize page with a live preview
- Widget layouts: save the widgets on screen and switch between setups
- Arrange widgets by dragging them on your monitor, then lock them for racing (click-through)
- Widgets hide while no game is sending telemetry (Only show with telemetry, on by default)
- Country flags in Relative and Standings (iRacing, F1, and Le Mans Ultimate online servers)
- US or UK English, a Settings window, and a getting-started Help guide
- Sessions (experimental): turn on Record sessions to save your laps on your PC, then compare any two and see where the time went, turn by turn. See the [Sessions page](https://racepulse.racing/sessions/)
- Dashboards for a second screen: Telemetry, Standings, and Relative, in their own windows or in a browser on your network (browser view is experimental)
- VR widgets in your headset through SteamVR (experimental). See the [VR Guide](https://racepulse.racing/vr/)
- Single executable download (no installer)

## Quick Start

1. Download `RacePulse.exe` from [Releases](../../releases)
2. Launch it (no install required)
3. Start your sim (iRacing, ACC, AC, AC EVO, AC Rally, LMU, F1 25, or F1 24) and load into a session. RacePulse auto-connects. LMU and F1 need one in-game setting first; see [Supported Games](#supported-games).
4. In **All widgets**, turn on the widgets you want, drag them into place, and choose **Lock for racing** in the bottom bar

## Preview

**Widget Customization**

![Widget customization preview](site/static/assets/widget-customization-preview.gif)

**Overlay Widget**

![iRacing inputs telemetry overlay at Sebring](site/static/assets/iracing-input-telemetry-overlay-sebring.gif)

**Works across multiple titles (LMU in preview below)**

![Standings, Flat Map, and Inputs Telemetry widgets active in Le Mans Ultimate at Laguna Seca](site/static/assets/lmu-overlay-preview.gif)

**Assetto Corsa EVO: Inputs Telemetry over the game**

![Inputs Telemetry widget showing throttle, brake, gear, speed, and steering in Assetto Corsa EVO](site/static/assets/assetto-corsa-evo-overlay-preview.gif)

**Use multiple widgets at once. Relative, Standings, Flat Map, and Inputs Telemetry active in iRacing**

![Relative, Standings, Flat Map, and Inputs Telemetry widgets active in iRacing at Oschersleben](site/static/assets/iracing-overlay-preview.gif)

**VR widgets in your headset. Relative, Standings, Inputs Telemetry, Lap Log, and Flat Map in iRacing**

[![Relative, Standings, Inputs Telemetry, Lap Log, and Flat Map VR widgets in iRacing at Okayama International Circuit](site/static/assets/vr-overlay-preview.webp)](https://racepulse.racing/vr/)

## What this repository is for

This repo is the public release, documentation, issue tracking, and Hugo website home for RacePulse.

- Download portable Windows executables with SHA-256 checksums
- Read feature documentation and setup guides
- Track release notes and known issues

The main RacePulse application source code is private and not published in this repository. Builds run in the private source repository and arrive here as verified drafts; this repo owns public distribution and the website. See [RELEASING.md](RELEASING.md) for the handover and publication checks.

## Download

Get the latest build from [Releases](../../releases).

Each release includes:

- `RacePulse.exe` (main application)
- `RacePulse.exe.sha256` (download integrity checksum)
- `release-manifest.json` (build record: version, tool versions, and file sizes and hashes)

RacePulse also updates itself: it checks for new versions when it starts and offers to download, verify, and install them. Your settings, widget places, and layouts live in `%USERPROFILE%\.racepulse` and are kept across updates.

## Supported Games

| Game                           | Transport     | Setup                                                                                                   |
| ------------------------------ | ------------- | ------------------------------------------------------------------------------------------------------- |
| **iRacing**                    | Shared memory | No configuration needed. Detected automatically when iRacing is running                                 |
| **Assetto Corsa Competizione** | Shared memory | No configuration needed. Detected once you load into a session (not from the main menu)                 |
| **Assetto Corsa**              | Shared memory | No configuration needed. Detected once a session is loaded (the main menu is a separate launcher)        |
| **Assetto Corsa EVO**          | Shared memory | No configuration needed. Game version 0.6 or newer; detected once a session is loaded                   |
| **Assetto Corsa Rally**        | Shared memory | No configuration needed. Sends data while you drive a stage                                             |
| **Le Mans Ultimate**           | Shared memory | Enable Plugins in LMU's Gameplay settings; uses the built-in shared memory interface                    |
| **F1 25**                      | UDP           | Enable UDP telemetry in game settings and set the port to 22025, 22024, 22023, or 20777 (format 2025)   |
| **F1 24**                      | UDP           | Enable UDP telemetry in game settings and set the port to 22025, 22024, 22023, or 20777 (format 2024)   |

Per-game guides: [iRacing](https://racepulse.racing/iracing-overlay/) · [ACC](https://racepulse.racing/acc-overlay/) · [Assetto Corsa](https://racepulse.racing/assetto-corsa-overlay/) · [Assetto Corsa EVO](https://racepulse.racing/assetto-corsa-evo-overlay/) · [Assetto Corsa Rally](https://racepulse.racing/assetto-corsa-rally-overlay/) · [Le Mans Ultimate](https://racepulse.racing/lmu-overlay/) · [F1 25](https://racepulse.racing/f1-25-overlay/) · [F1 24](https://racepulse.racing/f1-24-overlay/)

RacePulse automatically detects which game is running and begins capturing telemetry. If F1 doesn't connect, another app may be using that port: pick another of these ports in the game.

Relative, Standings, and Flat Track Map work in iRacing, Le Mans Ultimate, and F1. Delta works in iRacing, Le Mans Ultimate, ACC, and Assetto Corsa EVO. Every other widget works in all of these games except Assetto Corsa Rally, which has eight: Speed, Gear, RPM, Lap Times (the stage clock), Inputs, G-Force, Telemetry Core, and Inputs Telemetry. Track Map shows the other cars in iRacing, Le Mans Ultimate, and F1.

## Core Features

- Real-time racing telemetry overlays for iRacing, ACC, Assetto Corsa, Assetto Corsa EVO, Assetto Corsa Rally, Le Mans Ultimate, F1 25, and F1 24
- Modular widget system (speed, gear, RPM, delta, inputs, fuel, G-force, relative, standings, track map, lap log, flag panel, and more)
- Per-widget customization with persistent settings
- Widget layouts that remember their widgets, places, sizes, settings, and monitors
- Arrange and Lock for racing (click-through), with an Overlay menu for Only show with telemetry, Recenter, and Turn all off
- Sessions: your laps saved on your PC once you turn on Record sessions, with lap comparison (experimental)
- Single executable distribution — no installer required

## System Requirements

- Windows 10/11 (64-bit)
- Graphics driver with desktop composition enabled
- For F1 games: UDP telemetry enabled in game settings, sent to one of RacePulse's ports
- For Le Mans Ultimate: Enable Plugins turned on in the game's Gameplay settings
- For Assetto Corsa EVO: game version 0.6 or newer

## Documentation

- See `docs/features.md` for an end-user feature overview
- See `docs/install.md` for installation, first-run setup, and upgrading
- See `CHANGELOG.md` for release history

## License

This repository is distributed under a proprietary binary-use license.
See `LICENSE` and `EULA.md`.
