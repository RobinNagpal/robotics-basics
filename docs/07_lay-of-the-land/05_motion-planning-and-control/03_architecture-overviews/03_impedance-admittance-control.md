# Impedance & admittance control

This is the architecture overview of Impedance & admittance control, from the Motion Planning & Control area. It is in the **Current · 2026** group. It was made by Classical control (ros2_control, arm vendors), first released Ongoing standard, and its job is: Compliant control for contact. It belongs to these families: Classical control, Force feedback, High rate. [Planners & controllers](../02_planners-and-controllers.md) shows it beside the other models of its group.

Also relevant to **Touch & Force Sensing**: It uses force-torque sensing, so it pairs with the Touch & Force area.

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

Treat the arm like a virtual spring and damper: when it meets resistance, it gives way instead of pushing harder.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Target pose** (input; From planner or policy). Where the arm should go.
   - **Force / torque feedback** (input; Wrist F/T or joint torques). How hard it is pushing.
2. **Spring-damper law** (fusion, reasoning or generation; Stiffness, damping). Computes how much to yield.
3. **Output** (output; Joint commands). Sent at about 1 kHz.

With the layers named, the next section follows one use of the model through them.

## How it works

A target pose comes from the planner or policy, and force feedback comes from joint torques or a wrist sensor (step 1). A spring-damper rule decides how much the arm should give way (step 2).

The result is sent to the joints about 1,000 times per second (step 3).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

A classic method, not new. What is new is that more learned policies now output stiffness or force targets for these controllers to follow.

Tactile VLAs, for example, output force-position commands for a compliant controller.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

Essential for any contact task: inserting parts, screwing, sanding, wiping and safe work near people.

Runs on the arm's own controller with tiny compute.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Tuning stiffness and damping takes skill, and the wrong values cause bouncing or weak contact.

It controls how to touch, not where to go, so it always sits under a planner or policy.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Built into cobots from major vendors and available in ros2_control.

Used daily for insertion, polishing, assembly and hand-guiding.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Force-torque contact & collision detection](../../06_touch-and-force-sensing/03_architecture-overviews/01_force-torque-contact-collision-detection.md) (Current · 2026). Uses the same force signals.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [cuRoboV2 / cuMotion](01_curobov2-cumotion.md) (Current · 2026). Plans paths; does not handle contact.

← [MoveIt 2 classical planners](02_moveit-2-classical-planners.md) · [Neural motion planners](04_neural-motion-planners.md) →
