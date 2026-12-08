# AnyGrasp

This is the architecture overview of AnyGrasp, from the Grasping area. It is in the **Current · 2026** group. It was made by SJTU / GraspNet team, first released 2022 (T-RO 2023), still standard, and its job is: Dense grasp detection, parallel grippers. It belongs to these families: Discriminative, Point cloud in, Parallel gripper, Real-time. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

## Contents

1. [In one line](#in-one-line)
2. [Architecture at a glance](#architecture-at-a-glance)
3. [How it works](#how-it-works)
4. [What is new](#what-is-new)
5. [Where it is better](#where-it-is-better)
6. [Where it falls short](#where-it-falls-short)
7. [Used in the real world](#used-in-the-real-world)
8. [Similar to it](#similar-to-it)
9. [Very different from it](#very-different-from-it)

## In one line

Look at the whole scene once and score grasps everywhere at the same time; track them over time if objects move.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Scene point cloud** (input; One depth view). The whole cluttered scene from a depth camera.
2. **3D backbone** (encoder, which reads the input; Per-point features). A point-cloud network computes features for every point.
3. **Grasp heads** (decoder or head; Approach, width, score). Heads predict, for many points, a gripper approach direction, opening width and quality score.
4. **Temporal association** (memory; Track grasps). Matches grasps across frames so a moving object can be followed.
5. **Output** (output; Scored grasps). Many parallel-gripper grasps ranked by quality.

With the layers named, the next section follows one use of the model through them.

## How it works

One depth image of the whole scene goes in (step 1). A point-cloud network computes features for every point (step 2), and small heads predict, at many points at once, the approach direction, finger opening and a quality score (step 3).

If objects move, it matches grasps from frame to frame (step 4), so the robot can follow a target, even catching a moving object as shown in its demos.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It trained on real captures with dense labels instead of only simulation, which made it unusually robust on real, messy scenes.

The temporal tracking was new for grasp models: most only looked at one frame.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It is fast and reliable in clutter and has been the go-to grasp model in many research robots, including home-robot systems built from off-the-shelf parts.

For two-finger grippers on cluttered tables and bins, it remains a strong, practical choice.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It only supports parallel-jaw grippers, so suction cups and dexterous hands are out.

It is distributed as an SDK with a licence key, which is easy for research but needs a commercial agreement for products. Generators like GraspGen-X now match or beat it and support more grippers.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Widely used in research robot systems, including home-robot projects that combine off-the-shelf vision and grasping.

Commercial use requires a licence from its developers; public product deployments are not well documented.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [GraspGen-X](01_graspgen-x.md) (Current · 2026). Same goal; generates instead of scoring densely.
- [Contact-GraspNet](06_contact-graspnet.md) (Recent past). Similar dense prediction over a scene.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [DexGraspNet 2.0](03_dexgraspnet-2-0.md) (Current · 2026). Multi-finger hands, not parallel grippers.
- [Impedance & admittance control](../../05_motion-planning-and-control/03_architecture-overviews/03_impedance-admittance-control.md) (Current · 2026). A controller for contact, not a grasp chooser.

← [GraspGen-X](01_graspgen-x.md) · [DexGraspNet 2.0](03_dexgraspnet-2-0.md) →
