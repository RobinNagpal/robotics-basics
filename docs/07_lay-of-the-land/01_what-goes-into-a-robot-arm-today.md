# What goes into a robot arm today

A high-level map of the building blocks used in arm-based robotics. Each chapter is one area. **Vision** is fully filled in (models, techniques, tools). **Action & Policies** is fully filled in too (reasoning models, policy models, imitation & RL, tools). **Grasping**, **Motion Planning & Control** and **Touch & Force Sensing** have their models filled in. **Handling Failures** is a chapter of a different kind: it explains how a robot prevents, notices and recovers from failures in any of these areas. The rest are placeholders for later.

This book is for a reader who wants to know which models, techniques and tools are used on robot arms today, which ones are coming, and which ones were recently replaced. It does not teach how a neural network works; the [Neural Networks](../05_neural-networks/01_what-learning-means/01_how-rules-do-the-work.md) book does that. The facts here are as of November 2026. Speed figures are as reported by the model makers and depend on the hardware.

## Contents

1. [The areas](#the-areas)
2. [How each area is laid out](#how-each-area-is-laid-out)
3. [Still to come](#still-to-come)

## The areas

Robot arm work splits into areas, and each chapter of this book is one area. Six areas are filled in:

- [Vision](02_vision/01_computer-vision-for-robot-arms.md). Cameras, models, pipelines and tools that find, outline, measure and locate objects.
- [Grasping](03_grasping/01_grasping-for-robot-arms.md). Choosing where and how to grip an object so it does not slip or break.
- [Action & Policies](04_action-and-policies/01_action-and-policies-for-robot-arms.md). Models that decide what to do and turn it into arm movements: reasoning models, VLAs, imitation learning.
- [Motion Planning & Control](05_motion-planning-and-control/01_motion-planning-and-control-for-robot-arms.md). Moving the arm smoothly and safely without hitting things.
- [Touch & Force Sensing](06_touch-and-force-sensing/01_touch-and-force-sensing-for-robot-arms.md). Tactile skins, force-torque sensors, slip detection.
- [Handling Failures](07_handling-failures/01_when-a-robot-fails.md). How a robot prevents failures, notices them, responds and learns from them, and the numbers used to measure this.

The first five areas are laid out the same way, so the next section says how to read one.

## How each area is laid out

The first five areas share one shape, so it is described once here. Handling Failures is about methods rather than models, so it is a set of pages to read in order. Each of the other chapters opens with a page that names its parts. Then a models page sorts the area's models into three groups:

- **Current**: what teams use in 2026.
- **Upcoming**: what is new or still maturing. These are directions to watch, not settled standards.
- **Recent past**: models that were very useful until 2024–25 but have now been overtaken. Older models are left out on purpose.

Each model then has its own architecture overview. It shows the model's layers in the order data flows, how it works, what is new about it, where it is better or falls short, and how far it is used. That last part gives one of three labels: "In real products", "Early adopters" or "Mostly research".

Some areas also have pages on techniques and on tools. There each item is labelled "Standard practice" (expected in most real projects), "Common" (widely used but not universal) or "Emerging" (mostly research or early pilots).

Some areas are not written yet, so the last section lists them.

## Still to come

The map has three more areas. They are placeholders for later:

- **Simulation & Data**. Simulators, synthetic data, teleoperation and robot datasets.
- **Hardware & Compute**. Arms, grippers, cameras and on-robot chips that run the models.
- **Safety & Evaluation**. Benchmarks, human-proximity rules, certified safety equipment.

The first area is [vision](02_vision/01_computer-vision-for-robot-arms.md), because every other area starts from what the camera sees.

[Computer vision for robot arms](02_vision/01_computer-vision-for-robot-arms.md) →
