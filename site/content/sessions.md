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
2. Turn on **Record sessions**. The same switch is in **Settings › Sessions**. A light at the top of the page says whether RacePulse is recording, and turns it on or off.
3. Drive. RacePulse saves each complete lap as you cross the line. Out laps and in laps aren't saved.

Your first lap draws itself on the page while you drive it. The page says what RacePulse is waiting for and, if a lap isn't saved, why. A small note over the game says the same until your first lap is saved.

Turn **Record sessions** off at any time. The laps you saved stay until you delete them.

## Your laps

Pick a track and car at the top of the page, and one of your sessions there. That session's laps are in a strip across the top, in the order you drove them. Beside them are your best lap and your best possible lap: the one you'd drive with your best time in each sector.

## Compare two laps

Open a lap and it is compared with your reference lap. Press the lap it's compared with to pick any other on the same track in the same car. Laps from another day show their day, so they don't look like laps from this session.

- **Where the time went** names the turns where you lost or gained the most.
- **The map** shows where you lost and gained time along the lap, with a ring for the reference car.
- **Your turns** are a strip above the charts: stronger red where a turn cost more, green where you gained. A table has each turn's braking point, slowest speed, full throttle, and exit speed.
- **Charts** of speed, the gap, and your pedals along the lap; steering and gear are a press away. Drag across a chart to zoom into a stretch, or press a sector. It then says how long that part is and what it cost you. **Whole lap** or Escape goes back.
- **Compare with your reference,** in the ⋯ menu, turns the comparison off, to see a lap on its own.
- **Set as reference** makes a lap your reference lap: right-click it, or use the ⋯ menu. When another lap is your reference, **Set all-time best as reference** goes back to your fastest.

## A whole session

Open a session to see every lap in one table with its sectors, gap, fuel, top speed, and tires. The session's best is in purple, and a chart shows the lap times through the session as dots.

Tags mark a lap the sim marked invalid (ACC, F1, and Assetto Corsa EVO), a lap where you went off track (iRacing, Le Mans Ultimate, and Assetto Corsa), and a lap on a wet track.

## Your reference lap while you drive

Your reference lap is your fastest valid lap on the track in that car, or the lap you chose with **Set as reference**. In **Inputs Telemetry**, on its Customize page:

- **Show Reference Lap** draws your reference lap's throttle and brake behind your own as you drive, at the same place on track.
- **Show Time to Reference** shows how far ahead or behind you are. It is off until you turn it on.
- **Look Ahead** shows what the reference lap does in the next 1 to 3 seconds, so you see its braking point coming. It is 2 seconds unless you change it.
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
- Assetto Corsa Rally has no laps, so Sessions isn't available in it.
- Assetto Corsa EVO's free roam sends no lap data, so it saves no laps.
- Assetto Corsa lists two layouts of the same track together.
- Le Mans Ultimate's sector times can differ from the game's by up to about two tenths of a second.
