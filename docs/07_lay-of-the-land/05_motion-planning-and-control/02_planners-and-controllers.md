# Planners & controllers

For motion, many of the workhorses are algorithms rather than trained AI models, so both are listed. Learned planners are newer and mostly in research.

The facts here are as of November 2026.

## Contents

1. [Story chart](#story-chart)
2. [Current planners & controllers (2026)](#current-planners--controllers-2026)
3. [Upcoming (watch list)](#upcoming-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (3 items): [cuRoboV2 / cuMotion](03_architecture-overviews/01_curobov2-cumotion.md), [MoveIt 2 classical planners](03_architecture-overviews/02_moveit-2-classical-planners.md), [Impedance & admittance control](03_architecture-overviews/03_impedance-admittance-control.md).
- **Upcoming** (2 items): [Neural motion planners](03_architecture-overviews/04_neural-motion-planners.md), [Diffusion motion planners](03_architecture-overviews/05_diffusion-motion-planners.md).
- **Recent past** (2 items): [cuRobo (v1)](03_architecture-overviews/06_curobo-v1.md), [Motion Policy Networks (MπNets)](03_architecture-overviews/07_mpinets.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current planners & controllers (2026)

What moves real arms today. Classical planners and GPU trajectory optimisers dominate; compliant control handles contact.

### cuRoboV2 / cuMotion

*NVIDIA · Apr 2026 (v2) · GPU motion generation*

**What it is.** Plans smooth, collision-free arm motions on the GPU by running many trajectory optimisations in parallel and keeping the best. cuMotion is the commercial version inside Isaac ROS and MoveIt.

**How it is different.** Classical planners search on a CPU one path at a time. cuRobo plans in tens of milliseconds and gives smoother paths. V2 is a full rewrite that adds dynamics (torque limits), a depth-camera map and whole-body motion.

[Architecture overview of cuRoboV2 / cuMotion](03_architecture-overviews/01_curobov2-cumotion.md)

### MoveIt 2 classical planners

*Open source (OMPL, Pilz, STOMP) · Ongoing standard · Sampling and industrial planners*

**What it is.** The planners that ship with MoveIt 2: OMPL sampling planners (like RRTConnect) for free-space paths, Pilz for straight lines and arcs, and STOMP/CHOMP for smoothing.

**How it is different.** No GPU or training needed and well understood. Slower and less smooth than GPU planners in clutter, but the default in most ROS 2 arm projects.

[Architecture overview of MoveIt 2 classical planners](03_architecture-overviews/02_moveit-2-classical-planners.md)

### Impedance & admittance control

*Classical control (ros2_control, arm vendors) · Ongoing standard · Compliant control for contact*

**What it is.** Makes the arm behave like a spring: it yields when it touches something instead of pushing hard. Needed for insertion, polishing and working near people.

**How it is different.** Planners decide where to go; these controllers decide how stiff to be when contact happens. Not AI, but essential under every contact-rich task.

Also relevant to **Touch & Force Sensing**: It uses force-torque sensing, so it pairs with the Touch & Force area.

[Architecture overview of Impedance & admittance control](03_architecture-overviews/03_impedance-admittance-control.md)

### Compare: Current planners & controllers (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| cuRoboV2 / cuMotion | Fast, smooth collision-free paths | Robot model + obstacles/depth → trajectory | Tens of ms on GPU | cuRobo research licence; cuMotion via Isaac ROS | NVIDIA GPU, cluttered or changing scenes | Fast bin picking, reaching into tight spaces | In real products |
| MoveIt 2 planners | General-purpose path planning | Robot model + scene → path | 100s of ms on CPU | Open source (BSD) | Any ROS 2 arm, no GPU | Standard pick-and-place, straight-line moves | In real products |
| Impedance / admittance | Gentle, compliant contact | Target pose + force feedback → joint commands | 1 kHz on robot controller | Open (ros2_control) or vendor | Any contact task | Peg-in-hole, screwing, sanding, hand-guiding | In real products |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming (watch list)

Learned planners that aim to be faster and handle messy scenes, still mostly research.

### Neural motion planners

*e.g. CMU Neural MP · 2024 → maturing · Learned planners*

**What it is.** Neural networks trained on huge numbers of simulated scenes that output a path directly, often refined with a short optimisation step.

**How it is different.** Aim to be faster than search in messy, real-world scenes seen through depth cameras. Still research.

[Architecture overview of Neural motion planners](03_architecture-overviews/04_neural-motion-planners.md)

### Diffusion motion planners

*Various labs · 2023 → maturing · Generative trajectories*

**What it is.** Use diffusion models to generate many plausible trajectories at once, then pick a safe one.

**How it is different.** Learn good motion "styles" from data, including human-like motion. Slower than optimisers today.

[Architecture overview of Diffusion motion planners](03_architecture-overviews/05_diffusion-motion-planners.md)

### Compare: Upcoming (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| Neural motion planners | Fast planning straight from sensor data | Research | Unstructured homes, cluttered shelves | Safety guarantees, robustness | Mostly research |
| Diffusion motion planners | Diverse, natural trajectories | Research | Human-like motion, multi-solution problems | Speed, collision guarantees | Mostly research |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Earlier GPU and learned planners now replaced.

### cuRobo (v1)

*NVIDIA · 2023 · GPU motion generation*

**What it is.** The first version of NVIDIA's GPU motion library, which showed parallel trajectory optimisation could beat CPU planners by a wide margin.

**How it is different.** V2 rewrote it with dynamics, depth-fused maps and whole-body support.

Replaced by **cuRoboV2 / cuMotion**.

[Architecture overview of cuRobo (v1)](03_architecture-overviews/06_curobo-v1.md)

### Motion Policy Networks (MπNets)

*NVIDIA · 2022 · Learned planner*

**What it is.** A neural policy that produced collision-free arm motion directly from point clouds, trained on millions of simulated plans.

**How it is different.** Showed learned planners could work from raw sensors, but GPU optimisers proved more reliable.

Replaced by **cuRobo, Neural MP**.

[Architecture overview of Motion Policy Networks (MπNets)](03_architecture-overviews/07_mpinets.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| cuRobo v1 | cuRoboV2 / cuMotion | Showed GPU planning works | Existing integrations | Fast planning research | Mostly research |
| MπNets | cuRobo, Neural MP | Early end-to-end learned planner | Research comparisons | Reaching in clutter from point clouds | Mostly research |

That ends the models. The notes below give the sources.

## Notes and sources

- [cuRobo / cuRoboV2 documentation](https://nvlabs.github.io/curobo/latest/) · [Isaac ROS cuMotion](https://nvidia-isaac-ros.github.io/repositories_and_packages/isaac_ros_cumotion/index.html)
- [MoveIt 2](https://moveit.picknik.ai/)

← [Motion planning & control for robot arms](01_motion-planning-and-control-for-robot-arms.md) · [cuRoboV2 / cuMotion](03_architecture-overviews/01_curobov2-cumotion.md) →
