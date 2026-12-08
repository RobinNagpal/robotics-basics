# Neural motion planners

This is the architecture overview of Neural motion planners, from the Motion Planning & Control area. It is in the **Upcoming** group. It was made by e.g. CMU Neural MP, first released 2024 → maturing, and its job is: Learned planners. It belongs to these families: Learned planner, Point cloud in, Research. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

A network trained on millions of simulated scenes suggests a path straight from sensor data; a quick optimisation then checks and fixes it.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Point cloud + goal** (input; Depth, target pose). Scene and goal.
2. **Scene encoder** (encoder, which reads the input; 3D features). Encodes obstacles.
3. **Policy** (decoder or head; Next waypoints). Proposes the path step by step.
4. **Test-time optimisation** (decoder or head; Fix collisions). Light refinement for safety.
5. **Output** (output; Path). Collision-checked trajectory.

With the layers named, the next section follows one use of the model through them.

## How it works

A point cloud and goal go in (step 1). A network trained on millions of simulated scenes encodes obstacles (step 2) and proposes the path (step 3).

A short optimisation fixes any collisions before the arm moves (step 4).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

They plan straight from raw depth data, in scenes with no prepared collision models.

Neural MP (CMU, 2024) trained on about a million procedurally generated scenes.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

They could be faster than search in messy, real environments like homes and shelves.

They handle scenes where building a clean collision model is hard.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Hard to guarantee safety from a neural network, which is why a checking step is still needed.

Mostly research; GPU optimisers are currently more dependable.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only.

Evaluated in labs on cluttered shelves and home scenes.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Motion Policy Networks (MπNets)](07_mpinets.md) (Recent past). Earlier learned planner.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [MoveIt 2 classical planners](02_moveit-2-classical-planners.md) (Current · 2026). Search, no learning.

← [Impedance & admittance control](03_impedance-admittance-control.md) · [Diffusion motion planners](05_diffusion-motion-planners.md) →
