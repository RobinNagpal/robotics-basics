# Diffusion motion planners

This is the architecture overview of Diffusion motion planners, from the Motion Planning & Control area. It is in the **Upcoming** group. It was made by Various labs, first released 2023 → maturing, and its job is: Generative trajectories. It belongs to these families: Diffusion, Generative, Research. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

Start from random trajectories and denoise them into smooth, collision-free motions; keep the best.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Start, goal, scene** (input; Inputs). Planning problem.
2. **Diffusion model** (fusion, reasoning or generation; Denoise trajectories). Generates many candidate paths.
3. **Cost check** (decoder or head; Collisions, smoothness). Scores and filters candidates.
4. **Output** (output; Trajectory). Chosen path.

With the layers named, the next section follows one use of the model through them.

## How it works

Start, goal and scene go in. A diffusion model denoises random trajectories into plausible ones (step 2).

Candidates are checked for collisions and smoothness (step 3), and the best is executed.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

They bring generative models to motion, learning motion "styles" from data.

They naturally give several different solutions.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

Useful for human-like motion and problems with many good answers.

Can learn from demonstrations.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Slower than optimisers today and need collision checking on top.

Research only.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only.

No production use.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [GraspGen-X](../../03_grasping/03_architecture-overviews/01_graspgen-x.md) (Current · 2026). Same diffusion idea, for grasps.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [cuRoboV2 / cuMotion](01_curobov2-cumotion.md) (Current · 2026). Optimisation, not generation.

← [Neural motion planners](04_neural-motion-planners.md) · [cuRobo (v1)](06_curobo-v1.md) →
