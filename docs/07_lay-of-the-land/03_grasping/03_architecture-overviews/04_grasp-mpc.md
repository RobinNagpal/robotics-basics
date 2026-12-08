# Grasp-MPC

This is the architecture overview of Grasp-MPC, from the Grasping area. It is in the **Upcoming** group. It was made by NVIDIA, first released ICRA 2026, and its job is: Closed-loop grasp execution. It belongs to these families: Model predictive control, Learned value, Closed loop. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

## Contents

1. [In one line](#in-one-line)
2. [Architecture at a glance](#architecture-at-a-glance)
3. [How it works](#how-it-works)
4. [What is new](#what-is-new)
5. [Why it could matter](#why-it-could-matter)
6. [Where it falls short](#where-it-falls-short)
7. [Used in the real world](#used-in-the-real-world)
8. [Similar to it](#similar-to-it)
9. [Very different from it](#very-different-from-it)

## In one line

Keep re-planning the last few centimetres of the grasp from fresh camera data, until the fingers close.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Camera / depth stream** (input; Live). Updated views of the object.
   - **Target grasp** (input; From a generator). Initial grasp, for example from GraspGen.
2. **State encoder** (encoder, which reads the input; Object + gripper). Encodes where the object and gripper are now.
3. **MPC optimiser** (fusion, reasoning or generation; Short-horizon plan). Optimises the next motions using a learned estimate of grasp success.
4. **Output** (output; Next arm command). Sends the next small move, then repeats.

With the layers named, the next section follows one use of the model through them.

## How it works

It starts from a chosen grasp, for example from GraspGen, and live camera data (step 1). It encodes where the object and gripper are now (step 2).

A short-horizon optimiser plans the next few moves using a learned estimate of success (step 3), sends one small move, then re-plans with fresh data (step 4).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It closes the loop on grasp execution. Most systems pick a grasp, then move blind and hope.

It uses a learned value of "will this succeed?", not only geometry.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

It could raise success in clutter and with noisy depth, where the first estimate is often slightly wrong.

It fits well with NVIDIA's GraspGen and cuRobo stack.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is research (ICRA 2026). Live re-planning costs compute and needs good timing on the robot.

There is little evidence yet outside NVIDIA's own experiments.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research (ICRA 2026) from NVIDIA.

No public product deployments.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [cuRoboV2 / cuMotion](../../05_motion-planning-and-control/03_architecture-overviews/01_curobov2-cumotion.md) (Current · 2026). Also optimisation-based motion, from the same NVIDIA group.
- [GraspGen-X](01_graspgen-x.md) (Current · 2026). Supplies the grasps it executes.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Contact-GraspNet](06_contact-graspnet.md) (Recent past). Open-loop: pick a grasp once and go.

← [DexGraspNet 2.0](03_dexgraspnet-2-0.md) · [Task-oriented grasping with VLMs](05_task-oriented-grasping-with-vlms.md) →
