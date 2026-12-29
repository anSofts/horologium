# Time Warp: accelerated time

**English** | [Italiano](it/TIME_WARP.md)

Every calibre can run faster than real time: 2×, 10×, 60×, 600×, 3600× and 86400×. At the last one, a second in front of the screen is a day of the watch. The code is in the shared engine; no calibre has a version of its own.

## Three times

| | What it is | Where |
|---|---|---|
| **Real time** | Seconds that pass in front of the screen, from the monotonic clock of the browser | `main.ts`, `frameTime` |
| **Simulated time** | Real time multiplied by the speed, for as long as the movement runs | `SimulationClock`, `simulated` in the engine |
| **Frames** | How often the state is drawn. They only cut the time into pieces | `App.frame` |

The state at the end does not depend on how the time was cut. Escapement, trains, hands, calendar and reserve are functions of the running time: the engine works them out at the end of the frame and does not go through each vibration. What happens in between and leaves a trace, such as a midnight or a counter being coupled, is found at its own place.

## What stays in real time

- **Crown and rotor.** A hand does not become faster. While the watch runs a day in a second, winding by hand cannot keep up with it. The swing of the free rotor is a qualitative model, worked out in steps that depend on the frame.
- **Levers.** The levers of the chronograph and of the keyless works keep their own pace. During the tenth of a second of a push, at 86400×, the watch runs for more than two hours.
- **The balance on screen.** Above 2× no screen can show every vibration: the balance and the fork follow a visual clock. At high speed wheels and fast hands also turn by more than a revolution between two pictures, so they can seem to stand still or go backwards. Their positions are right.

## Changing speed

Only the multiplier changes: hands, calendar, reserve and chronograph go on from where they are. Accelerated hands no longer follow the clock of the device. Back at 1× they go on from the time they show; only **System time** brings them to the device again.

## Lost frames

An accelerated frame counts for up to 0.25 s of real time, so a slow computer loses nothing down to four frames a second. Beyond that the page was suspended and the rest is not simulated: a tab left hidden for an hour does not come back ten years later. At 1× and below nothing has changed.

## The reserve

With its spring a movement stops at the end of its reserve, at the same moment whatever the speed and the frames. At 86400× a full wind lasts about two seconds. The notice and the state in the title bar say that the reserve is exhausted, and the simulated time stops with the movement.

**Continuous power** is a separate mode for demonstration. The movement runs without using its spring, even one that is down; no real watch does this. It is off at the start, after a reset, after a change of calibre and in every lesson. While it is on, the bar and the power reserve panel say so, also at 1×. The amplitude of the balance remains the one that belongs to the state of the spring. In the Breguet 569 the cone and the chain stand still while the great wheel turns, so in this mode the angles of the fusee do not agree with each other.

## Rules for a calibre

1. Hands and calendar are worked out from the running time in `write()`, never by adding a little at each frame.
2. Discrete parts moved by the same quantity use `EventTrain` (`src/simulation/events.ts`): events are passed one by one, in order, even when one frame holds many of them.
3. `ranFor(seconds, leverTime)` receives the time that the train has really run and, separately, the real time of the levers. One call can hold hours: 1440 s in a frame at 60 frames a second, 21600 s in the longest frame, days after a suspended page.
4. Whether something drives the train is `energy.powered`, not `energy.energy > 0`.
5. The reserve is used only through `energy.consume`.

## Precision

Measured by `tests/time-warp.test.ts` with quarters of a day, on the eight calibres: the hands are off by at most 0.12 microseconds after 10 years and 1 microsecond after 100. These are rounding errors of the numbers, not of a real watch: the rate is that of the model.

In the chronograph of the 7750 the moment at which a counter starts or stops does not depend on the frames above 60×. Up to 60× the levers move in slices of 2 ms, which hold less than one vibration: the elapsed time can change by less than an eighth of a second with the frame rate.

If the reserve ends in the same frame in which a pusher moves the levers, the time run in that frame is shared evenly over it.

A frame costs about the same at 86400× as at 1×: 1.0 to 1.2 times in the engine (`tests/performance`).
