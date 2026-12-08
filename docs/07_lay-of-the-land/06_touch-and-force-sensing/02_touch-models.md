# Touch models

Models that learn from touch-sensor data. Moved here from Vision: they reuse vision-style networks, but the input is touch.

The facts here are as of November 2026.

## Contents

1. [Story chart](#story-chart)
2. [Current (2026)](#current-2026)
3. [Upcoming (watch list)](#upcoming-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (1 item): [Force-torque contact & collision detection](03_architecture-overviews/01_force-torque-contact-collision-detection.md).
- **Upcoming** (3 items): [Visuo-tactile foundation models](03_architecture-overviews/02_visuo-tactile-foundation-models.md), [LingBot-Touch](03_architecture-overviews/03_lingbot-touch.md), [Vision-tactile-language-action (VTLA) models](03_architecture-overviews/04_vtla-models.md).
- **Recent past** (1 item): [Single-sensor tactile models](03_architecture-overviews/05_single-sensor-tactile-models.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current (2026)

What is actually used on arms today for contact. It is mostly force-torque sensing, not tactile AI.

### Force-torque contact & collision detection

*Arm vendors, sensor makers · Ongoing standard · Contact sensing on today's arms*

**What it is.** Uses joint torques or a wrist force-torque sensor to detect contact, collisions and slips. This is what most real arms use for "touch" today.

**How it is different.** Not tactile AI: simple thresholds, filters and small learned classifiers. Cheap and proven, but it only feels total force at the wrist, not where on the finger contact happens.

[Architecture overview of Force-torque contact & collision detection](03_architecture-overviews/01_force-torque-contact-collision-detection.md)

### Compare: Current (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| F/T contact detection | Detect contact, collisions, slips | Joint torques / wrist F/T → events | 1 kHz, tiny compute | Built into cobots / sensor SDKs | Any arm working near people or doing contact | Stop on collision, detect insertion, check grip | In real products |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming (watch list)

Touch models are still early. Most robot arms in use today have no touch sensors.

### Visuo-tactile foundation models

*e.g. Meta Sparsh · 2024 → maturing · Vision + touch*

**What it is.** Models that learn from camera-like touch sensors (such as GelSight or DIGIT) and combine that with normal vision.

**How it is different.** Cameras lose sight of an object once the gripper covers it. Touch models fill that gap with contact shape and slip signals. Sensor hardware is not yet standard, so adoption is early.

[Architecture overview of Visuo-tactile foundation models](03_architecture-overviews/02_visuo-tactile-foundation-models.md)

### LingBot-Touch

*Robbyant (Ant Group) · Nov 2026 · Tactile foundation model*

**What it is.** One touch encoder that works across very different tactile sensors (pressure-pad, magnetic and camera-based) and plugs into existing policies as extra "touch tokens".

**How it is different.** Earlier touch models were tied to one sensor type. LingBot-Touch learns one shared representation from 5,000 hours of touch data and improves diffusion policies and VLAs.

[Architecture overview of LingBot-Touch](03_architecture-overviews/03_lingbot-touch.md)

### Vision-tactile-language-action (VTLA) models

*e.g. N0-VTLA, TaF-VLA, Tabero · 2026 → maturing · VLAs that also feel*

**What it is.** VLAs that take touch signals as an extra input, so they can control force as well as position.

**How it is different.** Normal VLAs are "force-blind". VTLAs aim at gentle handling and contact-rich tasks. N0-VTLA is described as the first pretrained on tactile data at scale.

[Architecture overview of Vision-tactile-language-action (VTLA) models](03_architecture-overviews/04_vtla-models.md)

### Compare: Upcoming (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| Visuo-tactile models | Touch signals where cameras cannot see | Early; depends on sensors | In-hand rotation, slip detection, delicate grasps | Cheaper standard touch sensors; joint vision-touch models | Mostly research |
| LingBot-Touch | One encoder for many touch sensors | Research (paper Nov 2026) | Adding touch to existing policies | Open weights, independent tests | Mostly research |
| VTLA models | Force-aware VLAs | Research | Fragile items, insertion, tool use | Standard sensors, large touch datasets | Mostly research |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Earlier touch models, built for one sensor at a time.

### Single-sensor tactile models

*Various labs · 2018–2023 · Touch models per sensor*

**What it is.** Small networks trained for one sensor and one job, such as slip detection on a GelSight, or contact pose on a DIGIT.

**How it is different.** Worked, but had to be retrained for every new sensor and task. Shared touch encoders are replacing them.

Replaced by **Sparsh-style encoders, LingBot-Touch**.

[Architecture overview of Single-sensor tactile models](03_architecture-overviews/05_single-sensor-tactile-models.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| Single-sensor tactile models | Shared touch encoders | Proved touch helps grasping | One fixed sensor, one task | Slip detection, contact pose | Mostly research |

That ends the models. The notes below give the sources.

## Notes and sources

- [Sparsh: self-supervised touch representations (Meta)](https://ai.meta.com/research/publications/sparsh-self-supervised-touch-representations-for-vision-based-tactile-sensing/)

← [Touch & force sensing for robot arms](01_touch-and-force-sensing-for-robot-arms.md) · [Force-torque contact & collision detection](03_architecture-overviews/01_force-torque-contact-collision-detection.md) →
