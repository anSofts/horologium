# Horologium

**Interactive Watchmaking Laboratory**

**English** | [Italiano](README.it.md)

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)

An interactive, browser-based 3D mechanical watch simulator built with Three.js, designed to teach the principles of mechanical horology through detailed geometry, real-time kinematics and interactive visualization.

**[Open the live demo](https://ansofts.it/horologium)**, or clone the repository and run it on your computer.

The same calibres are also a screen saver for macOS, Windows and Linux: **[Horologium Screensaver](https://github.com/anSofts/Horologium-Screensaver)**.

![Landing page with the eight calibres](docs/screenshots/landing.webp)

The site opens on a page with the eight calibres, in English (default) and Italian. Inside a simulation, the title in the header changes calibre:

| Calibre | Type | Address | Available since |
| --- | --- | --- | --- |
| **TMI NH35A** | Automatic with date | `calibres/nh35/` | Version 1.0.0 |
| **ETA Valjoux 7750** | Automatic day-date chronograph | `calibres/7750/` | Version 2.0.0 |
| **ETA 2824-2** | Automatic with centre seconds and date | `calibres/2824-2/` | Version 2.1.0 |
| **ETA/Unitas 6497-1** | Hand-wound with small seconds | `calibres/6497-1/` | Version 2.3.0 |
| **Miyota 9075** | Automatic flyer GMT with date | `calibres/9075/` | Version 2.3.0 |
| **Breguet 569** | Hand-wound tourbillon with fusee and chain | `calibres/569/` | Version 2.3.0 |
| **IWC 79261** | Automatic chronograph with perpetual calendar | `calibres/79261/` | Version 2.5.0 |
| **Omega 8800** | Automatic with Co-Axial escapement and date | `calibres/8800/` | Version 2.6.0 |

The [escapement lab](docs/ESCAPEMENT_LAB.md), at `escapements/`, puts a Swiss lever and the Co-Axial side by side.

Links of version 2.0, such as `?calibre=eta7750`, keep working. `?lang=it` opens any page in Italian.

> Horologium is an independent educational project. It is not affiliated with, endorsed by or sponsored by TMI (Time Module), Seiko, ETA, Unitas, Valjoux, Breguet, the Swatch Group, IWC, Richemont, Miyota, Citizen, Omega or any other manufacturer. Product names belong to their owners and are used only to identify the movements.

## Contents

[Screenshots](#screenshots) · [Goals](#educational-goals) · [Features](#features) · [NH35A](#nh35a-specifications) · [Valjoux 7750](#eta-valjoux-7750) · [ETA 2824-2](#eta-2824-2) · [ETA/Unitas 6497-1](#etaunitas-6497-1) · [Miyota 9075](#miyota-9075) · [Breguet 569](#breguet-569) · [IWC 79261](#iwc-79261) · [Omega 8800](#omega-8800) · [Architecture](#architecture) · [Kinematic engine](#kinematic-engine) · [Getting started](#getting-started) · [Privacy](#privacy) · [Compatibility](#compatibility) · [Sources](#sources) · [Limitations](#limitations) · [Roadmap](#roadmap) · [Contributing](#contributing) · [License](#license)

## Screenshots

| Caseback | Exploded view |
| --- | --- |
| ![Caseback side with the rotor](docs/screenshots/caseback.webp) | ![Exploded view along the movement axis](docs/screenshots/exploded.webp) |
| **Escapement** | **Going train** |
| ![Escape wheel, pallet fork and roller](docs/screenshots/escapement.webp) | ![Barrel, wheels, escapement and balance](docs/screenshots/going-train.webp) |
| **Automatic winding** | **Phone layout** |
| ![Rotor gear, reduction wheels and pawl lever](docs/screenshots/automatic-winding.webp) | <img src="docs/screenshots/mobile.webp" alt="Phone layout with the dial" width="240"> |

## Educational goals

- Show how energy travels from the crown or the rotor to the mainspring, through the train and into the balance.
- Make fast or hidden motion readable with slow motion, single steps, transparency and cross-sections.
- Connect each visible movement to a gear ratio that can be checked.
- State which data are documented and which are reconstructed or estimated.
- 9075: inner heights, travel of the stem, screws and coils of the hairspring are estimated; the direction of the crown in B and C is deduced.
- 569: everything is measured on photographs. Inner heights, the inside of drum and fusee, several pinions, lift angle and amplitude are reconstructed or estimated. Gravity is not simulated.

## Features

The list describes the NH35A; the chronograph is described [below](#eta-valjoux-7750).

- **111 components** with procedural geometry, a searchable tree and a data sheet for each part: function, TMI code when documented, dimensions, sources and confidence level.
- **Twelve modes**: complete, exploded, going train, escapement, automatic, manual winding, calendar, crown and levers, energy flow, X-ray, section and disassembly.
- **System time**: hours, minutes, seconds and date follow the clock of the device.
- **Time control** from 0.01× to 86400×, a day in a second, with the [simulated time always on screen](docs/TIME_WARP.md), pause, reset and a step through single escapement phases.
- **Three crown positions**: winding, quick date and time setting with stop seconds, with a warning during the 21:00–04:00 interval in which quick date setting is forbidden.
- **Rotor** at rest, turned by hand, in a demonstration swing or moved by a qualitative inertial model.
- **Disassembly and reassembly** in 14 stages that follow the TMI figure order.
- **Section plane** on three axes, with position and rotation.
- **Guided tour** of ten lessons.
- **Demonstration dial and hands**, which can be hidden.
- Isolate, hide, make transparent, frame and trace the drive path of any part.

## NH35A specifications

| Characteristic | Value |
| --- | --- |
| Type | Automatic with manual winding, date and stop seconds |
| Diameter | 27.40 mm, or 29.36 mm with the dial spacer |
| Height | 5.32 mm |
| Jewels | 24 |
| Frequency | 21,600 vibrations per hour (3 Hz) |
| Power reserve | About 41 hours |
| Winding | Bidirectional rotor and crown |

These values come from the TMI documents listed under [Sources](#sources).

## ETA Valjoux 7750

| Characteristic | Value |
| --- | --- |
| Type | Automatic chronograph with manual winding, day, date and stop seconds |
| Diameter | 30.00 mm |
| Height | 7.90 mm |
| Jewels | 25 |
| Frequency | 28,800 vibrations per hour (4 Hz) |
| Power reserve | 54 hours typical, 48 hours minimum |
| Winding | Rotor in one direction, and crown |
| Chronograph | 60 seconds at the centre, 30 minutes at 12, 12 hours at 6; cam control, oscillating pinion |

Values from ETA's technical communication, revision 19 of 24 November 2026.

![Start, stop and reset of the chronograph, levers slowed down](docs/screenshots/eta-7750/chronograph-sequence.webp)

| Dial | Caseback |
| --- | --- |
| ![Dial with running chronograph](docs/screenshots/eta-7750/dial.webp) | ![Caseback with the rotor](docs/screenshots/eta-7750/caseback.webp) |
| **Reset: hammers on the heart cams** | **Oscillating pinion** |
| ![Double hammer resting on two hearts](docs/screenshots/eta-7750/reset.webp) | ![Oscillating pinion between seconds wheel and chronograph wheel](docs/screenshots/eta-7750/pinion-engaged.webp) |
| **Exploded view** | **Hour counter, dial side** |
| ![Exploded 7750](docs/screenshots/eta-7750/exploded.webp) | ![Hour counter, hammer and lock](docs/screenshots/eta-7750/hour-counter.webp) |
| **Fine timing** | |
| ![Index lever on the plus and minus scale, regulator and hairspring](docs/screenshots/eta-7750/regulator.webp) | |

- **152 components**, 20 display modes and 22 lessons with sources and declared approximations.
- **A chronograph driven by its levers.** A push moves a lever, the lever turns the three-level cam, and every other part follows from the angle of the cam: pinion, brake, hammers and hour lock. The buttons on screen and the pushers of the model give the same command.
- **Reset while running does nothing**, for the real reason: the lever passes in front of the cam without touching it.
- **Reset solved on the heart cams.** The rotation comes from the contact between the flat hammer and the outline of the heart, so the direction depends on where the hand was.
- **Three different counters**: the seconds through the oscillating pinion, the minutes by one step per turn, the hours by friction from the barrel.
- **Slow motion of the levers** down to 0.02×, while the watch keeps its own speed.
- **Fine timing with the index lever**, which has no screw: push it along the plus and minus scale, on the model or in the panel, and regulator, hairspring, frequency, hands and chronograph follow. The range belongs to the model.
- **Everything keeps working in the exploded view**, chronograph included.
- **Time of day and chronograph are separate.** Setting the hands or following the clock of the device never touches the chronograph.

ETA publishes no tooth table. The teeth were counted on its drawings, and the train, motion work and counters then close to exact speeds. The documents on [sources, reconstruction and assumptions](docs/calibres/eta-7750/) say what is verified, reconstructed or estimated.

## ETA 2824-2

| Characteristic | Value |
| --- | --- |
| Type | Automatic with manual winding, centre seconds, date and stop seconds |
| Diameter | 25.60 mm, 26.00 mm overall |
| Height | 4.60 mm |
| Jewels | 25 |
| Frequency | 28,800 vibrations per hour (4 Hz) |
| Power reserve | 42 hours typical, 38 hours minimum |
| Winding | Rotor in both directions, and crown |

Values from ETA's technical communication, revision 25, and manufacturing information, revision 10.

| Dial | Caseback |
| --- | --- |
| ![Silver dial with blue hands](docs/screenshots/eta-2824-2/dial.webp) | ![Caseback with rotor, balance and regulator](docs/screenshots/eta-2824-2/caseback.webp) |
| **Two reversing wheels** | **Setting wheel and stop lever** |
| ![Rotor gear, reversing wheels and reduction](docs/screenshots/eta-2824-2/automatic.webp) | ![Keyless works with the crown pulled out](docs/screenshots/eta-2824-2/keyless.webp) |

![ETACHRON regulator with the fine timing panel](docs/screenshots/eta-2824-2/regulator.webp)

- **104 components**, 13 display modes and 17 lessons with sources and declared approximations.
- **Measured on ETA's vector drawings**: axes, outlines and teeth. The counts of the going train agree with independent microscope photographs.
- **Winding in both directions** through two reversing wheels that take turns.
- **Keyless works solved from their contacts**: one setting wheel swings between the date corrector and the minute wheel, and the stop lever reaches the rim of the balance only when the crown is fully out.
- **Working fine timing.** The eccentric screw moves the index, the index changes the active length of the hairspring, and the frequency and the hands follow. The range belongs to the model.
- **Seconds hand on the going train**, eight steps a second.

The [technical notes](docs/calibres/eta-2824-2/) list specifications, reconstruction, kinematics and assumptions, with a [validation report](docs/calibres/eta-2824-2/validation-report.md) of 116 measured checks.

## ETA/Unitas 6497-1

| Characteristic | Value |
| --- | --- |
| Type | Hand-wound, small seconds at 9 o'clock with the crown at 3, no stop seconds |
| Diameter | 36.60 mm, 37.20 mm overall |
| Height | 4.50 mm |
| Jewels | 17 |
| Frequency | 18,000 vibrations per hour (2.5 Hz) |
| Power reserve | 52 hours typical, 46 hours minimum |
| Winding | Crown only |

Values from ETA's technical communication, revision 13, and manufacturing information, revision 04. The variant is the **6497-1**; the 6497-2 beats at 21,600 and is not reproduced.

| Dial | Caseback |
| --- | --- |
| ![Aged mother-of-pearl dial with small seconds at 9 and brown gold hands](docs/screenshots/eta-6497-1/dial.webp) | ![Caseback with balance, ratchet wheel and crown wheel](docs/screenshots/eta-6497-1/caseback.webp) |
| **Escapement** | **Setting the hands** |
| ![Escape wheel of 15 teeth and pallet fork](docs/screenshots/eta-6497-1/escapement.webp) | ![Keyless works with the crown pulled out](docs/screenshots/eta-6497-1/keyless.webp) |

- **74 components**, 13 display modes and 14 lessons with sources and declared approximations.
- **Measured on ETA's vector drawings**: axes, bridges, levers and most teeth. Disassembly follows ETA's order in reverse.
- **Original dial** in aged mother-of-pearl, whose colours change with the angle of view, with hands and Horologium logo in brown gold.
- **The crown stops at full wind**, because the spring is hooked and has no slipping bridle.
- **The movement keeps running while the hands are set**, as ETA states: there is no stop lever.
- **The pointer regulates the rate** by turning the index directly.

The [technical notes](docs/calibres/eta-6497-1/) list specifications, reconstruction and kinematics.

## Miyota 9075

| Characteristic | Value |
| --- | --- |
| Type | Automatic flyer GMT: 24-hour hand for home time, hour hand set by whole hours, date at 3 o'clock |
| Diameter | 25.60 mm, 26.00 mm overall |
| Height | 4.92 mm |
| Jewels | 24 |
| Frequency | 28,800 vibrations per hour (4 Hz) |
| Power reserve | about 42 hours |
| Winding | Rotor in one direction, and crown |

Values from Miyota's specification, drawings and instruction manual.

| Dial | Caseback |
| --- | --- |
| ![Petrol dial with an inner scale of 24 hours and four hands](docs/screenshots/miyota-9075/dial.webp) | ![Caseback with rotor, barrel and reduction wheels](docs/screenshots/miyota-9075/caseback.webp) |
| **Second time zone** | **Setting the hands** |
| ![Hour unit with star, 24-hour hand and date drive](docs/screenshots/miyota-9075/zone.webp) | ![Keyless works with the crown fully out](docs/screenshots/miyota-9075/keyless.webp) |

- **126 components**, 15 display modes and 18 lessons with sources and declared approximations.
- **The hour hand jumps because a star jumps.** Nose, star, finger and date teeth meet on their measured outlines; no hand is corrected by the program.
- **The movement never stops** while the local hour is set. The date follows the hour hand past midnight, forward and back.
- **Every train closes exactly** with the teeth counted on Miyota's charts and on photographs.
- **Original dial** with an inner scale of 24 hours, day and night halves, and the Horologium logo.
- Only the flyer is simulated. The [shared core](docs/CALIBRE_BEHAVIOURS.md) leaves room for a caller, which does not exist yet.

The [technical notes](docs/calibres/miyota-9075/) list specifications, reconstruction and kinematics.
## Breguet 569

| Characteristic | Value |
| --- | --- |
| Type | Hand-wound tourbillon with fusee and chain, seen from the dial side; no stop seconds |
| Diameter | 36 mm (16 lignes) |
| Height | 10.9 mm |
| Jewels | 43 |
| Frequency | 18,000 vibrations per hour (2.5 Hz) |
| Power reserve | 50 hours (55 on the maker's product page) |
| Cage | One turn a minute, 16.7 mm across as measured |

There is no published drawing: the model is a reconstruction from photographs, scaled by the plate. It has no connection with Breguet or the Swatch Group.

| Dial | Tourbillon |
| --- | --- |
| ![Off-centre dial, tourbillon, drum and fusee](docs/screenshots/breguet-569/dial.webp) | ![Cage with balance, lever and escape wheel over the fixed wheel](docs/screenshots/breguet-569/tourbillon.webp) |
| **Fusee and chain** | **Inside the fusee** |
| ![Chain between the grooved cone and the drum](docs/screenshots/breguet-569/fusee.webp) | ![Planet wheel between winding arbor and great wheel](docs/screenshots/breguet-569/differential.webp) |

- **177 components**, 17 display modes and 18 lessons with sources and declared approximations.
- **The minute of the cage is not programmed.** It comes from the fixed wheel of 120, the escape pinion of 16 and the 18,000 vibrations.
- **Every link of the chain keeps its place** on cone and drum. The angle of the cone follows from the gears and from the chain, and the two agree.
- **The watch runs while it is wound**, thanks to the planet wheel inside the cone. A star stops the crown after six turns.
- **Original dial** with the Horologium logo.

The [technical notes](docs/calibres/breguet-569/) list specifications, reconstruction and kinematics. The [tourbillon core](docs/TOURBILLON_MODULE.md) is shared and belongs to no calibre.

## IWC 79261

| Characteristic | Value |
| --- | --- |
| Type | Automatic chronograph with perpetual calendar, year in four figures and moon |
| Base | Valjoux 7750, with the calendar block designed by Kurt Klaus |
| Frequency | 28,800 vibrations per hour (4 Hz) |
| Jewels | 39 |
| Power reserve | 44 hours |
| Diameter and height | 30.0 and 9.2 mm in the model; IWC publishes neither |

The calendar follows the patent of 1987, now expired, whose main drawing is to scale. What it does not show is reconstructed and declared. The model has no connection with IWC.

| Dial | Calendar block |
| --- | --- |
| ![Silver dial with blue calendar hands, red chronograph hands, moon and year](docs/screenshots/iwc-79261/dial.webp) | ![Lever, date wheel, step disc, moon and year rings](docs/screenshots/iwc-79261/calendar.webp) |
| **Memory of the months** | **Year** |
| ![Lever with its feeler on the disc of 48 steps](docs/screenshots/iwc-79261/months.webp) | ![Rings of years and decades with the slide of the centuries](docs/screenshots/iwc-79261/year.webp) |

- **183 components**, 24 display modes and 28 lessons with sources and declared approximations.
- **No calendar in the program.** The length of a month is the depth of a notch; months, years and centuries are teeth that catch each other. It agrees with the real calendar on every day from 1901 to 28 February 2100.
- **It makes the same mistake as the original**: it shows 29 February 2100, a day that does not exist.
- **The crown moves everything together**, one day at a time and only forward.
- **The movement is that of the 7750**, chronograph included, reused and not copied.
- **Original dial** with the Horologium logo, half way between the moon and the centre.

The [technical notes](docs/calibres/iwc-79261/specifications.md) list specifications, [sources with their contradictions](docs/calibres/iwc-79261/sources.md) and [kinematics](docs/calibres/iwc-79261/kinematic-analysis.md). The calendar block is a module that belongs to no calibre.

## Omega 8800

| Characteristic | Value |
| --- | --- |
| Type | Automatic with centre seconds and date at 6 o'clock |
| Escapement | Co-Axial: one direct and one indirect impulse |
| Frequency | 25,200 vibrations per hour (3.5 Hz) |
| Jewels | 35 (secondary source) |
| Power reserve | 55 hours |
| Diameter and height | 26 and 4.6 mm (secondary sources) |

**Omega publishes no drawing and no tooth count of this movement.** Balance, bridges, rotor and some jewels were measured on its photographs; the rest, dial side and every gear included, is a reconstruction that closes on the published data. Each part states how much is known of it. The model has no connection with Omega.

| Dial | Caseback |
| --- | --- |
| ![Black ceramic dial with waves, skeleton hands and date at 6](docs/screenshots/omega-8800/dial.webp) | ![Rotor with its sunk band, bridges with waves and black balance](docs/screenshots/omega-8800/caseback.webp) |
| **Co-Axial escapement** | **Escapement lab** |
| ![Wheel with two crowns, lever with three stones and roller](docs/screenshots/omega-8800/coaxial.webp) | ![Swiss lever and Co-Axial at the same phase](docs/screenshots/omega-8800/lab.webp) |

- **119 components**, 14 display modes, 15 lessons and a disassembly in 19 stages.
- **The escapement is solved from its contacts**: locks, drops and both impulses follow from what touches what. It is a [module of its own](docs/COAXIAL_MODULE.md), which other calibres can use.
- **Regulated by inertia**: four screws in the balance, no index.
- **Original dial** in black ceramic with the Horologium logo.

The [technical notes](docs/calibres/omega-8800/specifications.md) list specifications, [sources and what they prove](docs/calibres/omega-8800/sources.md) and [kinematics](docs/calibres/omega-8800/kinematic-analysis.md).

## Architecture

Each calibre is a module with its own data, engine, parts, modes and lessons, loaded on demand. It also [declares its behaviours](docs/CALIBRE_BEHAVIOURS.md): what each crown position does, whether the balance stops, how the spring ends. The shared code knows calibres only through the contracts in `src/calibres/types.ts`.

The simulation does not depend on rendering, and shared code imports nothing from a single calibre: tests enforce both. One calibre may be built on another: the 79261 on the 7750. A few files in `data/`, `geometry/`, `movement/` and `simulation/` only pass on modules of the NH35A, for programs that import the earlier addresses.

```
src/
  landing/      landing page, without Three.js, and its pictures
  routes.ts     addresses of the pages
  lab/          comparison of two escapements
  calibres/     contracts, catalogue, registry and one folder per calibre
    nh35a/      data, simulation, geometry and movement of the NH35A
    eta7750/    the same for the 7750
    eta2824/    the same for the 2824-2
    eta6497/    the same for the 6497-1
    iwc79261/   built on the 7750, with the block of common/perpetual
    omega8800/  with the escapement of common/coaxial
    common/     engine base and construction helpers
  data/         shared types and logo
  simulation/   models shared by the engines, with no Three.js dependency
  geometry/     shared generators of gears, jewels, springs and plates
  movement/     shared class of a part
  materials/    PBR materials, procedural textures, section shader
  core/         renderer, scene, lights and camera
  interaction/  selection, visibility, exploded view, labels and tour
  state/        application state and the contract with the interface
  ui/           interface in plain TypeScript and DOM
  i18n/ styles/
calibres/       template of the page of a calibre; the build makes one for each
public/         files copied as they are, such as the 404 page
tools/          pictures of the landing page and browser checks
tests/          kinematic, geometric and structural tests; validation/ writes the report
docs/           technical documentation and screenshots
```

**Stack:** TypeScript in strict mode, Three.js on WebGL 2, Vite and Vitest. `polygon-clipping` handles 2D boolean operations. There is no UI framework or backend.

## Kinematic engine

The engines compute motion, **not forces**. This section gives the numbers of the NH35A; those of the [7750](docs/calibres/eta-7750/kinematic-analysis.md), of the [2824-2](docs/calibres/eta-2824-2/kinematic-analysis.md) and of the [6497-1](docs/calibres/eta-6497-1/kinematic-analysis.md) are in their own documents.

- A gear graph derives every ratio and direction of rotation from tooth counts.
- The escapement is an eight-phase analytic state machine. The 15-tooth wheel advances 12° per beat, first on the pallet stone and then on the club of the tooth.
- The train ratio gives 60 × 12 × 15 × 2 = 21,600 vibrations per hour.
- Results do not depend on the frame rate.
- Above 2× speed the balance and pallet fork are drawn on a slower visual clock, because their real motion would be misleading on screen. The hands stay exact.

| | All calibres |
| --- | --- |
| **Kinematic simulation** | Gear ratios, phases, positions, hand setting, date change, winding and reserve accounting |
| **Physical simulation** | Not included: forces, torque, friction, impacts, contact dynamics, wear, temperature and rate errors (on the three ETA calibres the rate follows only the regulator) |

The [mechanical model](docs/MECHANICAL_MODEL.md) document has the full description.

## Getting started

You need Node.js 20.19 or later in the 20.x series, or 22.12 or later.

```bash
git clone https://github.com/anSofts/horologium.git
cd horologium
npm ci
npm run dev
```

Then open http://localhost:5173, or http://localhost:5173/calibres/7750/ for one calibre. After the installation, the application needs no internet connection.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | Type checking |
| `npm test` | Test suite |
| `npm run build` | Type checking and production build in `dist/` |
| `npm run preview` | Local server for the production build |
| `npm run validate` | Quantitative validation, writes the report |
| `npm run validate:pages` | Build, then landing page and addresses in a local Chrome |
| `npm run previews` | Draws the pictures of the landing page from the models, in a local Chrome |

The production build in `dist/` is a static site with relative paths, so any static web server can serve it, at the root of a domain or in a subfolder. Every calibre has a real page, so no rewriting rule is needed. To show the 404 page of the site for unknown addresses, point the server to it, for example `ErrorDocument 404 /horologium/404.html` on Apache.

## Privacy

Horologium runs entirely in your browser, both on the website and in a local copy. It has no accounts, cookies, analytics or tracking, and it neither stores nor sends your data. The system time is read on your device and never leaves it.

## Compatibility

The application needs a browser with WebGL 2. The layout adapts to desktop, tablet and phone, with mouse and touch input.

The maintainer has tested the application on several devices. The recorded checks in [VALIDATION.md](docs/VALIDATION.md) cover Chromium on an Apple M4 Pro; there is no formal matrix of browsers and devices yet. Reports are welcome.

## Sources

- [TMI Technical Guide and Parts Catalogue, NH3 series](https://www.timemodule.com/upload/category/24/technical_guide/NH35_TG.pdf)
- [TMI Specification Sheet, NH35A](https://www.timemodule.com/upload/category/24/spec_sheet/NH35_SS.pdf)
- [TMI Parts List, NH35A](https://www.timemodule.com/upload/category/24/parts_list/NH35_PL.pdf)

For the 7750:

- [ETA Technical Communication CT 7750, revision 19](https://shopb2b.eta.ch/technicaldocuments/index/pdf/id/2081/)
- [US patent 3,890,779](https://patents.google.com/patent/US3890779A/en), Valjoux SA, 1975 (expired)
- [Complete list](docs/calibres/eta-7750/sources.md)

For the 2824-2:

- [ETA Technical Communication CT 2824-2, revision 25](https://portal.eta.ch/fr/technicaldocuments/index/pdf/id/1884/)
- [ETA Manufacturing Information IH 2824-2, revision 10](https://www.awci.com/wp-content/uploads/2024/08/ETA_2824-2_MANUF_2010_FDE.pdf)
- [Complete list](docs/calibres/eta-2824-2/specifications.md#sources)

For the 6497-1:

- [ETA Technical Communication CT 6497-1, revision 13](https://portal.eta.ch/fr/technicaldocuments/index/pdf/id/1631/)
- [ETA Manufacturing Information IH 6497-1, revision 04](https://atelierhorlogerie.com/wp-content/uploads/2013/04/eta6497manufacture.pdf)
- [Complete list](docs/calibres/eta-6497-1/specifications.md#sources)

For the 9075: [complete list](docs/calibres/miyota-9075/specifications.md#sources).
For the 569: [complete list](docs/calibres/breguet-569/specifications.md).
For the 79261: [US patent 4,674,889](https://patents.google.com/patent/US4674889A/en), 1987 (expired), and the [complete list](docs/calibres/iwc-79261/sources.md).
For the 8800: [complete list](docs/calibres/omega-8800/sources.md).

The documents are linked, not redistributed. Detailed technical notes:

- [Mechanical model](docs/MECHANICAL_MODEL.md)
- [What a calibre declares](docs/CALIBRE_BEHAVIOURS.md)
- [Dials, movements and cases](docs/DISPLAYS.md)
- [Engine follow-ups](docs/ENGINE_FOLLOW_UPS.md)
- [Accuracy and confidence levels](docs/ACCURACY.md)
- [Sources](docs/SOURCES.md)
- [Validation](docs/VALIDATION.md)
- 7750: [specifications](docs/calibres/eta-7750/specifications.md), [components](docs/calibres/eta-7750/component-inventory.md), [geometry](docs/calibres/eta-7750/geometry-reconstruction.md), [kinematics](docs/calibres/eta-7750/kinematic-analysis.md), [chronograph](docs/calibres/eta-7750/chronograph-state-machine.md), [assumptions](docs/calibres/eta-7750/assumptions.md), [validation](docs/calibres/eta-7750/validation-plan.md)
- 2824-2: [specifications](docs/calibres/eta-2824-2/specifications.md), [geometry](docs/calibres/eta-2824-2/geometry-reconstruction.md), [kinematics](docs/calibres/eta-2824-2/kinematic-analysis.md), [assumptions and validation](docs/calibres/eta-2824-2/assumptions-and-validation.md)
- 6497-1: [specifications](docs/calibres/eta-6497-1/specifications.md), [geometry](docs/calibres/eta-6497-1/geometry-reconstruction.md), [kinematics](docs/calibres/eta-6497-1/kinematic-analysis.md)
- 9075: [specifications](docs/calibres/miyota-9075/specifications.md), [geometry](docs/calibres/miyota-9075/geometry-reconstruction.md), [kinematics](docs/calibres/miyota-9075/kinematic-analysis.md)
- 569: [specifications](docs/calibres/breguet-569/specifications.md), [geometry](docs/calibres/breguet-569/geometry-reconstruction.md), [kinematics](docs/calibres/breguet-569/kinematic-analysis.md)
- 79261: [specifications](docs/calibres/iwc-79261/specifications.md), [sources](docs/calibres/iwc-79261/sources.md), [kinematics](docs/calibres/iwc-79261/kinematic-analysis.md)
- 8800: [specifications](docs/calibres/omega-8800/specifications.md), [sources](docs/calibres/omega-8800/sources.md), [kinematics](docs/calibres/omega-8800/kinematic-analysis.md), [co-axial module](docs/COAXIAL_MODULE.md)

## Limitations

- The models are not suitable for manufacturing or repair.
- 7750: the outlines of plates, bridges and levers are simplified, and some hidden winding pinions are estimated. The chronograph levers follow the 1975 patent and differ in details from the parts made today.
- 2824-2: a few teeth of the self-winding module could be one off, and the parts hidden in the drawings are assumed.
- 6497-1: several internal heights, the hooked end of the mainspring and the 35 crown turns of a full wind are reconstructed or estimated.
- 79261: thickness of the calendar block, its drive by the movement, teeth of the moon train and shapes hidden in the patent are reconstructed or estimated. What IWC changed in the 7750 is not published.
- 8800: no tooth count, no exploded view and no picture of the dial side exist. All gears, the dial side and most levels are reconstructed; axes seen on photographs are uncertain by about 8 % in scale.
- No official tooth counts were found. They are reconstructed from drawings or estimated from kinematic constraints.
- Most internal heights and thicknesses are estimated.
- The number of dates advanced per crown turn is estimated.
- The power reserve falls at a constant rate, and amplitude is not derived from torque.
- The dial, hands, crown and pushers are demonstration parts and do not belong to the movements.

## Roadmap

The roadmap is indicative, with no dates or commitments.

- Refinement of the 7750: the remaining lever contacts listed in its documentation
- More educational demonstrations
- Comparison of different mechanical architectures
- Gradual improvement of geometric fidelity

## Contributing

Corrections, measurements, translations and code are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## License

Copyright (C) 2026 Anthony Alessio Tralongo. From version 2.3.0 the original code is released under the [GNU Affero General Public License, version 3](LICENSE): you can use, study, change and share it, and whoever distributes a changed version, or lets others use one over a network, must offer its source code under the same license. Code published before this change remains available under the MIT License. Dependencies and referenced material keep their own terms, described in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
