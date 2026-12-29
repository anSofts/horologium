# Changelog

**English** | [Italiano](CHANGELOG.it.md)

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [2.6.0] - 2026-12-29

### Added

- Omega 8800, the eighth calibre: automatic movement at 3.5 Hz with the Co-Axial escapement, a free-sprung balance and the date at 6. 119 components, 14 modes, 15 lessons, disassembly in 19 stages. Omega publishes no drawing and no tooth count: axes come from its photographs, the rest is a declared reconstruction.
- Co-axial escapement as a module that belongs to no calibre, solved from its contacts. See [COAXIAL_MODULE](docs/COAXIAL_MODULE.md).
- Escapement lab: Swiss lever and Co-Axial side by side, at equal phase or equal time, step by step, with parts, contacts and way of the energy of every phase. See [ESCAPEMENT_LAB](docs/ESCAPEMENT_LAB.md).
- Fine timing by the inertia of the balance, for movements without an index.

### Changed

- The shared engine takes its escapement through a contract, with phases, way of the energy and contacts. Shapes and motion of the seven earlier calibres are unchanged.

## [2.5.0] - 2026-12-29

### Added

- IWC 79261, the seventh calibre: the chronograph of the 7750 with the perpetual calendar block of Kurt Klaus. Day, date, month, year in four figures and moon, moved by one lever and set together by the crown. 183 components, 24 modes, 28 lessons. The calendar comes from notches and teeth, not from the calendar of the computer, and shows 29 February 2100 as the original does. The change comes at 0:00:01, by choice of the model: IWC only says between 0:00 and 1:00. Its dial is an original design with the Horologium logo. See its [sources and limits](docs/calibres/iwc-79261/sources.md).
- Accelerated time up to a day a second, on every calibre, with new speeds of 600× and 86400×. A bar shows the multiplier and the simulated time, and brings the speed back to normal. See [TIME_WARP](docs/TIME_WARP.md).
- Continuous power, a mode for demonstration in which the movement runs without using its spring. It is off unless asked for, and the interface says when it is on.

### Changed

- The engine of the 7750 is divided into a part shared with the 79261 and its own day and date. Shapes and motion of the six earlier calibres are identical to version 2.4.0.
- Above 60×, the moment at which the chronograph starts or stops no longer depends on the frames.

### Fixed

- In the demonstration the rotor of the calibres that one direction winds (7750, 9075, 79261) swung to and fro. It now turns only the way that winds. Winding was already right; by hand and with the inertial motion the weight still turns freely the other way, as in the real movements.

## [2.4.0] - 2026-12-28

### Added

- New dial and hands for the NH35A: petrol sunburst that follows the light, applied markers with polished borders and recessed luminous material, faceted hands with one polished and one brushed side, metal frame around the date. The minute hand now reaches the minute track. The movement is unchanged.

### Changed

- Dial and hands are now separate from the movement. Each calibre declares the places that it offers, and a design is mounted on them without touching the mechanics. The earlier blue dial of the NH35A is kept as a second design; the interface has no control to choose it yet. See [DISPLAYS](docs/DISPLAYS.md).
- Mechanical parts built in the same way on several calibres are written once. Shapes, motion and pictures of the other five calibres are identical to version 2.3.0.

## [2.3.0] - 2026-12-28

### Added

- ETA/Unitas 6497-1, the fourth calibre: hand-wound, small seconds at 9 o'clock, 18,000 vibrations an hour, no stop seconds. 74 components, 13 modes, 14 lessons and the disassembly in ETA's order.
- Its dial is aged mother-of-pearl, with leaf hands and the Horologium logo in brown gold.
- A mode for the small seconds, and a notice when a hooked spring stops the crown at full wind.
- Miyota 9075, a flyer GMT: 24-hour hand for home time, hour hand and date moved by whole hours while the movement runs, dial with an inner scale of 24 hours. 126 components, 15 modes, 18 lessons.
- A panel for the second time zone, for calibres that have one. The hour of the local time and that of the GMT time are chosen separately, and the system time button keeps them.
- Breguet 569, a hand-wound tourbillon with fusee and chain: cage of one turn a minute, planetary fusee that keeps the watch running while it is wound, 152 links, stop star, reserve indicator. 177 components, 17 modes, 18 lessons. Hairspring with overcoil, collet and foot, bent as one elastic strip. Cage, stud holder and regulating screws follow photographs of the real tourbillon.

### Changed

- The license is now the GNU AGPL, version 3, instead of MIT. Code published before this change remains available under the MIT License.
- Every calibre declares what its crown positions do, whether the balance stops while the hands are set and how its mainspring ends. The three earlier calibres behave as before.
- The landing page shows the calibres in one, two or three columns.

### Fixed

- A movement could fail to build in a browser that rounds sines differently in the last digit. It was found on the 6497-1 and could also concern the 2824-2.
- The bottom bar rounded the frequency to a whole number of hertz.

## [2.2.2] - 2026-12-27

### Fixed

- After a page suspended for more than 12 hours the power reserve, and in rare cases the date, were wrong. The watch now runs for the time that has really passed; if the reserve ends first, it is found stopped.
- The system time button now also puts the day right when the hands already agree, and sets a watch whose spring is down.
- Summer time and a change of time zone move the hands without using the power reserve.

## [2.2.1] - 2026-12-27

### Changed

- The three calibres share one engine base, and the NH35A has its own folder like the others. Geometry and motion are unchanged; the earlier import addresses used by other programs keep working.
- NH35A: a pause also stops the rotor, and time spent with the page suspended is taken from the power reserve, as on the other calibres.

### Fixed

- 2824-2: with the crown in position 1 the "turns freely" notice appeared clockwise, while the date was advancing. It now appears in the other direction.
- A single step refused by the movement, with the crown at position 2 or the spring down, was shown as a pause while the watch could run. The interface now follows the engine and says why the step is refused.
- Choosing a partly visible row in the list of the parts no longer makes the list scroll.

### Added

- Regression test that compares geometry and motion of the three calibres with a stored reference.
- Tests of the transport commands, separate speed tests, and browser checks of transport, history and list of the parts.

## [2.2.0] - 2026-12-27

### Fixed

- 7750: the hairspring wound the wrong way round and stud and pins had changed places. They now follow ETA's drawings of the 7750, and so do the balance bridge, the stud support and the regulator.
- 7750: the adjuster was shown as a slotted screw. It is a small index lever.

### Added

- 7750: working fine timing. The index lever is pushed along its scale, on the model or in the panel; new display mode, view and lesson.

## [2.1.1] - 2026-12-26

### Changed

- The Horologium logo stands in relief on the three dials: satin white on the NH35A, steel on the 7750 and heat-blued on the 2824-2. It takes the place of the printed name. Mechanics and hands are unchanged.

### Added

- Shared 3D logo that can be placed at any size on a dial, in a choice of finishes.

## [2.1.0] - 2026-12-26

Third calibre, the ETA 2824-2, and a landing page with an address for each calibre. The maintainer approved the mechanics of the 2824-2 on 26 December 2026.

### Added

- Third calibre, the ETA 2824-2: 104 components measured on ETA's drawings, its own engine at 28,800 vibrations per hour, centre seconds, semi-instantaneous date with quick correction, stop seconds, winding in both directions and by hand.
- 13 display modes and 17 guided lessons for the 2824-2.
- ETACHRON regulator of the 2824-2 with working fine timing: eccentric screw, index, active length of the hairspring, frequency.
- Landing page with the three calibres, and an address for each one: `calibres/nh35/`, `calibres/7750/`, `calibres/2824-2/`. Links such as `?calibre=eta7750` keep working, and `?lang=it` opens a page in Italian.
- Quantitative validation with a report (`npm run validate`) and browser checks of pages and addresses (`npm run validate:pages`).
- Technical documentation of the 2824-2 in English and Italian.

### Changed

- The site opens on the landing page instead of the NH35A.
- The running, civil-time and crown logic of the 7750 engine, and its construction helpers, are now shared code. The geometry and motion of the NH35A and 7750 are unchanged.

### Fixed

- Setting the hands of the 7750: the panel had the two directions of the crown the wrong way round. The movement was right.

## [2.0.0] - 2026-12-26

Second calibre, the ETA Valjoux 7750, and multi-calibre architecture. The maintainer approved the mechanics of the 7750 on 26 December 2026.

### Added

- Second calibre, the ETA Valjoux 7750 automatic chronograph: 152 components, its own kinematic engine at 28,800 vibrations per hour, day and date, one-way automatic winding.
- Chronograph with start, stop, resume and reset through a three-level cam, oscillating pinion, brake, hammers and heart cams; reset while running is mechanically inhibited.
- 30-minute and 12-hour counters with their own drives, chronograph dial, six hands and working 3D pushers.
- 19 display modes and 21 guided lessons for the 7750, with slow motion of the levers.
- Calibre selector with specifications, and links such as `?calibre=eta7750`.
- Technical documentation of the 7750 in English and Italian, with sources, confidence levels and assumptions.

### Changed

- Every calibre opens fully assembled, seen from the front of the dial, with the rotor in inertial mode and at rest. This replaces the oblique caseback view of the NH35A.
- Lesson cards are shorter, and the camera keeps the subject clear of them.
- Multi-calibre architecture: each calibre implements common contracts and is loaded on demand. The data, geometry and motion of the NH35A are unchanged.
- During the guided tour the system time comes back when a lesson that changed the speed is left, not only at the end.

## [1.0.0] - 2026-12-25

First public release, with the TMI NH35A calibre.

### Added

- Procedural 3D model of the movement with 111 components, data sheets and confidence levels.
- Kinematic engine for the going train, Swiss lever escapement, motion works, calendar, keyless works, and manual and automatic winding.
- Twelve display modes, including exploded view, X-ray, section and staged disassembly.
- Synchronization of hands and date with the clock of the device.
- Speeds from 0.01× to 3600× and single steps through the escapement phases.
- Demonstration dial and pencil hands that can be hidden.
- Guided tour of ten lessons.
- Interface in English (default) and Italian, for desktop, tablet and phone.
- Kinematic, geometric and structural tests.
- Documentation in English and Italian.

[2.6.0]: https://github.com/anSofts/horologium/releases/tag/v2.6.0
[2.5.0]: https://github.com/anSofts/horologium/releases/tag/v2.5.0
[2.4.0]: https://github.com/anSofts/horologium/releases/tag/v2.4.0
[2.3.0]: https://github.com/anSofts/horologium/releases/tag/v2.3.0
[2.2.2]: https://github.com/anSofts/horologium/releases/tag/v2.2.2
[2.2.1]: https://github.com/anSofts/horologium/releases/tag/v2.2.1
[2.2.0]: https://github.com/anSofts/horologium/releases/tag/v2.2.0
[2.1.1]: https://github.com/anSofts/horologium/releases/tag/v2.1.1
[2.1.0]: https://github.com/anSofts/horologium/releases/tag/v2.1.0
[2.0.0]: https://github.com/anSofts/horologium/releases/tag/v2.0.0
[1.0.0]: https://github.com/anSofts/horologium/releases/tag/v1.0.0
