# Changelog

What's new in each release of Spoilboard Toolbox (Zero Swapper before 0.3.36). Install or update from
[Releases](https://github.com/tmuka/ncsender-plugin-spoilboard-toolbox/releases).

## 0.5.27: Go & Set from the hole-name box in Stock mode

### ✨ New

- **Go & Set from the hole-name box in Stock mode too.** With **Go to also sets XY0** ticked, a tap of Enter still puts a pin in the typed hole (Against Pins) or the stock's corner on it (Corner on X0 Y0); hold Enter (or the Go & Set beside the box) and it does that, then moves over the stock's X0 Y0 dot and sets it. A hold never takes a pin out, and with the box empty it goes to the stock as placed.

### 🔧 Better

- **Go & Set starts moving right away.** It used to wait almost a second before moving, and another second and a half before setting, while it read the controller's offsets. It now goes on as soon as the controller's reply is in, so the move starts about 0.1 s after the hold. Set, Pair and the other buttons that read the offsets are quicker too.

## 0.5.26: Go & Set in one hold

### ✨ New

- **Set XY0 where the spindle is.** With no hole picked in the XY0 Picker (or no stock placed in Stock mode), Set G54 XY0 now zeroes at the spindle's position instead of staying greyed out, and a paired offset (Stock Bottom Offset) gets the same X0 Y0. A picked hole still wins; tap it again to unpick it. A picked hole the map loses, or a stock that's started but not placed, keeps Set off instead, and the status line gives the X0 Y0 Set replaced.
- **Go & Set in one hold.** Tick **Go to also sets XY0** under the XY0 Picker's buttons and Go to moves over the picked point, then sets X0 Y0 there (and the paired offset), with no second button. It checks for a G92 offset first and sets nothing if the move is held, stopped or jogged away. Off until you tick it; it's remembered. While it's ticked, the Go beside the hole-name box is a hold Go & Set too: type H3 and hold it, or hold Enter. A tap of Enter still only picks the hole; holding Enter with the box empty goes to the picked one.
- **Type a hole right away.** Opening the XY0 Picker puts the cursor in the hole-name field beside Go, so you can type H3 and press Enter without clicking it first (with a mouse; not on touch screens, where it would pop up the keyboard). Click the map to take it out of the field, so keyboard jogging works again.

## 0.5.25: Z0 on stock top runs again

### 🐛 Fixed
- **SBT: Z0 on stock top stopped at its first line** with error:93 whenever Stock Top Learns New Stock was on (the default since 0.5.7): one of its comment lines wasn't closed, so grblHAL refused it and nothing ran. Press **Create macros** once after updating to fix the macros.

## 0.5.24: No more moving over from Zero Swapper

### 🔧 Better
- **No more moving over from Zero Swapper:** the one-time move from the old plugin ID (`com.tmuka.zeroswapper`: copying its settings, moving its keyboard shortcuts and uninstalling it) is gone, since ncSender's plugin review asks plugins not to touch other plugins or ncSender's shortcuts. Still on Zero Swapper? Copy your settings by hand, or set Spoilboard Toolbox up again, and uninstall Zero Swapper from the Plugins tab.

## 0.5.23: Thin stock in Stock Holes

### 🐛 Fixed
- **Stock Holes on a thinner stock:** with Z0 on a new, thinner stock's top (an aluminum sheet, say) and Thick still the last stock's, Stock Holes said Z0 wasn't on the stock's top. It now says Thick may be out of date and offers **Use Z0 for Thick** (Z0's height above the spoilboard). Dog holes' Into the stock on top says the same.

## 0.5.22: Stock from X0 Y0, and labels on any row

### 🔧 Better
- **Label any one row or column:** Cut Board › Labels has **One row or column**: type a row's letter (C) for its column numbers, or a column's number (5) for its row letters, its first hole named in full, for when the first row or column is hidden under a fixture or you want names where you work.
- **Far Corner Is Here shows what it will give:** while you jog in Stock mode, the map draws the stock from its placed corner to the spindle, dashed, with its size (red on the pins' side), and the button shows the size.
- **Stock from an X0 Y0 you already set:** with nothing placed (no pins, no corner) but X0 Y0 set on one of the stock's corners, say on a hole in Hole mode, Far Corner Is Here measures from X0 Y0 and takes it as the stock's corner, and Use Program Size puts the stock round X0 Y0 as it is, so Set has nothing to move. The stock card says so while nothing is placed.
- **Stock Holes shows where the holes go:** a top view, to scale, of the stock over the spoilboard's holes, with the bolt holes (and counterbores), pin holes and slot it will cut, the flip line, X0 Y0 and the loaded program's cuts, holes in their way ringed.
- **Follow Z0 is a switch:** the button beside Thick is now a sliding on / off switch, so it reads at a glance whether Thick follows Z0.
- **Type a hole's name:** a box beside Pick Nearest Hole takes a hole's name (`H3`; another grid's as `2:H3`) and Enter: Hole mode picks it, Against Pins puts a pin in it (or takes it out), Corner on X0 Y0 puts the stock's corner on it. With the map clicked, just start typing.
- **One tap to use X0 Y0 as the stock's corner:** with nothing placed and X0 Y0 set, Stock mode shows a **Corner on G54 X0 Y0** button beside Far Corner Is Here, and the map draws where the stock would go, dashed, before you press it (the corner follows the spindle when it's been jogged toward the stock's far side). It isn't taken on its own: X0 Y0 is often a hole, the stock's center or the program's own origin, and Stock Holes cuts where the stock is placed.
- **Use Program Size keeps the program's X0 Y0:** when its X0 Y0 isn't the middle, Set puts X0 Y0 on the program's own point on the stock (shown as "Program X0 Y0"), not on whichever dot was picked before.

## 0.5.21: A Stock button for Hole Depth

### ✨ New
- **Stock button by Hole Depth:** in Cut Board's Dog holes with Into the stock on top ticked, a Stock button beside Hole Depth puts in the stock's thickness (the XY0 Picker's Thick, as measured with Probe Stock Top), so the holes go right through the stock and no further, as QuickCut's Stock button by Total Depth.

## 0.5.20: Angled stock turns that land on the stock

### ✨ Changed

- The dialog fills the screen again in landscape (the left-column layout from 0.5.17 is gone).
- XY0 Picker: in two-column layouts the Z0 fold opens until you open or close it yourself, and the target card, Z0 fold and dock end level. Stock Width, Length and Thick stack one under another.
- Every length and feed box has - and + buttons for a touch screen, as ncSender's probe dialog (ncsender-unit-input 0.1.6). A press steps to the next whole step: 0.5 mm or 1/32 in, 0.1 mm or 0.005 in for depths and pitches, 50 mm/min or 5 in/min for feeds.

### 🔧 Better
- **Both sides' turns:** a stock at an angle shows how to turn a part to lie along its long side and along its short side, and where the part's origin goes for it to land on the stock ("Long side on X: turn 67.15° CCW, X0 Y0 at the part's back left"), whichever size was typed as Width X. A side lies along X two ways, 180° apart, and only one puts the part on the stock from the X0 Y0 dot you picked. Both are saved for other plugins (`stockTurnLongDeg` / `stockTurnLongAt`, `stockTurnShortDeg` / `stockTurnShortAt`, beside `stockTurnDeg`, the Width X side's).
- **Safer - and + buttons:** measured values (probe block thickness, spoilboard thickness, hole and pin sizes, spacing, insets, bit sizes) have none, so a stray tap can't change them; - on a blank field leaves it blank; feeds never step to 0, and the probe feed steps by 10 mm/min or 1 in/min up to 500 mm/min or 20 in/min.
- **Stock that can't stay on the bed is drawn in red:** where the pins would put it, outlined red and dashed, running past the bed's edge as far as the map reaches, beside the note saying how far it must turn to fit.

### 🐛 Fixed
- **G58 and on in the XY0 Picker:** the More menu shows just the offset's name (it was cut off as "G58 (a"), the paired-offset line only shows while Set changes the lead offset (it showed for G58 too, though Set there doesn't move the pair), and Go to and Set share the row evenly, so Go to Stock Center isn't squeezed to three lines. The line still shows, whatever Set changes, when a loaded program uses both offsets and they aren't paired.
- **XY0 Picker side column:** on a shorter screen a long stock note no longer cuts off the buttons under it (the column grows and the page scrolls). The Z0 fold opening itself in a two-column layout no longer counts as your choice, so it keeps following the layout. Its summary reads "not changed by Set" in place of "stays where it is".

## 0.5.19: A new icon

### ✨ Changed

- New icon: a spoilboard half surfaced, with its T-nut holes and the surfacing bit.

## 0.5.18: Long stock at an angle stays on the bed

### 🐛 Fixed
- **Long stock at an angle stays on the bed:** three pins that also read as an L along the grid (D4, D6 and G7, say) were always taken as that L, even when the stock's size made it run off the machine's travel with a pin touching nothing. Now, when the L doesn't fit the size or the travel and the same three pins hold the stock at an angle inside the travel with all three touching, that's what's placed. At an angle, Width X and Length Y are just the stock's two sizes: it lies whichever way round fits the pins (a 40 × 4 in board along a steep line, its 40 in edge nearer Y), and the angle shown is the Width X edge's.
- **Stock that can't stay on the bed says so:** when no way the three pins hold the stock keeps it inside the travel (a 40 in board against pins along X on a 32 in wide machine), Stock mode says so and how far it must turn from X to fit, instead of drawing it off the bed.

## 0.5.17: A calmer XY0 Picker and stock at any angle

### ✨ New
- **A calmer XY0 Picker:** the side column has a fixed shape, so **Set** is always in the same place, at the bottom, in Hole and Stock mode alike (in Stock mode it used to be below the screen's edge).
  - **Above and below the map:** Hole / Stock and the zoom buttons above it; Pick Nearest Hole, favorites and Exclude Picks below it.
  - **The card beside it:** what's picked, bigger dots (each a full finger's width), and in Stock mode the pins, the size in one row (W, L and **Thick**, renamed from T, which is the tool number in G-code), the stock's dots drawn at its proportions, and a chip saying whether the loaded program fits (tap it for the details and the Clamp margin). The small zoomed view is gone: the dots and the numbers say the same.
  - **A Z0 fold:** one line saying where Set Z0 puts Z0; open it for Stock top or Spoilboard, a side view (the spoilboard, the stock, both offsets' Z0 when paired, the tool's tip) and Set Z0 and Probe Stock Top.
  - **Work offset chips** in place of the menu: G54 to G57 and More, each saying **active**, **setting** or **paired** in words. The offsets the Z0 macros store values in can't be picked. Set turns amber and says so when it changes an offset that isn't the active one, and says under its name how far it moves X0 Y0. Go to says it lifts to Safe Z first.
- **Stock at an angle, against any three pins:** Against Pins now takes three pins, two along one edge and one along the other, in any holes. Pins in one row and one column hold the stock square as before; any other three hold it at an angle, so longer stock fits across the bed while the grid still locates it the same way every time. The card shows the angle (e.g. "Turned 18.43° CCW from X") to turn the part by in your CAM, about X0 Y0 with X and Y square to the machine. The map draws the stock turned, its dots turn with it, and the program check, Use Program Size and Far Corner Is Here work along its edges. Stock Holes and Into the stock on top still need square stock.
  - **Stock dots stay easy to tap:** the stock's dots follow its proportions only so far: a long, narrow stock (30 × 4 in, say) is drawn less narrow, so no dot is closer than a finger's width to the center one, also when turned.
  - **For other plugins:** the angle is saved with Spoilboard Toolbox's settings (`stockTurnDeg`, 0 when the stock is square), as the stock thickness is, so a plugin such as QuickCut can turn its shapes to match.
  - **No more "which way is it?":** two pins on a diagonal used to need a choice of two ways; three pins always settle it.
- **Stock top and bottom offsets (paired):** **Stock Bottom Offset** (Z0 macros tab, Settings) pairs a second work offset with the Z0 macros' one: G55, say, keeps G54's X0 Y0 with its Z0 on the stock's bottom (the spoilboard). Carve from the stock top in G54 and cut profiles to the bottom in G55, from two CAM setups; on another thickness, only G54's Z0 needs setting. Set XY0 in the XY0 Picker sets both, recording the spoilboard height moves G55's Z0 with it, **Pair G55** (XY0 Picker) and the new **SBT: Pair G55 to G54** macro copy X0 Y0 after zeroing some other way, and the XY0 Picker warns when a loaded program uses both and they don't match.

### 🐛 Fixed
- **Z0 macros Help pages show the right notes again:** since 0.5.15, Safety stops, Put them on keys, What you need and the pages after them showed the note before their own. Record Spoilboard Height has its own page now.
- **Cut Board programs use the controller's work offset:** Generate now asks the controller (`$G`) which work offset is active, instead of trusting ncSender's WS menu, which can lag. A fit test made with the machine in G55 had come out in G54.

### 🔧 Better
- **ncSender's jog panel stays in reach:** on screens 1600 px wide and up (landscape), Spoilboard Toolbox sits on the left over the visualizer, so ncSender's jog buttons, Home and position stay visible and usable beside it. Smaller screens keep the nearly full-screen dialog.
- **Pick Nearest Hole in Stock mode too:** jog over a pin's hole and press it to add that pin (Against Pins; it never takes one out), or, with Corner on X0 Y0, to put the stock's corner on the nearest hole, as a favorite does.
- **Diagrams on every Cut Board page:** T-tracks, Grid lines, Fit test, Laser test, Chamfers, Labels (each label mode, and what the Inch / mm marks' offsets move) and Export each open with a picture of what they make, drawn from the fields as you type.
- **Size to Program before the stock is placed:** with too few pins (or Corner on X0 Y0 not taken yet), Stock mode now draws a dashed stock of the typed size round the loaded program's cuts at the work offset's X0 Y0 as it is now, and says the stock isn't placed, instead of asking for a size that's already there.
- **Stock Holes checks the program where it will run:** Clear of the loaded program now places the part's program with X0 Y0 where the XY0 Picker's Set will put it on the stock (as the fit line under the stock does), not where X0 Y0 is now, so a bolt hole it picks can't end up in the toolpath after you Set.
- **Click a diagram to enlarge it:** any of the pictures opens over the dialog, as QuickCut's previews do; click it or press Esc to go back.
- **Into the stock on top, pictured:** ticking it shows the stock over the spoilboard's holes from above (only the holes wholly on it are cut) and from the side (each hole straight over the spoilboard's, Z0 on the stock's top, never deeper than its thickness).

## 0.5.16: Go to nearest hole follows Safe Z

### 🔧 Better
- **Go to nearest hole lifts with `$SAFEZ`:** on ncSender 2.0.228 or ncSender Pro 2.0.326 and later (with **Use controller macros** off), the **SBT: Go to nearest hole** macro lifts with `$SAFEZ` like the Midpoint macros, so it follows Safe Z as it's set when it runs. Press **Create macros** once to update it.

## 0.5.15: Record Spoilboard Height

### ✨ New
- **Record Spoilboard Height** (top of the Z0 macros tab): re-record the spoilboard's height after surfacing it without running a macro. Put the probe block on the spoilboard, jog the bit above it and hold the button: it probes down, stores the height, backs off and says how much it changed. A height more than 2 mm from the one recorded (the block left off, say) isn't stored until you press **Store It Anyway**. The note that appears after a surfacing job has a **Record Height** button that takes you there.

## 0.5.14: Ruler marks and a Cut Board list

### 🔧 Better
- **Lifts use ncSender's `$SAFEZ`:** on ncSender 2.0.228 or ncSender Pro 2.0.326 and later, the programs and the Midpoint macros lift with `$SAFEZ`, so they follow Safe Z as it's set when they run, without generating them again. Older versions (and **Use controller macros**) keep the `G53` move to the Safe Z read when they were made.
- **Cut Board's sections in the sidebar:** Cut Board opens like QuickCut's Shapes to list Dog holes, T-tracks, Grid lines, Fit test, Laser test, Chamfers, Labels and Export, so they're easier to find, in place of the chips that were above the cards. The list starts open; fold it with Cut Board's arrow and it stays folded next time.
- **Grid lines at their own spacing, or along the holes' sides:** **Lines** picks **On the dog holes** (through their centers, or along a side with 9 dots like the XY0 Picker's, where stock against pins would sit) or **Own spacing** (lines every Spacing, in inches or mm, through the work offset's X0 Y0).
- **Inch / mm marks** (Labels): the distance from X0 Y0 every Spacing, along its row and up its column like a ruler, with their own Offset X / Y for the X marks and for the Y marks to keep clear of the dog holes, T-tracks and grid lines. Marks that would touch a dog hole are left out and counted as "on a dog hole"; when marks are on dog holes or T-tracks, the summary offers offsets that fit more of them (**Use These Offsets**).
- **Each Cut Board page explains itself:** the paragraph at the top is about the section picked, not the whole tab.
- **Toggles like ncSender's Probe dialog:** Hole / Stock and Against Pins / Corner on X0 Y0 have the sunken track with a sliding accent block of the Probe dialog's "Set zero for".
- **Probe Stock Top in Hole mode too:** the XY0 Picker shows it under Set in Hole mode as well as Stock mode.

### 🐛 Fixed
- **ncSender Pro's keepout zones were missed:** newer ncSender Pro keeps its keepout zones as a list, which Spoilboard Toolbox didn't read, so a zone such as a tool rack wasn't on the map, and dog holes, T-tracks, grid lines and labels could be cut into it. Every zone that's on is now read, as QuickCut's Wasteboard Surfacing does: the map shows it, the cuts stop short of it, moves lift to Safe Z to pass over it, and the DXF export has it on the ZONES layer.
- **A laser passes over keepout zones at Safe Z:** grid lines, labels and the laser test used to move a laser at its focus height everywhere, over a tool rack too. It now lifts to Safe Z on the way to its first line and to pass over a keepout zone or Exclude Picks area, then comes back down to the height it started at. Run these programs from their first line: started partway, the first return to that height stops the program instead of guessing it. At the end the laser lifts to Safe Z, as the other programs do.
- **Labels:** the last column's label, when it doesn't fit inside the travel and goes on the hole's other side, is left out if it would land on the label already there (it used to be drawn on top of it). The summary counts it as left out.

## 0.5.13: Export for CAD

### ✨ New
- **Export for CAD** (Cut Board › Export): the spoilboard as a **STEP** solid (exact round holes and flat faces, holes and slots cut to their depths; in mm, which Fusion converts), a **DXF** (the outline, every hole as a true circle with a layer per grid, the T-track slots and the zones) or an **STL** mesh, from machine X0 Y0 or the travel's front left corner. DXF and STL are in ncSender's units, so Fusion's import dialog already matches. For modeling fixtures on the board in Fusion or another CAD program.

### 🔧 Better
- **Opens without redrawing:** the dialog shows once the map is drawn, instead of an empty map that then jumps into place, and it reads ncSender's settings, the firmware and the machine's state at the same time, so it's ready sooner.

## 0.5.12: Labels on one row

### 🔧 Better
- **Engrave the labels** fits its fields on one row: Labels, Text Height, Depth (or Laser Power) and Feed.

### 🐛 Fixed
- On narrower screens (a portrait monitor, say), the **With** and **Pen** menus of Labels and Grid lines cut off their choices.
- Unit fields read **0,125** as a decimal (0.125), as QuickCut does; only a comma that could be a thousands separator, as in 1,000, is still refused, and its note now suggests **1.125** where the comma can't be shortened.

## 0.5.11: Pen and drag knife

### ✨ New
- **Labels and Grid lines with a pen or drag knife:** a third choice in **With**, beside V-bit and Laser. A **Pen** menu lists the tool table's Pen and Drag Knife tools (ncSender 2.0.228 or later), then **The loaded tool**. The program never starts the spindle (no `M3`, `S`, wait or `M5`), and stays no deeper than the tool's **Max plunge** (its flute length in the tool table) below Z0; with no Max plunge, Depth is used as typed. With a tool changer it first changes to the pen (`M6`). Plunge shows; Spindle RPM and Delay hide.

### 🔧 Better
- **With comes first:** in Labels and Grid lines, **With** (V-bit, laser or pen) moved from the section's card to the top of the card above it, which shows that tool's settings (**Bit and depth** for a V-bit, **Tool** for a pen or laser).

## 0.5.10: Favorites place the stock

### 🔧 Better
- **Favorites in Stock mode:** tapping a favorite hole (★) moves the stock there instead of switching to Hole mode. The stock's corner goes on the hole's point (the hole's back right takes the stock's front left; from the hole's center, the corner already picked), the map redraws, and **Set XY0** aims at the stock. The line beside Set names the hole.

## 0.5.9: Set in view

### 🔧 Better
- **XY0 Picker on wide screens** (1400 px or wider): the side splits in two, Hole/Stock and the stock's fields on the left, the picked point, Go to and **Set XY0** / **Set Z0** on the right, so Set is in view without scrolling.
- **Against Pins:** with three or more pins down, tapping a hole that doesn't fit their L starts a new set of pins there (stock moved somewhere else), instead of leaving the stock unplaced until pins are tapped out.
- **Field problems by the field:** a red outline now says why in a bubble next to the field, shown after a second's pause in typing or when you leave it. This includes `1,000`, which is refused because it could be 1000 or 1.000.
- **Cut Board** flags a Feed, Plunge or Spindle RPM past your machine's limits (`$110`/`$111`, `$112`, `$30`/`$31`), by the field and in the list beside Generate.
- Picking a tool in the Bit Diameter menu fills in its starting feeds, even over ones typed by hand; typing a diameter still keeps yours.
- **Spindle Delay** hides when the controller already waits after M3 (`$394`), so the program doesn't wait twice.

### 🐛 Fixed
- **Set Z0 on the stock top** (Stock mode, Z0: stock top) failed with `error:11`: the line storing the stock thickness was too long for grblHAL. The Z0 was set, but the thickness slot wasn't updated.

## 0.5.8: Feeds style and Tip Through

### ✨ New
- **Starting feeds style:** beside the material, **Conservative**, **Average** or **Aggressive**, as in QuickCut. Conservative, for a light machine, a long bit or a first try: Feed, Plunge, Depth per Pass and Stepover ×0.75 (on plastics and aluminum the feed stays, since a thinner chip melts or rubs). Aggressive, for a rigid machine: Feed and Plunge ×1.25 (up to the material's chip limit and the machine's max), Depth per Pass and Stepover ×1.2. RPM stays.
- **Drill Depth** (Bit and depth card): **To the Tip**, or **Tip Through**, as QuickCut's Drill Tip Through and Fusion 360's *Drill tip through bottom*: a hole drilled at the bit's size is full size all the way down, and the point goes deeper by its tip. **Tip Angle** is filled in when you pick a drill from the tool table (118° when it doesn't say). Hole Depth plus the tip can't pass the Spoilboard Thickness, and on Stock Holes it stays inside the stock or the spoilboard holes.
- **The picked tool's name** after the Bit and depth card's title, or **No tool change**; with a tool changer, tapping it opens the tool menu.

### 🔧 Better
- **No Fill In button:** picking a material, a style or the flutes puts the starting numbers in. A new Bit Diameter updates them too, unless you've typed your own (the note says when it kept them).
- **Plunge** starts within your machine's Z max rate (`$112`).
- **Tool menu:** **No tool change** is at the top, it opens on the picked tool, and **Esc** closes the menu instead of Spoilboard Toolbox.
- **Flutes** is greyed out only when the tool table gives the picked tool's flute count; guessed from its name, you can change it.
- The Bit Diameter label menu has a bigger tap area on a touchscreen, and no focus box over the field below.
- **Number fields:** `1,000` is refused rather than read as 1 (it may be a thousands separator).

### 🐛 Fixed
- **Check the controller** said "G59.1 has X/Y values, pick another slot" after storing a stock thickness: since 0.5.7 the thickness slot's Y holds the Z0 it was stored with. It now shows it as Spoilboard Toolbox's own.
- The starting feeds note repeated "Filled in:" and could show numbers from an earlier pick.

## 0.5.7: Probe Stock Top

### ✨ New
- **Probe Stock Top** (Z0 macros tab, and under Set Z0 in the XY0 Picker's Stock mode): Spoilboard Toolbox shrinks to a card in a corner, labeled Spoilboard Toolbox, and opens ncSender's Probe dialog. Probe Z on the stock's top and the card shows that Z0's height above the spoilboard; **Store** saves it as the stock thickness, with the vise warning. If the work offset picked isn't the active one, the card offers to switch to it first.
- **Z0 on stock top learns a new stock:** run it right after probing a new stock some other way (ncSender's Probe dialog), with the same tool. When Z0 was set since the thickness was last stored and is more than 1 mm above the spoilboard, it keeps that Z0 and stores its height as the thickness, so every tool after gets it. It never replaces a thickness you've measured or stored since. Not after zeroing on a vise jaw, a fixture or a step: Help and the README say when it's safe, and **Stock Top Learns New Stock** (Z0 macros Settings) turns it off. Press **Create macros** to update the macro.
- **Follow Z0** (XY0 Picker › Stock, beside T): if you probe Z0 on the stock's top first, T follows that Z0's height above the spoilboard, for the work offset picked in the menu, and says so under T. Programs that cut through the stock wait until you press **Store for Macros** to confirm it's this stock's thickness. Nothing is written to the controller, and it's off each time you open Spoilboard Toolbox.
- **Store for Macros** beside the stock's T: when T differs from the thickness the Z0 macros use, one press stores it for **Z0 on stock top** (typing never does). The Z0 macros tab's Stock Thickness box now shows the stored thickness until you type in it.
- **Set Z0 on the stock top** (XY0 Picker, stock lying on the spoilboard) also stores T as the Z0 macros' thickness, so Z0 on stock top gives the same Z0 for the next tool.
- **Make G55 Active** (say), under the XY0 Picker's work offset menu: when the offset picked there isn't the active one, one press makes it active in ncSender, only while idle with no job running. Picking in the menu alone never switches it.
- **Set G54 XY0** (was Set XY) and **Set G54 Z0** read "already set" when the work offset already has that zero.
- **Position in the sidebar:** ncSender's work and machine X, Y and Z, live above Help, so you can jog from the keyboard with Spoilboard Toolbox open and follow where the spindle is. On the XY0 Picker, the work column follows the work offset picked in its menu (G54–G59), and says when that isn't the active one.
- **Out-of-date macros:** the Z0 macros tab says when your SBT: macros in ncSender differ from what the settings make (an older version's, without the newer safety stops), so you know to press Create macros.
- **Laser offset:** with grblHAL's laser offset set (`$770`/`$771`, e.g. by the Laser Toolbox plugin) and `$772=1`, a laser program (grid lines, laser test, labels) needs the laser selected: grblHAL shows it as a G92 offset equal to the laser's, and the program stops before moving otherwise (with the spindle selected, its `M4` would run the spindle). With `$772=0` it refuses to make one, since the laser would land off by its offset.

### 🐛 Fixed
- **Z0 macros on another work offset:** they set Z0 in the offset they were made for (G54 by default) even while the job used another, and Record and Measure switched you to it. Now each stops with a message while another offset is active, and nothing switches offsets. Press **Create macros** again to update them; **Run checks** confirms your grblHAL reads the active offset (`#5220`).
- **Inch reports (`$13=1`):** the stored spoilboard height and thickness shown on the Z0 macros tab were inches read as mm.
- **Grid lines** showed the V-bit's Depth with a laser picked, and Laser Power with a V-bit.
- **Stock mode** in the XY0 Picker no longer pushes Set and Go to below the screen.
- A Bit Diameter that isn't a number no longer adds a false "holes reach outside the machine's travel".
- The welcome page sent you to a "Spoilboard" tab: it's **Cut Board**.

### 🛡️ Safer
- **Spoilboard Thickness** starts blank on a new install and Dog holes asks for it, instead of assuming 19.05 mm
  (3/4"): a thinner board left at the default could be cut through. A saved thickness is kept.
- **Bit and depth** shows only the fields the picked section uses: no Hole Depth on T-tracks, Chamfers, Grid lines or
  Labels, no bit or feeds on the Laser test, and no Spoilboard Thickness with Into the stock on top.
- **Stock Holes:** when Z0 can't be checked (no spoilboard height recorded yet), the warning sits beside Generate.

### ✨ Better
- **Number fields:** the Up and Down keys step a length or feed field by 1 (with Shift by 10, with Alt by 0.1), and Enter converts what you typed, as in QuickCut; a decimal comma (1,5) reads as a point. Spoilboard Toolbox now uses the shared ncsender-unit-input library for its fields.
- **Getting started** in the welcome page, Help and README: home first, the fit test zeroed on the scrap, then Z0
  back on the board before the dog holes.
- **Where to zero** for each program, in Help and the README, and a README **Troubleshooting** list; Install moved
  near the top.
- Messages say how to fix things: where ncSender's Safe Z Height is, connect and home for the travel, why there are
  no holes to cut, a smaller bit or a bigger hole.
- **Stock Holes:** a button to place the stock in the XY0 Picker.
- Bigger touch targets: the origin dots, Hole / Stock, the map view buttons. The line beside Set is easier to read.
- The stock's Width and Length have labels; every Generate button looks like the main action; the Z0 macros diagram
  is no wider than 760 px.
- US spellings throughout.
- **The fine print** in Help and the README: you run the machine, check each program first, no warranty or
  liability (GPL-3.0), not an official ncSender plugin.

## 0.5.6: Size to Program

### ✨ New
- **Size to Program** on the XY0 Picker's Stock mode: the stock size the loaded program needs (its cuts, the bit,
  the clamp margin), and its center picked for X0 Y0 when the program is centered, as QuickCut and Gears parts are.
  Handy when you've made a part in another plugin and don't know what stock it takes.
- **The tool table, as in QuickCut:** with a tool changer, Bit Diameter's label opens the tool table, the
  tool in the spindle first, with a filter on top; the tool picked gets a tool change (M6). Picking a tool,
  or taking the loaded one, sets **Flutes** from the tool table's flute count (the Fusion 360 importer fills
  it), else from its name or notes (O flute, 0flute, 2 flute, 3FL...), or to 2 when they don't say.

### 🔧 Changed
- Without a tool changer, clicking Bit Diameter takes the loaded tool's diameter but no longer adds a tool
  change (M6) to the programs, as in QuickCut.
- Long tool names in the tool menu wrap instead of overlapping the next row.

## 0.5.5

### 🔧 Changed
- Cut Board's **Into a plate on top** is now **Into the stock on top**: the same option, named for the
  stock (an MDF sheet, say) you lay on the spoilboard. Where Cut Board says to put Z0 on the
  spoilboard, it now adds "or the stock's" for when it's ticked.

## 0.5.4

**Checks against the program you'll run.**

### ✨ New
- **Does it fit the stock?** With a program loaded in ncSender, the XY0 Picker's Stock mode shades its
  cuts on the map, as wide as the bit, where Set would put X0 Y0, and says whether they stay inside
  the stock and clear of a new **Clamp margin**, or how far past which edge they go.
- **Stock Holes keeps the bolts out of the way:** with **Clear of the loaded program** (on by
  default), any hole where the part's bit would pass within 1 mm of a bolt head or pin (rapids too)
  is left out and the nearest clear hole used; unticked, the summary names the holes the bit would hit.

## 0.5.3

**Quicker with big grids.**

### ⚡ Faster
- Measured on a Raspberry Pi with a 15,708-hole grid: opening Spoilboard Toolbox and the XY0 Picker
  tab now take about a third of the time, Stock Holes less than half, and Cut Board about 40% less.
  The grid's direction is worked out once, a program's run time is kept rather than worked out again
  each time a tab opens, and holes that would run together are found by checking each against its
  neighbours rather than every other hole.

## 0.5.2

**Tidier on the Pi's screen.**

### 🎨 Look
- A **slim scrollbar** like ncSender's own, in place of the wide grey one with arrows on a Raspberry
  Pi; the page no longer shifts when a tab starts or stops scrolling.
- **Checkboxes** in ncSender's accent color.

### 🐛 Fixed
- **Setup's grid picture:** the Inset Y label no longer lands on X Spacing's when the holes are drawn
  large.
- **Stock Holes:** a long list of bolt holes names the first and last few (the count and the grid
  follow) instead of every one.

## 0.5.1

**Polycarbonate in the starting feeds.**

### ✨ New
- **Polycarbonate** in the starting feeds: between HDPE and acrylic, since it's tough like HDPE but
  softens with heat.

## 0.5.0

**Zero on stock pushed against pins, worked out from the pins. Clearer tabs, live pictures, starting
feeds by material.**

### ✨ New
- **XY0 Picker: Hole and Stock modes.** **Hole** puts X0 Y0 on a hole's center, a side or a corner of
  the hole, as before. **Stock** places the stock and puts X0 Y0 on its corner, an edge or its center.
  A placed stock stays put while you pick holes in Hole mode (this replaces Lock Position).
- **Stock against pins:** push the stock against pins in dog holes (two along one edge, one along the
  other) and tap those holes. The corner is a pin radius off the pins' row and column, on a turned grid
  too. Two diagonal pins ask which way the stock sits; a pin at the corner is ignored; a pin under the
  stock is refused. Or place it by its **Corner on X0 Y0**, as before.
- **Go to Stock Center:** in Stock mode, a hold button beside Go to Selected moves over the stock's
  center at Safe Z, whichever dot X0 Y0 is on.
- **Map view:** the zoom buttons (−, +, Fit, Follow) sit in a labelled strip under the map, apart
  from the controls that pick or move.
- **Pin Ø** per grid in Setup: the pins' size where the stock touches them (blank: the hole's).
- **Before Set:** a sentence says where X0 Y0 goes, with the numbers, and the next how far Set moves
  the work offset and from where. A move of exactly a hole or pin radius or diameter from somewhere
  unnamed is flagged, the usual wrong-dot mistake. A small zoomed view shows the hole or the pins.
- **Stock Holes, Locating Pins + Bolts** (was Fixture plate): pins and bolts can share the dog-hole grid
  (inserts behind the holes); the second pin hole is a slot pointing at the first (**Slot +**), so the plate
  can't bind when MDF moves. Flip Pins slot their second hole too, and **Zero on the Flip Pin** opens
  the XY0 Picker on the round pin. **Bolt** fills M6, M8 or 1/4-20 sizes.
- **Starting feeds by material** (Bit and depth): MDF / plywood, softwood, hardwood, HDPE, acrylic,
  aluminum or foam, and the flutes; **Fill In** puts ncCAM's starting numbers in RPM, Feed, Plunge,
  Depth per Pass and Stepover, within the machine's limits.
- **Live pictures:** Setup shows what Inset, Spacing, Hole Ø and Pin Ø measure; Cut Board shows a
  hole's depth, what's left under it and the passes.

### 🔧 Changed
- Tabs: **Spoilboard** is now **Cut Board** and **Stock** is **Stock Holes**, each saying what it's for;
  Cut Board's Fixture plate tick is **Into a plate on top**.
- The corner stop is gone (pins in the plate's own grid do that better), and so are Lock Position and
  Corner: auto. Your stock moves to Stock mode at the corner it was drawn at, with a one-time note.
- **Go to** and **Set** name their point (**Go to B4 · back right**, **Set G54 XY · Stock Front Left**),
  and the move buttons have a move icon.
- **Jogged since picking** (Set uses the picked point, not the spindle) shows in red.
- Help reads as paragraphs (bold words no longer break onto lines of their own), its topics
  breadcrumb is a bigger button, and it names the 0.5 tabs and buttons.

## 0.4.6

### ✨ New
- **Lock Position** (XY0 Picker, Stock): keeps the stock where it's drawn while you pick other holes to
  go to. Picks then aim at the hole itself; tap a stock dot to aim at the stock again. The lock is kept
  when you reopen the plugin; untick Stock or press Unlock Position to let it follow picks again.
- **Stock tab diagram:** a side view of the stock on the spoilboard with your numbers: Z0 on the
  stock's top, how deep the holes go (T + Break Through), the counterbore and stop depths, and Z0's
  height as measured against the recorded spoilboard.
- **Depth** (Stock tab): leave it blank to drill through as before, or give a depth for blind holes
  that stop that far below Z0 (less than the stock's thickness). Break Through is greyed out then.
- Stock tab, **Every one inside**: the summary counts the holes, and how many along X and along Y.
- **Drill Pecks** (Bit and depth): holes the bit's size are drilled straight down, pecking a Depth per
  Pass at a time. Pick **Clear chips** (up to 2 mm above the top and back, as before), **Break chips**
  (back off 0.5 mm, as QuickCut's Drill), or **None** (one plunge). The Stock tab's summary says how the
  holes will be cut.
- **Math in length and feed boxes**, as CAD tools allow: `8mm*2`, `12/6`, `4+6`, `1in+4mm`, with
  brackets. It's worked out when you leave the box.

### 🐛 Fixes
- The "Z0 is ... above the spoilboard" warning now says where the height comes from, what to touch off
  to check it, and what to do if Z0 is right but the recorded spoilboard height isn't.
- A false "Safe Z puts this tool's tip less than 5 mm above Z0" problem, which also disabled Generate:
  the tool length offset counted as 0 until Generate had read it, and after a soft reset (G49 in `$G`,
  though grblHAL keeps the offset applied) even then. Set Z0, recording the spoilboard height and the
  controller check list now count an offset kept through a reset too.
- Stepover is only required when a hole will be cleared in rings, so 0 no longer blocks drilling.

## 0.4.5

### ✨ New
- XY0 Picker on wide screens: the controls column is wider (300 px), so the Stock size, Z0 and corner
  fit without crowding, and the map's card ends with the controls instead of leaving a gap.

## 0.4.4

**Nearly full screen, like ncCAM.**

### ✨ New
- The dialog fills the screen, 24 px clear all round, in landscape and portrait. Tabs stop at 1200 px
  wide so the forms don't stretch on big screens.
- XY0 Picker: on a wide screen the controls sit right beside the map; on a portrait screen they go
  under it, so the map fills the width.

### 🐛 Fixes
- On narrow screens the Setup Lock button and the Set button no longer run off the right edge.

## 0.4.3

**Fixture plates that bolt down between the dog holes.**

### ✨ New
- **+ Inserts** (XY0 Picker Setup): adds a grid of threaded inserts on the grid lines, halfway between
  your holes along X or Y, at the insert's hole size. The dog holes stay free for pins. Cut Holes drills
  the inserts; T-track panels and a turned grid are handled; Pick Nearest Hole leaves them out.
- **Fixture plate** (Stock tab): one program for a plate that comes off and goes back square. Two pin
  holes over dog holes as far apart as fit, bolt holes over the insert grid (counterbored if you like),
  and an optional **corner stop** hole in the middle of the grid square nearest a corner. The stop's
  hole stops short of the plate's bottom. Holes that would run together are refused.

## 0.4.2

**Safety stops that trust a kept tool offset, and smaller fixes from the shop floor.**

### 🐛 Fixes
- **Programs and Z0 macros no longer stop with "no tool length offset active" after a reset.**
  grblHAL's soft reset (ncSender sends one after an error or an abort) turns G43.1 off but keeps the
  measured offset applied, so the check now accepts a kept offset. The stop still catches a
  controller restart, which clears the offset. To pick this up, generate programs again and press
  **Create macros** in the Z0 macros tab.
- **Add Current Position says "already listed" beside the button**, with the line it's on,
  instead of in the status line at the top that you may have scrolled away from.
- **XY0 Picker warns after a jog.** Set always uses the picked hole's grid position, never the
  spindle's. If you jog after picking a hole (or after Go to Selected), the picker now says how far
  the spindle is from the picked point, and that ncSender's XY0 is the way to zero where the spindle is.
- **Holes through the stock: a Counterbore of 0 means none**, as blank does, instead of an error.
  Counterbore Depth is greyed out when there's no counterbore, since it isn't used.

### ✨ New
- **Comment out a listed hole** with `#` at the start of its line (`;` and `(` already worked):
  it's skipped everywhere but stays in the list for later. Stars and suppressed marks on listed
  holes now stay with their hole when lines are commented out, added or deleted, instead of
  sliding onto the next one.

## 0.4.1

**Removable fixture plates that match your spoilboard.**

### ✨ New
- **Fixture plate** (Spoilboard tab): confine the dog holes, T-tracks, grid lines, chamfers and labels
  to the XY0 Picker's Stock, to make a removable plate that matches the spoilboard. Nothing goes past
  its edges or deeper than its thickness, and Z0 goes on its top: with the spoilboard height recorded,
  Generate checks Z0 is the plate's thickness above it, the program stops if Z0 moves, and it lifts to
  Safe Z between holes, over the clamps.

### 🐛 Fixes
- The **Bit and depth** card no longer has a blank strip at the bottom.

## 0.4.0

**A new plugin ID, moved over for you.** The plugin's ID is now `com.tmuka.spoilboard-toolbox` (it was
`com.tmuka.zeroswapper`, from the Zero Swapper days). Update as usual from the Plugins tab; the first
time you open the new one it copies your Setup, profiles and settings across, moves its keyboard shortcut,
and uninstalls the old copy, then says what it did. The old settings stay on disk as a backup, and the
SBT: macros and their shortcuts aren't touched. If you see two Spoilboard Toolbox buttons after updating,
open the new one (0.4.0): it does the move and the old button goes away.

### ✨ New
- **Grid lines** (Spoilboard tab): laser or V-bit engrave the grid instead of drilling it, a line along
  every row and column crossing where the holes would be, clear of zones and broken at T-tracks.
- **Laser test** (Spoilboard tab): a labelled cross for every power and feed on scrap, to pick the
  settings for crisp grid lines and labels.
- **Read more help** at the bottom of the welcome screen.

### 📖 Docs
- **What you need** says a plain spoilboard is fine: the plugin cuts the holes.
- **Help is a set of short pages**: each tab's Help opens on an index of topics, grouped (Start here, Set up
  your board, Using the map...), each a tile with an icon and one line. A tile opens its page, with
  Previous and Next; the longest pages are now short paragraphs and lists. **Getting started** and the
  README link are at the top, and Field tips is a page of its own with the names in a narrow column.

### 🐛 Fixes
- **Easier to read, light or dark (WCAG AA contrast):** accent-colored text, links and lines, warnings,
  errors and status notes are darker in light mode and lighter in dark; input and chip borders, the map's
  edge, suppressed and blocked holes and the keepout outline stand out; primary buttons are a deeper green
  under their white text; and every control shows a clear outline when reached with the keyboard.
- In by-eye mode, Measure Holes no longer shows the probe-only **Also record the spoilboard height** box.

## 0.3.37

**Measure your holes without hunting for them, and a welcome that asks where you're starting.**

### 🎯 Easier to use
- **A welcome screen** on a fresh install: pick **No holes yet** (lay out and cut a new board) or
  **Holes already there** (map them), and it takes you to Setup with the next steps. Help's **Getting
  started** opens it again.
- **Measure Holes** has a **Measure with** menu, a pin by eye (to start) or a 3D touch probe, and shows only
  that way's button, so a pin in a hole can't be sent probing into the wall by mistake.
- **Apply to Setup** waits for two measured holes.
- **Measure Holes suggests which holes:** the one nearest A1, the far end of its row and the top of its
  column, clear of keepout zones, Exclude Picks areas and the stock, and holding **Go to** moves over the
  next one at Safe Z.
- **Probe Suggested Holes:** with a 3D probe, one hold measures them all: Safe Z between holes, 6 mm
  down into each (it stops if it touches the spoilboard's top instead of finding the hole), and two
  rounds of wall touches so it centers itself. Tick **Also record the spoilboard height** and it touches
  the top beside the first hole and stores the height for the Z0 macros (refused without the probe's tool
  length offset active, and not stored when it's over 2 mm from the recorded one). **Feedback wanted:**
  not yet tried on a real 3D probe, so stay by the stop button and tell us how it went.
- **Nothing typed is lost on close:** fields save half a second after you stop typing, not only when you
  leave them, so closing the plugin right after typing a number keeps it.

## 0.3.36

**Cut the spoilboard, measure it, zero on it: one plugin, from the first hole to every job after.**

**Zero Swapper is now Spoilboard Toolbox**, since it cuts the holes as well as zeroing on them. It's the
same plugin: updates and settings carry over. Its macros are now named **SBT:** (for Spoilboard
Toolbox) instead of ZS:. Your ZS: macros keep working; press **Create macros** once and they're renamed in
place, keeping their numbers, so keyboard shortcuts on them still work. Generated programs' comments and
file names start SBT too. Its GitHub page is now
[tmuka/ncsender-plugin-spoilboard-toolbox](https://github.com/tmuka/ncsender-plugin-spoilboard-toolbox); the old link still works.

### ✨ New
- **Spoilboard:** a new tab writes the program that cuts the dog holes you set up, every grid and each
  hole at its own size, and opens it in ncSender's visualizer. Holes the bit's size are drilled, up to
  twice its size spiralled down, bigger ones cleared in rings (QuickCut's circle milling). Suppressed,
  hidden and keepout holes are left out; it hops 5 mm between holes and lifts to Safe Z over keepout
  zones and Exclude Picks areas; Hole Depth can't pass the spoilboard's thickness; and it stops before
  moving if the work offset's X0 Y0 changed since you generated it, or if Z0 came from the Z0 macros but
  no tool length offset is active.

- **Dowel fit test, chamfers and labels** (Spoilboard tab): a row of test holes in scrap to find the size
  your dowels fit; a V-bit chamfer round each hole's top edge; and the fixture table's names engraved
  beside the holes with a V-bit or a laser.
- **Tool change from the loaded tool:** click Bit Diameter to take ncSender's loaded tool and the hole
  programs start with `M6` to it; a typed diameter means you load the bit.
- **Cut the T-tracks** (Spoilboard tab): just the T-track slots in a sacrificial top layer, so the tracks
  and threaded inserts live in a lower layer that's never cut, and the top can be surfaced off or
  replaced. Through the top layer, or dados to set new track in.
- **Stock** (a new tab): drill the stock right over spoilboard holes, either bolt
  holes (with an optional counterbore) to bolt it to threaded inserts, or two flip pins so a stock
  flipped for its second side drops back exactly where it was.
- **Measure Holes:** probe a few real holes, or center a pin in them by eye (jogging with the keyboard,
  a gamepad or the pendant), and Setup's spacing and insets are fitted to them, with how far the
  spoilboard is turned.
- **Turned spoilboards:** a grid's **Turn** (degrees, from Measure Holes) turns its holes about the first
  one, for the map, Pick Nearest Hole, Set, the keyboard macros (press **Create macros** again after
  changing it) and the Spoilboard and Stock programs. On an 8 ft bed, 0.1° is about 4 mm at the far end.
- **Presets:** load a shared grid layout (Onefinity QCW first) from the Profiles menu; you grab or
  measure the insets.
- **After surfacing:** when a wasteboard surfacing job finishes, a note says to re-record the
  spoilboard's height.

### 🎯 Easier to use
- **Zoom the map** for big machines: **+** / **−**, the mouse wheel or a pinch, drag to look around,
  **Fit** for the whole travel and **Follow** to keep the spindle in view. Only the holes in view are
  drawn.
- Two-letter row names (AA on) fit beside the map, and column numbers thin out so they never run
  together. Holes right on the edge of the travel show whole, with room before the row letters.
- **The menu** runs XY0 Picker, Spoilboard (dog holes, T-tracks, fit test, chamfers and labels, one at a
  time with chips), Stock, then Z0 macros.
- **The Bit and depth card** fits in two rows of five, Mist and Flood included.
- **Grab any hole:** pick a hole on the map, jog over it, and **Grab B3 Center** sets the insets so that
  hole is under the bit, instead of guessing from the first hole.
- **SBT: Set XY0 at nearest hole (no move)** is the new name of XY0 on nearest hole, so it's not mistaken
  for Go to nearest hole (which moves); Create macros renames it in place.
- **Dowel fit test:** an **Edge Distance** (10 mm to start) keeps the test holes off the scrap's edges.
- **Holes are named like a fixture table**: a row letter and a column number (**B3**), like a
  Fireball fixture table, counted from machine zero's corner: **A1** is the hole nearest machine X0 Y0
  (front left on a machine that homes there). The column numbers run along the top of the map and the row letters
  down its left. (Thanks, Francis.)

## 0.3.35

**Z0 on a vise, a fixture or the stock top, and stock measured with the spindle, not a tape.**

### ✨ New
- **Set Z0 on a fixture or the stock.** Give a listed point a fourth value, the height of its surface
  above the spoilboard (`vise: 400, 250, , 63.5mm`), and pick it: a **Set Z0** hold button puts Z0
  on that surface for any measured tool, from the spoilboard height the Z0 macros recorded. Stock
  gains a thickness and a **Z0: spoilboard / stock top** menu, so Z0 can go on the stock's bottom or
  top too. Guarded like the Z0 macros (homed, tool length offset active, spoilboard recorded, no G92
  Z). On the Z0 macros' work offset a probed Z0 is kept for **Z0 back to saved**, and holding Set
  Z0 again or running a Z0 macro after it doesn't replace it (press **Create macros** once so the Z0
  macros know about it).
- **Stock size without a tape.** Jog the bit over the stock's opposite corner and press **Far
  Corner Here**: width, length and which corner sits on the point come from the spindle.
- **Thick follows Measure stock thickness.** The stock's thickness fills in from what the measure
  macro (or Store) recorded, until you type one, and Set Z0 says whether it used a measured, typed
  or last-time thickness.
- **Heights are checked**: one below the spoilboard or more than the machine's Z travel (a unit typo,
  say) is flagged on its line in the list, and Set Z0 refuses it.

### 🎯 Easier to use
- Listed points (pins, a vise) sit on top of the grids and their names are clickable, so they're
  easy to pick even right next to a dog hole.
- The stock comes back where it was when you reopen the plugin, on its hole or its X0 Y0.
- With Grid + List, the list says how many points fall outside the machine's travel.
- Stock thickness has its own line, so the narrow column never scrolls sideways, and the stock fields
  are wide enough for 4–5 digit sizes.

### 🐛 Fixes
- Set and Set Z0 put the controller back in inches only if it was in inches (asked with `$G`), not
  by ncSender's unit setting.

## 0.3.34

**Every kind of bed: more grids, pins with their own size, and controls that guide you.**

### ✨ New
- **More than one grid.** Large dog holes and a small pin grid? Press **+ Grid** under Setup's
  heading. Each grid has its own name, hole size, spacing, insets, T-tracks and suppressed holes. Pick
  a grid's chip to edit it, use the eye to show or hide its holes on the map (handy where grids
  overlap), and untick **Use for Nearest** to keep a grid out of Pick Nearest Hole and the keyboard
  macros.
- **Grid + List.** Add extra holes to a grid, such as locating pins or a fixture's holes, measured
  from the grid's first hole. Give any hole its own diameter as a third value (`pin: 130, 40, 6mm`).
  The map draws it at that size, and X0 Y0 goes on its own edge.
- **Stock from X0 Y0.** With no hole picked, ticking **Stock** draws it from your current X0 Y0:
  zero on a corner, tick Stock, and hold Set to move zero to its center. The stock stays put when
  X0 Y0 changes (for this session; picking a hole replaces it); **From X0 Y0 now** takes X0 Y0
  again.

### 🎯 Easier to use
- **Edit Holes works like a selection box.** Drag a box around holes to suppress them all, drag
  around suppressed ones to bring them back, or tap one. Suppressed holes show as faint discs.
- **Set is a hold button**, like Go to Selected, so a stray tap can't move your zero. It pulses after
  you pick a hole to show it's the next step.
- **Clearer buttons and labels.** Secondary buttons are tinted so they read as buttons; the dots are
  captioned "Where X0 Y0 goes on the hole"; the stock controls sit in their own panel; **Pick
  Nearest Hole** and **Go to Selected** sit side by side in the narrow column.
- **The spindle looks like ncSender's**: a top-down view of its cutter, with a dot at the bit's
  center.
- **Exclude Picks** (was Block Area) says plainly that it only guides this picker: jogging, jobs and
  the keyboard macros ignore it.
- The picked point's machine position fits on one line.

### 🐛 Fixes
- A work offset whose X0 Y0 is off the machine's travel no longer draws outside the map. It's pinned
  to the nearest edge in red, labelled "off the bed".
- The Z0 tab's macro preview updates as you edit Setup.
- Keyboard macros: an extra hole just outside a keepout zone's corner is skipped cleanly instead of
  stopping the macro, and Create macros says which grid to fix if one can't be read.

## 0.3.33

**Holes your board leaves out, profiles for every board, and zeroing anywhere on your stock.**

### ✨ New
- **Suppress missing holes** so the map, Pick Nearest Hole, Go to, Set and the keyboard macros skip
  them.
- **Profiles**: keep one Setup per spoilboard or fixture plate, with Save and Revert when you
  experiment.
- **Stock**: type its size to zero on its center, any corner or any edge.
- **Exclude areas** of the map for a job, such as a clamp or fixture.
- **Favorite holes**: starred, ringed on the map and one tap to pick.
- **Live position**: the spindle and the hole nearest it follow you as you jog.

## Earlier

- **0.3.32**: safety hardening; every move and offset line is guarded by the same checks as the
  macros' stop lines. Needs ncSender 2.0.163.
- **0.3.31**: plugin icon. **0.3.30**: map rulers. **0.3.28**: hole lists. **0.3.27**: nearest-hole
  keyboard macros and G92 guards. **0.3.23**: T-track panels. **0.3.21**: the XY0 Picker.
- **0.3.4**: first release as Zero Swapper: Z0 on the spoilboard or stock top for any measured tool.
