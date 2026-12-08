# cuRobo (v1)

This is the architecture overview of cuRobo (v1), from the Motion Planning & Control area. It is in the **Recent past** group. It was made by NVIDIA, first released 2023, and its job is: GPU motion generation. It belongs to these families: GPU trajectory optimisation. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

Parallel trajectory optimisation on the GPU, the idea refined in cuRoboV2.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Robot + obstacles** (input; Inputs). Planning problem.
2. **Parallel optimiser** (fusion, reasoning or generation; GPU). Many trajectories at once.
3. **Output** (output; Trajectory). Smooth path.

With the layers named, the next section follows one use of the model through them.

## How it works

Many trajectories are optimised in parallel on the GPU and the best is kept.

Integrated into MoveIt as cuMotion.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

First to show GPU parallel optimisation could beat CPU planners by a wide margin.

Released open for research in 2023.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

Fast, smooth planning with good success rates.

Large research use.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

Replaced by cuRoboV2 (April 2026), which adds dynamics and depth-fused maps.

Research licence only.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Large research use 2023–2026; its planner shipped commercially as cuMotion.

Replaced by cuRoboV2.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [cuRoboV2 / cuMotion](01_curobov2-cumotion.md) (Current · 2026). Its successor.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Motion Policy Networks (MπNets)](07_mpinets.md) (Recent past). Learned planner.

← [Diffusion motion planners](05_diffusion-motion-planners.md) · [Motion Policy Networks (MπNets)](07_mpinets.md) →
