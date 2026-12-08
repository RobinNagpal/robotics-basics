# Force-torque contact & collision detection

This is the architecture overview of Force-torque contact & collision detection, from the Touch & Force Sensing area. It is in the **Current · 2026** group. It was made by Arm vendors, sensor makers, first released Ongoing standard, and its job is: Contact sensing on today's arms. It belongs to these families: Signal processing, Small classifiers, On controller. [Touch models](../02_touch-models.md) shows it beside the other models of its group.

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

Watch force and torque signals; when they jump beyond what the motion should cause, flag contact, collision or slip.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Joint torques / currents** (input; From motors). Built into most cobots.
   - **Wrist F/T sensor** (input; Optional). Six-axis force and torque.
2. **Model of expected force** (fusion, reasoning or generation; Dynamics model). Predicts forces the motion should produce.
3. **Detector** (decoder or head; Threshold or classifier). Flags unexpected force as contact, collision or slip.
4. **Output** (output; Events). Stop, retract, or confirm insertion.

With the layers named, the next section follows one use of the model through them.

## How it works

Joint torques from the motors, and optionally a six-axis wrist sensor, are read continuously (step 1). A model of the arm predicts what forces its own motion should produce (step 2).

Any extra force beyond that is flagged as contact, collision or slip (step 3), triggering a stop, retract or "insertion done" signal.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Not new. Cobots have done this for years to meet safety rules for working near people.

Small learned classifiers on top of force signals are becoming common for slip and insertion detection.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

Cheap, proven and already in most cobots. Works at controller speed with almost no compute.

Good enough for many insertion and assembly checks.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It only senses total force at the wrist or joints, not where on the finger the contact is or how the surface feels.

Small, light contacts can be lost in the noise of the arm's own motion.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Built into almost every collaborative robot for collision detection and safe operation near people.

Wrist force-torque sensors are standard for force-guided insertion and assembly.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Impedance & admittance control](../../05_motion-planning-and-control/03_architecture-overviews/03_impedance-admittance-control.md) (Current · 2026). Uses the same signals to control contact.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [LingBot-Touch](03_lingbot-touch.md) (Upcoming). Learns from tactile sensors on the fingers.

← [Touch models](../02_touch-models.md) · [Visuo-tactile foundation models](02_visuo-tactile-foundation-models.md) →
