# cuRoboV2 / cuMotion

This is the architecture overview of cuRoboV2 / cuMotion, from the Motion Planning & Control area. It is in the **Current · 2026** group. It was made by NVIDIA, first released Apr 2026 (v2), and its job is: GPU motion generation. It belongs to these families: GPU trajectory optimisation, Parallel, Dynamics-aware. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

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

Try many possible paths at once on the GPU, optimise them all, and keep the smoothest collision-free one.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Robot model** (input; URDF, limits). Joints, links, torque limits.
   - **Obstacles / depth** (input; Meshes or camera). Known objects or a depth-camera map.
2. **Collision map** (encoder, which reads the input; TSDF → distance field). Builds a 3D distance map from depth on the GPU.
3. **Parallel IK + seeds** (fusion, reasoning or generation; Many starts). Solves many inverse-kinematics problems and seeds, using a graph search only when needed.
4. **Trajectory optimiser** (fusion, reasoning or generation; L-BFGS on GPU). Optimises many trajectories in parallel for smoothness, time and collisions.
5. **Output** (output; Trajectory). Time-optimal, collision-free motion.

With the layers named, the next section follows one use of the model through them.

## How it works

You give it the robot's model (joints, limits) and the obstacles, either as known shapes or live from a depth camera (step 1). It builds a 3D distance map on the GPU so it knows how far every point is from an obstacle (step 2).

It solves many inverse-kinematics problems and starting guesses in parallel (step 3), then optimises many trajectories at once and keeps the best (step 4). cuMotion packages this for Isaac ROS and MoveIt.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Planning on the GPU in parallel, rather than one path at a time on the CPU.

Version 2 (April 2026) is a full rewrite: it respects torque limits, fuses depth into its own map, and plans for high-DoF robots and humanoids.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

Much faster and smoother than CPU planners in cluttered scenes: tens of milliseconds where search planners take hundreds. Independent tests also report higher success.

Through the MoveIt plugin, teams keep their existing MoveIt setup and just swap the planner.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It needs an NVIDIA GPU. cuRobo itself has a research licence; commercial use goes through cuMotion in Isaac ROS or a licence.

Setting up custom arms can take effort, and like any optimiser it can get stuck in tricky narrow spaces.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

cuMotion runs in Isaac ROS manipulation workflows and as a MoveIt plugin, including in PickNik's commercial MoveIt Pro.

cuRoboV2 itself is used widely in research; commercial use goes through cuMotion or a licence.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [cuRobo (v1)](06_curobo-v1.md) (Recent past). Its first version.
- [MoveIt 2 classical planners](02_moveit-2-classical-planners.md) (Current · 2026). Same job on CPU; cuMotion plugs into MoveIt.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Neural motion planners](04_neural-motion-planners.md) (Upcoming). Learned instead of optimised.
- [Impedance & admittance control](03_impedance-admittance-control.md) (Current · 2026). Controls contact, does not plan paths.

← [Planners & controllers](../02_planners-and-controllers.md) · [MoveIt 2 classical planners](02_moveit-2-classical-planners.md) →
