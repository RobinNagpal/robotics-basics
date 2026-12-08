# DexGraspNet 2.0

This is the architecture overview of DexGraspNet 2.0, from the Grasping area. It is in the **Current · 2026** group. It was made by Peking University et al., first released 2024 (CoRL), and its job is: Dexterous-hand grasping in clutter. It belongs to these families: Generative, Point cloud in, Dexterous hands. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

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

Pick a spot in the scene, then generate a full hand pose (all finger joints) that grips the object there.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Scene point cloud** (input; Cluttered scene). Depth view of the scene.
2. **Point features** (encoder, which reads the input; Local geometry). Features describing the surface around candidate grasp points.
3. **Grasp generator** (fusion, reasoning or generation; Hand pose + joints). A generative model proposes hand pose and finger joint angles conditioned on the local geometry.
4. **Filter / refine** (decoder or head; Physics checks). Removes penetrating or unstable grasps.
5. **Output** (output; Dexterous grasps). Full hand configurations ready for a planner.

With the layers named, the next section follows one use of the model through them.

## How it works

A depth view of the cluttered scene goes in (step 1). The model looks at the local surface around candidate grasp spots (step 2) and generates a full hand pose with every finger joint angle (step 3).

Bad candidates, such as fingers going through the object, are filtered out (step 4) before a planner moves the hand there.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It moved dexterous grasping from single objects on a table to cluttered scenes, using a very large synthetic dataset.

It is generative, so it proposes varied grips instead of one fixed answer.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It is one of the few open models that plans grasps for multi-finger hands in clutter, which matters as dexterous hands get cheaper.

Its diverse grasps help when parts of the object are blocked.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is research code tied to specific hands, and simulation-to-real transfer still needs work.

Most factory arms use two-finger or suction grippers, where simpler models are faster and more reliable.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only, mostly in labs with dexterous hands.

Influential as a dataset and baseline for dexterous grasping.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [GraspGen-X](01_graspgen-x.md) (Current · 2026). Also generative grasping, for simpler grippers.
- [Gemini Robotics 2](../../04_action-and-policies/04_architecture-overviews/07_gemini-robotics-2.md) (Current · 2026). VLA that also controls dexterous hands, end to end.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [AnyGrasp](02_anygrasp.md) (Current · 2026). Two-finger grippers only.
- [MoveIt 2 classical planners](../../05_motion-planning-and-control/03_architecture-overviews/02_moveit-2-classical-planners.md) (Current · 2026). Path planning, not grasp choice.

← [AnyGrasp](02_anygrasp.md) · [Grasp-MPC](04_grasp-mpc.md) →
