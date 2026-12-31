---
title: "Changelog"
subtitle: "Release history and notable changes for RacePulse sim racing telemetry overlays."
description: "Track RacePulse release history, feature additions, fixes, and telemetry overlay improvements."
ogImage: "assets/application-preview.jpg"
---

## v0.6.1 <span class="changelog-date">2026-12-30</span>

RacePulse 0.6.1 uses less memory and less of your processor. Your widgets look the same and still update up to 60 times a second.

### Improved

- **Memory stays level while you race.** With widgets open, RacePulse could climb by hundreds of megabytes during one race.
- **Relative** needs about half the processor time. A change still shows right away; it just isn't redrawn when nothing in it changed.
- **RacePulse's own window is lighter to leave open while you drive.** The live dot in the title bar, the "Waiting for telemetry" spinner, and the Sessions page while it records a lap look the same and need far less processor time. On a high refresh rate monitor the difference is largest.
- **Widget previews in RacePulse's window hold still while another window is in front,** such as your game, and carry on when you click back into RacePulse.

### Good to know

- Only the previews hold still. Widgets over your game, dashboards, and VR widgets always keep moving.
- There's nothing to set up. Your widgets, layouts, settings, and saved laps stay as they are.

Something not right? Please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the game, the track, and what you saw.

## v0.6.0 <span class="changelog-date">2026-12-25</span>

RacePulse 0.6.0 adds Assetto Corsa Rally, puts your lap on one screen in Sessions, and makes the side menu calmer.

### New

- **Assetto Corsa Rally:** drive a stage and RacePulse connects by itself, with nothing to set up. Eight widgets work: Speed, Gear, RPM, Inputs, G-Force, Lap Times (the stage clock), Telemetry Core, and Inputs Telemetry. The Telemetry dashboard works too. See the [Assetto Corsa Rally page](/assetto-corsa-rally-overlay/).
- **Sessions on one screen (experimental):** the whole page is new, and everything it did before is still there.
  - **Your laps in a strip across the top,** in the order you drove them, with your best and best possible time.
  - **The map and the charts side by side.** The map shows where you lost and gained time, with a ring for the reference car. Your turns are a strip above the charts: stronger red where a turn cost more, green where you gained.
  - **Drag across a chart to zoom,** as before. It now also says how long that part is and what it cost you.
  - **Set a lap as your reference** by right-clicking it. When another lap is your reference, **Set all-time best as reference** goes back to your fastest.
  - **Compare with a lap from another day,** which now shows its day instead of a lap number. The list is sorted by session.
- **Your first lap in Sessions:** with **Record sessions** on, the lap draws itself on the page while you drive it. The page says what RacePulse is waiting for and, if a lap isn't saved, why. A small note over the game says the same until your first lap is saved.

### Improved

- **Side menu:** more room, a red tint on the page you're on, and one Experimental heading. A crossed-out eye marks a widget that's hidden for now, and a "no" sign marks one the connected game can't feed. Fold the menu with the tab on its edge; the names then show as soon as you point at an icon.
- **Your reference lap in Inputs Telemetry** is drawn 2 seconds ahead unless you choose another **Look Ahead**, so you see its braking point before you get there. **Show Time to Reference** is off until you turn it on.
- **In VR,** Inputs Telemetry shows your reference lap and the Track Map shows the track.
- **Sharper drawing:** Inputs Telemetry, the Flag Panel, and the Sessions charts stay sharp at every size.
- **Connection menu:** the games are always in the same order.
- A new desktop icon and a new RacePulse wordmark.

### Fixed

- **Sessions:** if the game stuttered, a lap could be saved with a time that was too fast, even as your best lap.
- **Sessions:** restarting on lap 1 in Assetto Corsa, ACC, or Assetto Corsa EVO could join two attempts into one lap.
- **Sessions:** after a spin in Le Mans Ultimate or ACC, the gap to the other lap could be wrong for the rest of the lap.
- **Sessions:** a lap file you deleted in File Explorer stayed in the list.
- **Inputs Telemetry:** the graph could show more seconds than its **Graph Length**, and the time to your reference could jump just after the line on short laps, and at Silverstone in ACC.
- **Assetto Corsa and ACC:** RacePulse could stay connected after you closed the game while another Assetto Corsa game was open.
- **Le Mans Ultimate and Assetto Corsa EVO:** RacePulse could disconnect while the game was still running.
- Opening a widget from another page showed All widgets first, and long widget names were cut short on narrow cards.

### Good to know

- Assetto Corsa Rally doesn't send laps, positions, flags, or other cars, so the other widgets and Sessions aren't available in it. VR widgets aren't either.
- If you already saved **Look Ahead** in Inputs Telemetry, your choice stays. **Show Time to Reference** goes back to off only if your reference lap was off too.
- A lap that was already saved with a time that's too fast keeps it. Delete the lap in Sessions if it looks too good to be true.

Something not right? Please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the game, the track, and what you saw.

## v0.5.0 <span class="changelog-date">2026-12-13</span>

RacePulse 0.5.0 adds Sessions, a page that saves your laps and shows where you gain and lose time, and the Track Map, a widget with the circuit's real turns. Both are free.

### New

- **Sessions (experimental):** a new page in the side menu for the laps you drive. It starts off: turn on **Record sessions** on the Sessions page or in Settings › Sessions, and RacePulse saves each complete lap on your PC. Nothing is sent anywhere, and out laps and in laps aren't saved. The page's header says whether recording is on. See the [Sessions page](https://racepulse.racing/sessions/).
  - **Your laps by track and car,** in sessions with the newest open. Your best lap is at the top, with a switch to your best possible lap from your best sectors.
  - **Open a lap** to compare it with your reference lap or any other lap. RacePulse says where the time went, and each turn shows what it cost or gained: braking point, slowest speed, full throttle, and exit speed, as bars or a table.
  - **Charts** of speed, throttle, brake, steering, and gear along the lap, beside the track map. Drag across a chart to zoom into a stretch, or pick S1, S2, or S3; Escape or **Whole lap** goes back.
  - **Open a session** to see every lap in one table with its sectors, gap, fuel, top speed, and tires, the session's best in purple, and the lap times as dots.
  - **Tags** mark a lap the sim marked invalid (ACC, F1, and Assetto Corsa EVO), a lap where you left the track (iRacing, Le Mans Ultimate, and Assetto Corsa), and a lap on a wet track.
  - **Save as a file:** a `.lap` file for another RacePulse driver, or a spreadsheet (CSV) with a row for each meter. **Import a lap** opens `.lap` files.
  - **Settings › Sessions** shows how much space your laps take and deletes sessions, some or all, asking first. A two-minute lap takes about 50 KB.
  - **Your way:** lost and gained time in orange and blue instead of red and green, and metric or imperial units.
- **Your reference lap in Inputs Telemetry:** turn on **Show Reference Lap** to see your reference lap's throttle and brake behind your own as you drive, at the same place on track. **Show Time to Reference** shows how far ahead or behind you are, and **Look Ahead** shows what the reference lap does in the next 1 to 3 seconds, so you see its braking point coming. **Reference Lap** picks your reference lap, this session's fastest, or your last lap. Your reference lap is your fastest valid lap on the track in that car, or the one you choose on the Sessions page.
- **Track Map (Advanced widget):** the circuit's shape with its turns numbered, the turn you're coming to under it, and every car on it. More than 500 layouts are built in for iRacing, Assetto Corsa, Assetto Corsa Competizione, Le Mans Ultimate, Assetto Corsa EVO, F1 25, and F1 24. On a track RacePulse doesn't know, it draws the map from a lap you saved, without turn numbers.
  - **Settings:** track line and outline width and color, text size, car marker size and your marker's color, what each car's marker shows (position, class position, number, or initials), which classes show, marks for the leader and lapped cars, yellow flags (Le Mans Ultimate and F1), and sector lines (iRacing, Le Mans Ultimate, and F1).
  - **Floating:** at Background Opacity 0 its frame goes too, so the map floats over the game.
  - **Arranging:** with no game running, it shows Spa-Francorchamps while you arrange your widgets, so you can place and size it.

### Improved

- **Flag Panel I and II:** Flag Panel and Flag Panel 2 are now called Flag Panel I and Flag Panel II. With the side menu collapsed, their flags show I and II.
- **Side menu:** new icons for Sessions and the Track Map. With the menu collapsed, a short line separates the pages, the Advanced widgets, and the Basic widgets.
- **Small windows:** pages, menus, and charts fit and can be scrolled to at every window size down to 800 × 600, with the side menu open or collapsed.

### Fixed

- Updating RacePulse turned off every widget that was on. From this version, updating leaves them as they were.
- A saved widget layout could be lost if another program held RacePulse's settings file while it started. RacePulse now says so and keeps your layout.
- **F1 25 and F1 24:** when another app held the game's telemetry port, finding the game automatically said no game was running instead of naming the port. **Disconnect** now lets go of the port.
- **Dashboards:** with its port busy, the browser view could come back at the next start after showing as off.

### Good to know

- This update is installed by your current version, which still turns your widgets off while it updates. Turn them back on, or pick your layout from the layout picker in the bottom bar.
- Inputs Telemetry's reference lap and the Track Map on a track RacePulse doesn't know need a saved lap, so they have nothing to show until **Record sessions** is on and you've driven a lap.
- Assetto Corsa EVO's free roam sends no lap data, so it saves no laps. Assetto Corsa lists two layouts of the same track together. Le Mans Ultimate's sector times can differ from the game's by up to about two tenths of a second.

Sessions is experimental. If something looks wrong, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the track, and what you saw.

## v0.4.7 <span class="changelog-date">2026-12-07</span>

RacePulse 0.4.7 tells you when another app is taking F1's telemetry, and fixes VR widgets that could stop showing in the headset.

### Improved

- **F1 25 and F1 24:** when another app on your PC is taking the game's telemetry, RacePulse now tells you in the header, instead of looking as if the game isn't running. Close that app, or switch the game's UDP port to the free one RacePulse suggests, and it connects by itself.

### Fixed

- In VR, the headset could stop showing your widgets with "Couldn't capture the widgets for the headset (capture error 0x80070057)" and not recover. RacePulse now brings the widget back by itself.

## v0.4.6 <span class="changelog-date">2026-11-30</span>

RacePulse 0.4.6 lets you put your own wheel picture in Inputs Telemetry, and moves RacePulse to the newest version of the framework its windows are built on.

### New

- **Your own wheel picture in Inputs Telemetry:** on the widget's Customize page, click **Choose picture…** under Show Steering Wheel to use your own picture in place of RacePulse's wheel. It turns with your wheel, in the preview and on your screen.
  - **Pictures:** PNG, JPG, WebP, or SVG, up to 5 MB. A square picture with a clear background works best.
  - **Wheel Image Size** sets how large it's drawn, from 50 to 125, where 100 matches RacePulse's wheel.
  - **Your picture stays:** RacePulse keeps its own copy, so it's still there after you move or delete the original.
  - **Use RacePulse's wheel** goes back to the built-in wheel.

### Improved

- **Under the hood:** RacePulse's windows now run on the newest stable version of their framework, which brings a number of fixes for Windows.

## v0.4.5 <span class="changelog-date">2026-11-25</span>

RacePulse 0.4.5 adds Assetto Corsa EVO and the Flag Panel, an LED flag box for your screen, and fixes two confusing connection errors.

### New

- **Assetto Corsa EVO:** RacePulse now reads Assetto Corsa EVO, from game version 0.6. Load into a session and it connects by itself, with nothing to install or turn on in the game. Speed, Gear, RPM, Lap Times, Delta, Inputs, Fuel, G-Force, Telemetry Core, Inputs Telemetry, Lap Log, and the Flag Panel work in EVO, with its live delta to your best lap, lap validity, brake bias, TC and ABS settings, and flags. See the [Assetto Corsa EVO page](https://racepulse.racing/assetto-corsa-evo-overlay/).
- **Flag Panel:** an LED flag box on your screen that lights with the flag the sim is showing you, in every supported game. Yellow and red flash, blue flashes slower, the checkered flag is a checkerboard, and the safety car, virtual safety car, and full course yellow show as SC, VSC, and FCY. When two flags are out, the more urgent one shows.
  - **Two panels:** turn on **Flag Panel 2** for a second one with its own place and settings, for example one on each side of the screen.
  - **Settings:** an 8 × 8, 16 × 8, or 16 × 16 LED grid, round or square LEDs, glow, brightness, flashing speed, whether green, blue, and white flags show, the panel's housing, and the flag's name under it. Green shows for 3 seconds by default, and by default the panel hides while no flag is out.
  - **Flashing** is never faster than 3 flashes a second, and **Steady** lights every flag without flashing.
  - **Preview every flag** on its Customize page: pick one from the bar under the preview, or choose **Play all**. Hovering a flag shows which sims send it, and with a sim connected, the flags it doesn't send are dimmed.
- **Safety car, virtual safety car, and full course yellow:** RacePulse now tells them apart from a plain yellow: the safety car and virtual safety car in F1, the full course yellow in Le Mans Ultimate, and a caution in iRacing.

### Improved

- **iRacing flags:** the meatball (repair) flag and debris now come through, and a waved caution counts as a yellow.

### Fixed

- After you closed Assetto Corsa or ACC, the header could show a red error saying the game wasn't running. It no longer does.
- When RacePulse found a game but couldn't connect to it, the header showed a technical error. It now says what to do, for example: "Couldn't connect to F1 24/25. Start the game and load into a session, then try again."

### Good to know

- Assetto Corsa EVO doesn't share other drivers' names, laps, or times, so Relative, Standings, and Flat Track Map aren't offered there. It sends no sector times either.
- Each sim sends its own set of flags. The Flag Panel's Customize page shows which sims send each one.

If something looks wrong in your sim, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the widget, and what you saw.

## v0.4.4 <span class="changelog-date">2026-10-18</span>

RacePulse 0.4.4 adds dashboards for a second screen: Telemetry, Standings, and Relative, in their own windows or in a browser on a phone, tablet, or another screen on your network (experimental).

### New

- **Dashboards:** the Dashboard page is now **Dashboards**, with three dashes for a second screen: **Telemetry**, and new full-screen **Standings** and **Relative**. Choose one to preview it and change its settings, then **Pop out** its own window, which goes borderless full screen on any monitor.
- **Standings and Relative dashes** fill any screen, from a phone to a 4K monitor. They group classes under colored bands, keep your car in view, show country flags and maker logos, and have their own settings, including **Text Size** for Standings.
- **Browser view (experimental):** show the dashes in a web browser, on this PC or on a phone, tablet, laptop, or dash screen on your network, with nothing to install on that device. Turn it on under **Dashboards › Browser & phone**, then turn on **Allow other devices** and scan the QR code with your phone.
  - **Each device** can show a different dash. They all follow the settings you choose in RacePulse, and the frame rate can be 15, 30, or 60.
  - **The home page** at `http://<your PC>:8095/` lists all three. On a phone, add it to your Home Screen as **RacePulse Dashboards**; each dash has a home button that shows when you touch the screen.
  - [Requested on GitHub](https://github.com/gAlexander77/racepulse-release/issues/11).

### Fixed

- **Telemetry dash:** in iRacing, the rev lights follow the car's shift lights instead of lighting up early.
- **iRacing:** a driver whose license color is missing no longer gets a broken color.

### Good to know

- The browser view is off by default, and nothing runs while it's off. When it's on, it answers only this PC until you allow other devices, and then only devices on your own network.
- The first time you allow other devices, Windows asks whether to let RacePulse on your network.
- On iPhone, full screen needs **Add to Home Screen**. To keep the screen on, set **Settings › Display & Brightness › Auto-Lock** to **Never**.
- Pages need a browser from 2023 or later.

If something looks wrong in your sim or on a screen, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the dash or widget, the device, and what you saw.

## v0.4.3 <span class="changelog-date">2026-10-17</span>

RacePulse 0.4.3 fixes RacePulse closing when you turned off VR widgets.

### Fixed

- Turning off **Show widgets in VR** right after your headset connected could close RacePulse. It no longer does, and a widget or the Dashboard window closed while it is still opening can no longer close it either.

If something looks wrong in your sim or headset, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the widget, and what you saw.

## v0.4.1 <span class="changelog-date">2026-10-17</span>

RacePulse 0.4.1 adds VR widgets (experimental), maker logos in Relative and Standings, and a launch screen. It also fixes RacePulse opening twice and widgets taking the focus from your game.

### New

- **VR widgets (experimental, free):** see your widgets in your headset: in games running through SteamVR, with any SteamVR headset, and in Direct3D 11 games on other OpenXR runtimes. Games on the old Oculus PC SDK aren't supported; switch them to their OpenXR or SteamVR mode. Turn on **Show widgets in VR** on the new **VR widgets** page; it's off by default, and nothing VR loads until you turn it on. A short guide takes you through choosing widgets, starting VR, and placing them.
- **VR layouts:** VR has its own layouts, kept apart from your desktop layouts, and each VR widget has its own settings. Start from your desktop widgets or pick new ones. VR starts with the layout you selected last.
- **Place widgets from inside the headset:** RacePulse's tab in the SteamVR dashboard shows, hides, moves, resizes, and sets up your VR widgets, and switches layouts. From the keyboard, **Ctrl+Alt+Home** starts or ends editing, **Ctrl+Alt+End** recenters the widgets on your view, and **Ctrl+Alt+Page Down** switches to the next VR layout.
- **Desktop or headset, never both:** while a VR session runs, your desktop widgets hide, and they come back when it ends.
- **Manufacturer logos** in Relative and Standings: each car's maker before the driver's name, in iRacing, Le Mans Ultimate, and F1. Standings shows them by default; in Relative, turn on **Show Manufacturer Logos**.
- **Launch screen:** RacePulse shows a short loading animation while it starts, then the whole window at once.

### Improved

- The Dashboard has its own monitor icon in the side menu, Settings, and its quick-link card.
- The Widget layouts, VR widgets, and Dashboard pages have their own header photos.

### Fixed

- Opening RacePulse while it's already running now brings the open window forward, instead of starting a second copy.
- Widgets no longer take the keyboard focus from your game when they open or reappear.
- **Inputs Telemetry:** the gear and speed no longer get cut off in short windows, and the corners are round again when the steering wheel is hidden.

### Good to know

- VR widgets are experimental. With **Show widgets in VR** off, RacePulse works as before.
- If you use VR widgets, turn off **Show widgets in VR** before deleting RacePulse. The [Uninstall](https://racepulse.racing/uninstall/) page lists everything RacePulse keeps on your PC and how to remove it.
- The [VR Guide](https://racepulse.racing/vr/) has the recommended settings and setup.

If something looks wrong in your sim or headset, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the widget, and what you saw.

## v0.4.0 <span class="changelog-date">2026-10-12</span>

RacePulse 0.4.0 redesigns the main window and most widgets, adds the Standings and Lap Log widgets, brings Relative and Standings to Le Mans Ultimate and F1, and adds widget layouts, a Settings window, and a getting-started Help guide.

**Behavior change:** widgets now hide when no game is sending telemetry. **Only show with telemetry** is on by default, including for existing setups. Locked widgets count down for 5 seconds, then hide, and come back as soon as telemetry returns. They always show while you arrange them. To keep widgets on screen all the time, open the **Overlay** menu in the bottom bar and turn off **Only show with telemetry**, or choose **Keep showing** on the countdown banner.

**Upgrading from 0.3.5:** your widgets, their places, and their settings carry over. They stay in `%USERPROFILE%\.racepulse`. Edit Mode is now **Arrange**, click-through is **Lock for racing**, and each widget's settings are on its own **Customize** page.

### New

- **Standings widget:** the whole field by class in six layouts: Classic Multiclass, Timing Tower, Class Columns, Battle View, Analyst, and Practice and Qualifying. Every column can follow the layout or be shown or hidden. Purple marks a class's fastest lap and green a personal best. Works in iRacing, Le Mans Ultimate, and F1.
- **Lap Log widget:** every lap under a banner of the session best and your best, with its delta, IN and OUT pit tags, and optional sectors, fuel used, temperatures, top speed, and position. A live row shows the lap you're driving. Works in every supported sim.
- **Relative in Le Mans Ultimate and F1:** Relative now works in Le Mans Ultimate and F1 as well as iRacing.
- **Country flags** in Relative and Standings: from profile flair in iRacing, nationality in F1, and nationality on Le Mans Ultimate online servers. Show Country Flags is on by default.
- **Widget layouts:** save the widgets on screen, with their places, sizes, and settings, as named layouts, and switch between them from the bottom bar. The Widget layouts page shows each layout across your monitors, and layouts remember the monitors they were saved on. Choose No layout to use RacePulse without them.
- **Settings window** (the gear at the top of the window, or Ctrl+,): language, the compact sidebar, Only show with telemetry, the selected layout, the connection and each sim's setup, updates, and the data folder in one place, with search.
- **Language:** English (US), English (UK), or Automatic, in Settings › General. English (UK) uses British spelling in the main window and every widget. Automatic decides from your Windows language and time zone, on your computer.
- **Overlay menu** in the bottom bar, with Only show with telemetry, Recenter all widgets, and Turn all off. Recenter and Turn all off now ask first.
- **Help is a getting-started guide:** four steps (connect your sim, turn on widgets, place and lock them, save a layout) that tick off as you go, plus tips and setup for each sim.
- **Telemetry dashboard (experimental):** a car-style dash in its own window for a second screen, with borderless full screen. Open it from Dashboard in the side menu and choose Pop out.
- **Setting hints:** hover a setting name with a dotted underline for a short explanation.
- **Preview backdrops:** on a widget's Customize page, see it over a sunny, stormy, or night track.

### Improved

- **Redesigned main window:** a widget sidebar, an All widgets gallery with live previews and Advanced widgets first, a Customize page for each widget with a large preview, and a bottom bar with the layout picker, the widget count, and Arrange / Lock for racing.
- **Arrange and Lock for racing** replace Edit Mode and Click-Through. Turning a widget on starts Arrange, and you can set widgets up before starting a game. While arranging, each widget has a lock button and a × that turns off just that widget.
- **Relative redesign:** class colors, car numbers, laps-ahead colors, a headset for who's talking on the radio (iRacing), an optional header with strength of field or the session, Hide Parked Cars, Your Row Color, and smooth row animations. Its window fits what it shows.
- **Relative in iRacing:** gaps between classes are measured on your class's lap, so a faster car alongside reads close to 0.0. OUT now marks a car on the lap after it leaves the pits, instead of every car at a race start. From the garage, while spectating, or in a replay, it centers on the car the camera follows.
- **Flat Track Map redesign:** horizontal or vertical, a lane per class, tags with position, number, or initials, sector lines, yellow flag zones, a pit lane row, and warnings when a faster class closes on you.
- **Telemetry Core redesign:** choose each readout from 19 readings, with an optional delta bar, pedal bars, fuel bar, flags, and ABS light.
- **Inputs Telemetry redesign:** a steering wheel at either end that uses the car's own steering lock in iRacing and Le Mans Ultimate, ABS shown on the brake line (iRacing and ACC), and more graph settings. The pedal bars sit closer together, in Inputs too.
- **Basic widgets redesign:** RPM can show rev lights, Speed an optional session top speed and pit limiter state, Lap Times three layouts, and G-Force rings, a trail, and lap peaks. Numbers sit in fixed slots, so they no longer shift as they change.
- **Fuel:** use per lap is now averaged over your recent laps, leaving out pit and refueling laps. Optional fuel to finish, a SAFE, TIGHT, or SHORT status, and fuel to add at your next stop.
- **Widgets a sim can't feed now hide** instead of staying on screen empty, with a notice that says why. They come back in the same place when you switch to a sim that supports them.
- Each widget card shows the sims it works in, and settings that only some sims support are marked.
- Widgets now open as windows of RacePulse itself instead of separate helper programs, and they have their own taskbar button, so the main window is easy to find.
- Delta is now offered only in iRacing, Le Mans Ultimate, and ACC. F1 and Assetto Corsa don't send a live delta, so it used to sit at +0.000 there.
- F1 25's 2026 Season Pack telemetry format is supported.
- **Le Mans Ultimate:** car numbers and team names come from the game, so custom-team cars show their real numbers. Driver names drop LMU's account tag, and class names read cleanly.
- **Le Mans Ultimate:** time left, laps left, and your class position now reach the widgets.
- Clearer connection errors: picking a game that isn't running now says to start it and load into a session.

### Fixed

- **iRacing:** drivers whose names arrive as question marks (characters iRacing's data can't hold) now show as Driver #N with their car number.
- **iRacing:** Delta shows dashes while iRacing marks the delta invalid, instead of 0.000.
- **Le Mans Ultimate:** Delta shows dashes before you have a best lap, instead of a red +0.000.
- Delta shows a plain 0.000 when you're level with your best, instead of a red +0.000.
- Telemetry Core shows a dash instead of P0 when you have no position yet.
- G-Force now shows the force you feel on both axes: out of the corner, up under braking, and down under acceleration.
- **F1:** best laps now show in Lap Times; the Best row used to stay empty.
- **F1:** races were reported as an unknown session, and Sprint Shootouts as races.
- **F1:** the Flat Track Map put every car on the start line. Cars now show where they are on the lap, including you on your out lap.
- **F1:** a car after an empty grid slot could be missing from the field.
- **F1:** the Inputs Telemetry steering wheel turned the wrong way.
- **ACC:** an unset best lap showed as a huge time; it now shows as no time.
- **ACC and Assetto Corsa:** the Inputs Telemetry steering wheel turned the wrong way and only about a third of the way at full lock.
- Retry after a failed update now starts the download again.

### Good to know

If something looks wrong in your sim, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the widget, and what you saw.

- **F1:** if RacePulse doesn't connect, another app may be using the port the game sends to. Pick another of RacePulse's ports (22025, 22024, 22023, or 20777) in the game, or close the other app.
- **Le Mans Ultimate:** country flags need an online server; single-player sessions have none. The Lap Log's session best clears when the driver who set it leaves.
- Standings counts positions gained only if RacePulse was running before the green flag, and counts pit stops and stints from what it has seen.
- A layout's widgets on a monitor that isn't connected stay where they were saved. Use Recenter all widgets to bring them onto your screen.
- The telemetry dashboard is experimental and has few settings for now.

---

## v0.3.5 <span class="changelog-date">2026-10-04</span>

### Added

- Smooth opening and closing animations for settings drawers and confirmation dialogs, with reduced-motion support.
- **Star on GitHub** in Home and Help, making it easy to support RacePulse through the public repository.

### Fixed

- More reliable update installation and restart, including downloads staged on a different drive and recovery when replacing the executable fails.
- Safer widget startup, reconnection, and shutdown when connections are slow, interrupted, or closed mid-operation.
- Settings save/reset failures now preserve edits and report the problem instead of appearing to succeed.
- More consistent lap references and sector timing around missing lap counters, session changes, and stationary periods.
- Startup problems now show recovery guidance, and transient event-registration failures retry automatically.

### Improved

- Bounded telemetry queues and lap-analysis buffers reduce unnecessary background work and memory growth during interrupted or stationary sessions.
- The familiar main-page layout and widget designs are preserved, with bundled fonts and icons for offline use.

---

## v0.3.4 <span class="changelog-date">2026-07-16</span>

### Fixed

- **Le Mans Ultimate:** RacePulse now works on fresh LMU installs with zero setup. It reads the shared memory interface built into the game, so the separate shared memory plugin DLL is no longer required — just turn on **Settings > Gameplay > Enable Plugins**. Previously, LMU telemetry silently depended on a plugin that other apps happened to install; without it, RacePulse never detected the game. Older LMU versions that predate the built-in interface still fall back to the plugin if installed.

### Improved

- **Le Mans Ultimate:** your car is now identified directly by the game instead of through name-matching heuristics
- In-app Help and the website setup guides for LMU rewritten for the zero-setup flow

---

## v0.3.3 <span class="changelog-date">2026-07-16</span>

### Added

- Widgets can now be hidden and shown again without losing them — hiding previously closed the widget for good
- Smarter delta timing: the reference lap is now selected automatically and new personal bests are promoted as you set them

### Fixed

- **iRacing:** tire pressures now show real PSI values (a unit conversion ran the wrong way, giving readings in the thousands)
- **iRacing:** on-track detection works again — it was permanently "off track", which kept dependent widgets dark
- **iRacing:** shift lights now scale to each car's actual redline instead of a fixed RPM
- **iRacing:** checkered and cooldown phases are no longer swapped at the end of a race, and wind speed uses the correct unit
- **iRacing:** the last driver in the session roster is no longer missing from the leaderboard
- **iRacing:** leaderboard gaps to the leader are now accurate
- **ACC:** shift lights work again (a data type mismatch left them permanently dark)
- **ACC:** the clutch bar no longer reads 100% while driving — the sim reports clutch engagement, which is now converted to pedal position
- **ACC & AC:** pausing the game no longer disconnects the session after a few seconds
- **ACC:** the live delta now works from your second lap onward
- **ACC:** all three sector times now populate correctly
- **ACC:** your car now appears at its true position on track maps
- **Assetto Corsa:** flags and pit-lane detection now work (the app was reading ACC's memory layout, which AC doesn't share)
- **Assetto Corsa:** phantom cars no longer appear on track maps
- **Le Mans Ultimate:** tire temperatures now display in Celsius instead of raw Kelvin (~350°)
- **Le Mans Ultimate:** track flags and session types now map correctly — green-flag racing no longer shows as a caution, and races are no longer "unknown" sessions
- **Le Mans Ultimate:** the delta no longer compares against sectors you haven't finished driving
- **Le Mans Ultimate:** torn shared-memory frames are discarded instead of producing corrupted readings, and shared-memory faults no longer stop capture
- **F1 24/25:** F1 24 is now auto-detected (a port bug made it undetectable on a fresh start)
- **F1 24/25:** driver names are no longer garbled in F1 25, and several packet layouts were corrected for both games
- **ACC, AC & LMU:** the rev limiter indicator no longer flashes before the car's redline is known
- Widget layouts can no longer be corrupted by a crash during save — saves are atomic, and a damaged file is set aside and recovered from instead of silently overwritten
- Launching RacePulse twice no longer cross-wires widgets between the two instances
- Widgets automatically reconnect if their connection to the main app drops
- The app can no longer hang forever on exit — shutdown is bounded
- Failed auto-connects now back off progressively instead of retrying every 3 seconds
- Fuel-per-lap estimates are no longer skewed by your first lap out of the pits
- Track map no longer shows a bogus gap to the car ahead while crossing the start/finish line
- Invalid values from the sims no longer cause telemetry frames to silently drop
- The inputs graph no longer floods solid red in widget previews
- Rapidly toggling widgets on the Home page no longer gets them stuck

### Improved

- Live widget previews are far more realistic: coherent lap times, ticking sectors, a true live delta, distance-accurate car movement on the track map, and a proper multiclass field — with no flickering lap times
- Lap time, delta, and gaps on ACC now update smoothly instead of stepping a few times per second
- The Help menu now explains that ACC and AC can only be detected once you've loaded into a session

---

## v0.3.2 <span class="changelog-date">2026-07-02</span>

### Added

- Widgets, previews, and pages now show a small error panel instead of going blank if something unexpected goes wrong

### Fixed

- iRacing: projected iRating now reads the correct field and only shows in valid sessions
- Le Mans Ultimate no longer gets stuck in a detect/reconnect loop after the game closes and its shared memory goes stale
- F1: reconnecting now works after capture stops on its own (the UDP port is released properly)
- Fixed hangs that could occur when stopping telemetry capture on iRacing, Le Mans Ultimate, and F1
- Assetto Corsa Competizione and Assetto Corsa no longer hang when the game closes on its own
- Failed auto-connects now retry and surface the error instead of failing silently
- Telemetry no longer bleeds between sessions when switching games

### Improved

- Major performance pass while driving: the Home and dashboard pages stop re-rendering at 60Hz during capture, off-screen widget previews pause, graph canvases only reallocate when resized, and analysis and track-map updates are throttled — noticeably lower CPU and GPU usage
- Home quick links restyled into a single row

---

## v0.3.1 <span class="changelog-date">2026-06-02</span>

### Added

- Help menu in the app header with quick-start steps and per-sim setup instructions (F1 UDP port, Le Mans Ultimate plugin, and more)

### Fixed

- Header tooltips no longer get cut off at the top edge of the window — they now open downward

### Improved

- Redesigned the main app header into a single unified control bar — game detection, connection status, and connect/disconnect now live in one cohesive control instead of separate status badges and buttons
- Edit Mode and Click-Through are now clearly labeled toggle switches, so it's obvious what they control and whether they're currently on
- The widget on/off switch is now screen-reader accessible and shows a brief spinner while a widget starts up or closes (and ignores accidental double-clicks)
- Restyled the "reset to default settings" confirmation dialog to match the rest of the app

---

## v0.3.0 <span class="changelog-date">2026-05-01</span>

### Fixed

- Mid-session crashes during long Le Mans Ultimate races — several edge cases that could take the app down are now caught and contained
- A single slow widget can no longer freeze every other widget on screen
- Telemetry no longer cuts out for a moment during loading screens and session transitions
- F1 telemetry handles unexpected or partial UDP packets without crashing
- Rare crashes when closing the application
- Pit window warning now correctly fires when your fuel tank reaches empty
- Negative fuel readings from sensor glitches no longer break the fuel display
- Personal best laps are now correctly marked in the lap list and session export
- Lap consistency stat is now accurate (it was slightly too generous before, especially with only a few laps recorded)
- Leaderboard rows no longer flicker when two cars share the same position
- Leaderboard gap to the car ahead is now calculated correctly in all cases
- Track map widgets handle missing track data on loading screens — cars no longer fly off to "infinity"
- Le Mans Ultimate: only your car is now identified as the player car (some sessions previously flagged multiple cars)
- Cars sitting exactly on the start/finish line stay visible on the Flat Track Map widget
- Fuel widget's low-fuel red color now triggers at the right moment when remaining laps include a decimal
- Overlay opacity slider can no longer be broken by an invalid value (which previously made every widget invisible)

### Improved

- The auto-updater now only installs stable releases and skips beta/draft versions
- Better error messages when an update fails to download (you'll see what actually went wrong instead of a confusing "checksum mismatch")

### Compatibility

- Existing widget layouts and per-widget settings carry over from earlier versions — no reconfiguration needed

---

## v0.2.9-alpha <span class="changelog-date">2026-04-08</span>

### Fixed

- Fixed a crash in the Relative widget when iRating data was unavailable
- Relative widget no longer flickers or jumps around during cautions and restarts
- Safety rating now displays correctly for all license levels
- Colored gap times now properly show negative signs for cars ahead of you
- Relative gaps are more accurate during the first lap before anyone sets a time
- iRating change column now only shows during race sessions, not practice or qualifying

### Improved

- Game-specific widgets now show a clear error instead of broken data when used with an unsupported game

---

## v0.2.8-alpha <span class="changelog-date">2026-04-03</span>

### Added

- **Relative widget** — see nearby drivers sorted by proximity on track with live gap times, iRating, safety rating, and license class (iRacing only)
- OUT indicator shows when a driver is on their out lap
- PIT indicator shows when a driver is in the pits
- Projected iRating change display (beta, off by default)
- Colored gap times option — enable green/red coloring with +/- signs in widget settings
- Live widget preview on the home page

---

## v0.2.7-alpha <span class="changelog-date">2026-03-27</span>

### Improved

- Website and support buttons on the home page for quick access

### Fixed

- Widget settings (unit preferences, colors, etc.) now survive application restarts

---

## v0.2.6-alpha <span class="changelog-date">2026-03-22</span>

### Added

- Widget position and size persistence — widgets reopen exactly where you left them after restarting the app
- Recenter button to move all open widgets to the center of the main app's screen
- Reset Size button in the widget customization panel to restore default dimensions
- Optional rev lights bar on the Inputs Telemetry widget

---

## v0.2.5-alpha <span class="changelog-date">2026-03-19</span>

### Added

- Website link in the app footer for quick access to racepulse.racing
- Widget icons for basic widgets
- Toast notifications for connection and widget feedback

### Fixed

- Connection error banner persisting after successfully connecting to a game
- Missing window icon in the Windows taskbar

---

## v0.2.4-alpha <span class="changelog-date">2026-03-16</span>

### Added

- Game source selector replaced with visual icon grid showing colored badges for each supported game

### Fixed

- Edit mode banner no longer appears on startup when no widgets are open

### Changed

- Executable renamed from `racepulse.exe` to `RacePulse.exe`

---

## v0.2.3-alpha <span class="changelog-date">2026-03-14</span>

### Added

- Edit mode indicator on each widget overlay — yellow badge shows "Edit Mode Enabled", changes to "Disable Edit Mode" on hover to disable edit mode globally
- Flat Track Map live preview in widget customization panel

---

## v0.2.2-alpha <span class="changelog-date">2026-03-14</span>

### Added

- Flat Track Map widget — horizontal bar showing all cars on track with class-colored dots, player highlight, and position label (supports iRacing, LMU, and F1)
- iRacing competitor data support (car positions, classes, pit status via CarIdx arrays and session info YAML)
- Live preview for Flat Track Map widget with multi-class mock competitors
- Per-game widget support filtering — widgets can declare which games they support, with "Unsupported" badge and tooltip

### Fixed

- Fixed Flat Track Map preview glitch on initial load (state mismatch between simulation and initial telemetry)
- Fixed track map dot bounce when cars complete a lap (CSS calc and section transition timing)

---

## v0.2.1-alpha <span class="changelog-date">2026-03-09</span>

### Added

- Background opacity setting for all widgets
- Graph background opacity setting for Inputs Telemetry widget
- Reset-to-default button with tooltip on number slider settings

### Improved

- Widgets now start in edit mode by default so they're immediately movable
- Revamped all basic widgets with new settings and polished styling
- Simplified RPM widget display
- Streamlined Fuel widget to focus on laps remaining estimation

---

## v0.2.0-alpha <span class="changelog-date">2026-03-08</span>

### Fixed

- Fixed false iRacing detection on app startup when iRacing is not running
- Fixed LMU not reconnecting when joining a session after app is already open
- Fixed LMU not auto-disconnecting when the game is closed
- Fixed LMU input telemetry showing ECU-filtered values instead of actual pedal inputs

### Improved

- LMU throttle, brake, and clutch now show raw pedal inputs (no more phantom spikes from auto-blip, TC, or shift cuts)
- Removed unnecessary debug log file (widget-embed.log) from production builds

---

## v0.1.9-alpha <span class="changelog-date">2026-03-06</span>

### Fixed

- Fixed telemetry provider not cleaning up properly on game disconnect

---

## v0.1.8-alpha <span class="changelog-date">2026-03-06</span>

### Added

- App now prevents multiple instances from running at the same time

### Improved

- Telemetry Core widget no longer shifts when values change
- Improved update process

---

## v0.1.7-alpha <span class="changelog-date">2026-03-04</span>

### Improved

- Redesigned home page layout — cleaner Telemetry Dashboard button and removed cluttered quick actions section

---

## v0.1.6-alpha <span class="changelog-date">2026-03-03</span>

### Added

- Assetto Corsa Competizione support via shared memory (auto-detected, no configuration needed)
- Assetto Corsa support via shared memory (auto-detected, no configuration needed)

### Fixed

- Auto-update now correctly detects new pre-release versions

---

## v0.1.5-alpha <span class="changelog-date">2026-03-01</span>

### Added

- RacePulse now checks for updates on startup and notifies you when a new version is available
- One-click update — download and install without leaving the app
- Updates keep your exe in the same location, no reinstall needed

---

## v0.1.4-alpha <span class="changelog-date">2026-02-27</span>

### Added

- Le Mans Ultimate support via rFactor 2 shared memory (auto-detected, no configuration needed)
- Rounded corners setting for the Inputs Telemetry graph
- New app icon

### Fixed

- More accurate delta-to-best using sector split comparisons instead of estimated lap time
- Fuel now displays in consistent units across all games

---

## v0.1.3-alpha <span class="changelog-date">2026-02-24</span>

### Fixed

- Fixed a crash that could happen when stopping iRacing telemetry capture
- Fixed iRacing telemetry reader freezing under heavy load
- Fixed widget processes not closing properly on app shutdown
- Fixed game providers ignoring app shutdown, causing lingering background activity

---

## v0.1.2-alpha <span class="changelog-date">2026-02-16</span>

### Added

- Pulse icon branding across the app

---

## v0.1.1-alpha <span class="changelog-date">2026-02-15</span>

### Added

- Hover over any button or control to see what it does
- Trying to enable a widget without a game connected now shows a warning message
- Disabled toggles explain why they're disabled instead of silently ignoring clicks

---

## v0.1.0-alpha <span class="changelog-date">2026-02-14</span>

### Added

- iRacing support via Windows shared memory (auto-detected)
- F1 25 support via UDP telemetry (port 22025, auto-detected)
- F1 24 support via UDP telemetry (port 22024, auto-detected)
- Overlay widget system with independent, always-on-top widget windows
- Core widgets: Speed, Gear, RPM, Lap Time, Delta, Inputs, Fuel, G-Force
- Advanced widgets: Telemetry Core (combined display), Inputs Telemetry (live input graph)
- Per-widget customization with persistent settings
- Configurable frame rate per widget (60, 30, 15 FPS)
- Edit mode for widget positioning, click-through mode for racing
- Session recording to local storage
- Auto game detection (scans for running games every 3 seconds)
- Single executable distribution (~21MB, no installer required)
- Live widget previews on dashboard

### Technical

- Unified telemetry model supporting multiple games through plugin architecture
- F1 provider handles both F1 24 and F1 25 via single codebase (packet format detection)
- Auto port discovery for F1 games (scans common ports in parallel)
- Widget overlay processes communicate via TCP IPC
