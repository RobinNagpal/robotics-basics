# Motion Policy Networks (MπNets)

This is the architecture overview of Motion Policy Networks (MπNets), from the Motion Planning & Control area. It is in the **Recent past** group. It was made by NVIDIA, first released 2022, and its job is: Learned planner. It belongs to these families: Learned policy, Point cloud in. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

A network maps point cloud and goal directly to the next joint motion.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Point cloud + goal** (input; Inputs). Scene and target.
2. **PointNet++** (encoder, which reads the input; Features). Scene encoding.
3. **Policy** (decoder or head; Next joint step). Repeated until goal.
4. **Output** (output; Motion). Arm path.

With the layers named, the next section follows one use of the model through them.

## How it works

A point-cloud encoder reads the scene; a policy outputs the next joint step, repeated until the goal.

Trained on millions of simulated plans.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

An early end-to-end learned planner working from raw sensor data.

Showed learned planners could generalise to new scenes.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

Fast reactive motion from point clouds.

Influential in later work.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

Less reliable than GPU optimisers such as cuRobo.

Replaced in practice by cuRobo; learned planning continued with Neural MP.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only.

Superseded.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Neural motion planners](04_neural-motion-planners.md) (Upcoming). Newer learned planners.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [cuRobo (v1)](06_curobo-v1.md) (Recent past). Optimisation-based.

← [cuRobo (v1)](06_curobo-v1.md) · [Touch & force sensing for robot arms](../../06_touch-and-force-sensing/01_touch-and-force-sensing-for-robot-arms.md) →
