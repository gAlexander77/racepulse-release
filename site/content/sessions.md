---
title: "Sessions: Lap Analysis"
seoTitle: "Free Sim Racing Lap Analysis: Save and Compare Your Laps"
subtitle: "Save your laps on your PC and see where you gain and lose time, turn by turn. Experimental and free."
description: "RacePulse Sessions saves your sim racing laps on your PC and compares any two: where the time went, braking points, speed and input charts, and your reference lap in Inputs Telemetry. Free."
ogImage: "assets/application-preview.jpg"
---

Sessions is a page in RacePulse that saves the laps you drive and shows where you gain and lose time against your best lap or any other. Sessions is **experimental**, **free**, and **off until you turn it on**. It needs RacePulse 0.5.0 or later.

**Experimental** means Sessions is new and still changing. What it can show depends on what each sim sends, so some numbers and tags aren't there in every game (see [Good to know](#good-to-know)). If something looks wrong, please [open an issue on GitHub](https://github.com/gAlexander77/racepulse-release/issues) with the sim, the track, and what you saw.

## Turn it on

1. Open **Sessions** in RacePulse's side menu.
2. Turn on **Record sessions**. The same switch is in **Settings › Sessions**. The page's header says **Recording on** or **Recording off**.
3. Drive. RacePulse saves each complete lap as you cross the line. Out laps and in laps aren't saved.

Turn **Record sessions** off at any time. The laps you saved stay until you delete them.

## Your laps

Your laps are listed by track and car, in sessions, with your newest session open. Your best lap is at the top, and **Best possible** shows the lap you'd drive with your best time in each sector. **Find a track or car** filters the list.

## Compare two laps

Open a lap to compare it with your reference lap or with any other lap on the same track in the same car, chosen in **Compared with**.

- **Where the time went** names the turns where you lost or gained the most.
- **Turn by turn** shows what each turn cost or gained: braking point, slowest speed, full throttle, and exit speed, as **Bars** or a **Table**.
- **Charts** of speed, throttle, brake, steering, and gear along the lap, beside the track map. Drag across a chart to zoom into a stretch, or zoom to a sector. **Whole lap** or Escape goes back.
- **Compare** turns the comparison off, to see a lap on its own.
- **Use as reference** makes the lap you're looking at your reference lap.

## A whole session

Open a session to see every lap in one table with its sectors, gap, fuel, top speed, and tires. The session's best is in purple, and a chart shows the lap times through the session as dots.

Tags mark a lap the sim marked invalid (ACC, F1, and Assetto Corsa EVO), a lap where you went off track (iRacing, Le Mans Ultimate, and Assetto Corsa), and a lap on a wet track.

## Your reference lap while you drive

Your reference lap is your fastest valid lap on the track in that car, or the lap you chose with **Use as reference**. In **Inputs Telemetry**, on its Customize page:

- **Show Reference Lap** draws your reference lap's throttle and brake behind your own as you drive, at the same place on track.
- **Show Time to Reference** shows how far ahead or behind you are.
- **Look Ahead** shows what the reference lap does in the next 1 to 3 seconds, so you see its braking point coming.
- **Reference Lap** picks your reference lap, this session's fastest, or your last lap.

On a track RacePulse doesn't have built in, the **Track Map** widget draws the circuit from a lap you saved, without turn numbers.

## Save and share laps

- **Save as a file** saves a lap as a `.lap` file for another RacePulse driver, or as a spreadsheet (CSV) with a row for each meter. Files go in the `lap-exports` folder in `%USERPROFILE%\.racepulse`. A `.lap` file carries your in-game driver name.
- **Import a lap** opens `.lap` files someone sent you, to compare with or drive against. You can pick several at once.

## Space and deleting laps

**Settings › Sessions** shows how much space your laps take and deletes sessions, some or all, asking first. A two-minute lap takes about 50 KB.

The same place sets the page's **Units**, metric or imperial, and its **Lost and gained colors**: orange and blue are easier to tell apart than red and green with red-green color blindness.

## Your laps stay on your PC

Laps are saved in `%USERPROFILE%\.racepulse` on your PC. RacePulse doesn't upload them, and nothing is saved until you turn on **Record sessions**. See the [Privacy Policy](/privacy/).

## Good to know

- Inputs Telemetry's reference lap and the Track Map on a track RacePulse doesn't know need a saved lap, so they have nothing to show until **Record sessions** is on and you've driven a lap.
- Assetto Corsa EVO's free roam sends no lap data, so it saves no laps.
- Assetto Corsa lists two layouts of the same track together.
- Le Mans Ultimate's sector times can differ from the game's by up to about two tenths of a second.
