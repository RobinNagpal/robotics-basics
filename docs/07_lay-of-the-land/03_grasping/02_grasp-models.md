# Grasp models

Models that take an object (usually a point cloud from a depth camera) and output where and how to grip it. Seeing the object is the Vision area's job; these models start from what vision produced.

The facts here are as of November 2026.

## Contents

1. [Story chart](#story-chart)
2. [Current grasp models (2026)](#current-grasp-models-2026)
3. [Upcoming (watch list)](#upcoming-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (3 items): [GraspGen-X](03_architecture-overviews/01_graspgen-x.md), [AnyGrasp](03_architecture-overviews/02_anygrasp.md), [DexGraspNet 2.0](03_architecture-overviews/03_dexgraspnet-2-0.md).
- **Upcoming** (2 items): [Grasp-MPC](03_architecture-overviews/04_grasp-mpc.md), [Task-oriented grasping with VLMs](03_architecture-overviews/05_task-oriented-grasping-with-vlms.md).
- **Recent past** (2 items): [Contact-GraspNet](03_architecture-overviews/06_contact-graspnet.md), [M2T2](03_architecture-overviews/07_m2t2.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current grasp models (2026)

What teams use today to choose grips. Most take a point cloud of the scene or a single object and return a ranked list of gripper poses.

### GraspGen-X

*NVIDIA · Jun 2026 (CVPR 2026) · 6-DoF grasp generation, any gripper*

**What it is.** A grasp foundation model. Give it a point cloud of an object and a description of your gripper, and it proposes many 6-DoF grip poses with a score for each. It builds on GraspGen (2025).

**How it is different.** GraspGen needed one model per gripper. GraspGen-X is one model that takes the gripper's shape as an input, so it works zero-shot on grippers it was not trained on. Trained on 350M simulated grasps across 25 procedural grippers.

[Architecture overview of GraspGen-X](03_architecture-overviews/01_graspgen-x.md)

### AnyGrasp

*SJTU / GraspNet team · 2022 (T-RO 2023), still standard · Dense grasp detection, parallel grippers*

**What it is.** Looks at a whole cluttered scene from one depth image and outputs many scored parallel-gripper grasps at once. It can also track grasps on moving objects.

**How it is different.** Unlike generators such as GraspGen-X, it scores grasps densely over the scene in one pass rather than sampling them. Fast and robust in clutter, but only for two-finger grippers.

[Architecture overview of AnyGrasp](03_architecture-overviews/02_anygrasp.md)

### DexGraspNet 2.0

*Peking University et al. · 2024 (CoRL) · Dexterous-hand grasping in clutter*

**What it is.** Generates grasps for multi-finger robot hands in cluttered scenes, trained on a very large synthetic dataset of dexterous grasps.

**How it is different.** Most grasp models assume two fingers or suction. This one plans full hand poses (every finger joint), which is much harder. Research-grade and tied to specific hands.

[Architecture overview of DexGraspNet 2.0](03_architecture-overviews/03_dexgraspnet-2-0.md)

### Compare: Current grasp models (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| GraspGen-X | Propose ranked grip poses for any gripper | Object point cloud + gripper shape → 6-DoF grasps + scores | GPU; diffusion sampling | Open code + weights (check licence) | New or unusual gripper, unknown objects | Pick mixed items with a custom gripper without retraining | Early adopters |
| AnyGrasp | Find good two-finger grasps in clutter | Scene point cloud → scored grasps | Real-time on GPU | SDK; free research licence, commercial on request | Parallel gripper, cluttered bins and tables | Clear a cluttered table of unknown objects | Early adopters |
| DexGraspNet 2.0 | Grasps for multi-finger hands | Scene point cloud → hand pose + finger joints | GPU; generative model | Open research code | You use a dexterous hand | Research arms with Shadow- or LEAP-style hands | Mostly research |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming (watch list)

Moving from picking one grip and hoping, to grasping with feedback, and choosing grips that suit the task.

### Grasp-MPC

*NVIDIA · ICRA 2026 · Closed-loop grasp execution*

**What it is.** Takes a chosen grasp and executes it with feedback, correcting the approach as the camera sees the object move or the estimate change.

**How it is different.** Most pipelines pick a grasp, then move blind. Grasp-MPC keeps adjusting until the fingers close, which helps in clutter and with noisy depth.

[Architecture overview of Grasp-MPC](03_architecture-overviews/04_grasp-mpc.md)

### Task-oriented grasping with VLMs

*Various labs · 2024 → maturing · Grasp that suits the task*

**What it is.** Uses a vision-language model to decide where to hold an object for a given task, for example "hand me the knife" means hold the blade and offer the handle.

**How it is different.** Geometric grasp models only ask "will this grip hold?". These also ask "is this the right part to hold for what comes next?".

[Architecture overview of Task-oriented grasping with VLMs](03_architecture-overviews/05_task-oriented-grasping-with-vlms.md)

### Compare: Upcoming (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| Grasp-MPC | Keep correcting the grasp while approaching | Research (ICRA 2026) | Clutter, noisy depth, moving objects | Open release, real-robot results beyond NVIDIA | Mostly research |
| Task-oriented grasping | Chooses grips that fit the task | Research and early pilots | Tool use, handovers, home robots | Reliability, speed, standard benchmarks | Mostly research |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Grasp models that were the default until 2024–25.

### Contact-GraspNet

*NVIDIA · 2021 · 6-DoF grasps in clutter*

**What it is.** Predicted grasps directly from contact points on a scene point cloud. It was the standard open 6-DoF grasp baseline for years.

**How it is different.** One model per gripper and weaker on unusual objects. GraspGen's diffusion generator and better scoring beat it in clutter.

Replaced by **GraspGen / GraspGen-X, AnyGrasp**.

[Architecture overview of Contact-GraspNet](03_architecture-overviews/06_contact-graspnet.md)

### M2T2

*NVIDIA · 2023 · Pick and place poses in one model*

**What it is.** A transformer that predicted both where to grasp an object and where to place it, from one scene point cloud.

**How it is different.** Handled pick and place together, but newer grasp models are stronger and placement is now often done by reasoning models or VLAs.

Replaced by **GraspGen-X + newer placement methods**.

[Architecture overview of M2T2](03_architecture-overviews/07_m2t2.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| Contact-GraspNet | GraspGen / GraspGen-X, AnyGrasp | Open, simple, worked in clutter | Existing pipelines with a Franka gripper | Research table-top picking | Mostly research |
| M2T2 | GraspGen-X + newer placement | Grasp and placement in one model | Research rearrangement tasks | Pick-and-place in clutter | Mostly research |

That ends the models. The notes below give the sources.

## Notes and sources

- [GraspGen-X (NVIDIA, CVPR 2026)](https://graspgenx.github.io/) · [GraspGen code](https://github.com/NVlabs/GraspGen)
- [AnyGrasp project page](https://graspnet.net/anygrasp.html)
- [NVIDIA research blog: GraspGen-X and Grasp-MPC](https://blogs.nvidia.com/blog/cvpr-research-grasping-driving-agent-training/)

← [Grasping for robot arms](01_grasping-for-robot-arms.md) · [GraspGen-X](03_architecture-overviews/01_graspgen-x.md) →
