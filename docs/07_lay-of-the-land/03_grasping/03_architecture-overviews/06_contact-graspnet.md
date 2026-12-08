# Contact-GraspNet

This is the architecture overview of Contact-GraspNet, from the Grasping area. It is in the **Recent past** group. It was made by NVIDIA, first released 2021, and its job is: 6-DoF grasps in clutter. It belongs to these families: Discriminative, Point cloud in, Parallel gripper. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

## Contents

1. [In one line](#in-one-line)
2. [Architecture at a glance](#architecture-at-a-glance)
3. [How it works](#how-it-works)
4. [What is new](#what-is-new)
5. [Why it was useful](#why-it-was-useful)
6. [Why it was replaced](#why-it-was-replaced)
7. [Used in the real world](#used-in-the-real-world)
8. [Similar to it](#similar-to-it)
9. [Very different from it](#very-different-from-it)

## In one line

For each visible surface point, predict whether a gripper finger could touch there and what grasp that implies.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Scene point cloud** (input; Depth view). Cluttered scene.
2. **PointNet++ backbone** (encoder, which reads the input; Point features). Per-point features.
3. **Contact heads** (decoder or head; Grasp per contact). Predict grasp orientation, width and success for contact points.
4. **Output** (output; 6-DoF grasps). Scored grasps.

With the layers named, the next section follows one use of the model through them.

## How it works

A scene point cloud goes in. For each visible point, the model predicts whether a finger could touch there and what full grasp that implies (steps 2–3).

You get many scored 6-DoF grasps across the scene.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

In 2021, predicting grasps from contact points made 6-DoF grasping in clutter practical with an open model.

It became the default comparison in grasp papers.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It was open, simple and good enough for many research systems.

It is still fine in older pipelines built around a Franka gripper.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It needed retraining per gripper and struggled on unusual objects.

GraspGen and GraspGen-X, from the same NVIDIA group, now beat it.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Very widely used in research from 2021 to 2024.

Still found in older lab pipelines.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [AnyGrasp](02_anygrasp.md) (Current · 2026). Dense grasp prediction on scenes.
- [GraspGen-X](01_graspgen-x.md) (Current · 2026). Its successor at NVIDIA.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [DexGraspNet 2.0](03_dexgraspnet-2-0.md) (Current · 2026). Dexterous hands.

← [Task-oriented grasping with VLMs](05_task-oriented-grasping-with-vlms.md) · [M2T2](07_m2t2.md) →
