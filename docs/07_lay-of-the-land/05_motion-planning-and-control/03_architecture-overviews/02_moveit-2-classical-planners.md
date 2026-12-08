# MoveIt 2 classical planners

This is the architecture overview of MoveIt 2 classical planners, from the Motion Planning & Control area. It is in the **Current · 2026** group. It was made by Open source (OMPL, Pilz, STOMP), first released Ongoing standard, and its job is: Sampling and industrial planners. It belongs to these families: Sampling-based, Optimisation-based, CPU. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

Randomly explore possible arm configurations until a collision-free path connects start and goal, then smooth it.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Robot model + scene** (input; URDF, collision objects). What can collide.
2. **Sampler (OMPL)** (fusion, reasoning or generation; RRTConnect etc.). Grows trees of valid configurations from start and goal.
3. **Smoothing / time parameterisation** (decoder or head; Shortcut, STOMP). Cleans up the path and adds timing.
4. **Output** (output; Trajectory). Path sent to the arm controller.

Pilz (industrial straight lines and arcs) is a separate, deterministic planner in the same framework.

With the layers named, the next section follows one use of the model through them.

## How it works

MoveIt loads the robot model and scene (step 1). A sampling planner such as RRTConnect grows trees of valid arm positions from start and goal until they connect (step 2).

The path is then smoothed and timed (step 3) and sent to the arm controller. Pilz handles straight lines and arcs for industrial moves.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Nothing new: these are mature, well-understood algorithms, which is their strength.

MoveIt keeps improving integration, and can now host GPU planners like cuMotion as plugins.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

No GPU, no training, open source, and supported by most ROS 2 arms.

Predictable behaviour and a large community.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Paths can be jerky before smoothing and slow in clutter.

Random sampling means results vary from run to run, which some industrial users dislike.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

The default planners in most ROS 2 arm projects, in research and industry.

MoveIt Pro (PickNik) offers a commercial, supported version.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [cuRoboV2 / cuMotion](01_curobov2-cumotion.md) (Current · 2026). GPU alternative, available as a MoveIt plugin.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Diffusion motion planners](05_diffusion-motion-planners.md) (Upcoming). Learned from data.

← [cuRoboV2 / cuMotion](01_curobov2-cumotion.md) · [Impedance & admittance control](03_impedance-admittance-control.md) →
