# Action & policies for robot arms

How the robot decides what to do and turns it into movement. Four parts: reasoning & planning models, robot policy models (VLAs), how policies are taught (imitation and reinforcement learning), and the frameworks and tools used to do it.

The facts here are as of November 2026.

## Contents

1. [What this chapter holds](#what-this-chapter-holds)

## What this chapter holds

The chapter has these parts, in reading order:

- [Reasoning & planning models](02_reasoning-and-planning-models.md). Robot "brains" that look at the scene, plan steps, check progress and call other models. Also world models and 3D-aware robot models.
- [Robot policy models (VLAs)](03_robot-policy-models-vlas.md). Models that output arm movements directly from images and instructions: π0.7, Gemini Robotics 2, GR00T, plus small imitation policies.
- [Imitation & reinforcement learning](05_how-robot-policies-are-taught.md). How policies are taught: collecting demos, imitation learning, reinforcement learning, simulation data, and evaluation.
- [Frameworks & Tools](06_frameworks-and-tools-for-robot-policies.md). LeRobot, openpi, Isaac Lab, MuJoCo, datasets, data-collection hardware, benchmarks and deployment.

Start with [reasoning & planning models](02_reasoning-and-planning-models.md).

← [M2T2](../03_grasping/03_architecture-overviews/07_m2t2.md) · [Reasoning & planning models](02_reasoning-and-planning-models.md) →
