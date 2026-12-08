# LingBot-Touch

This is the architecture overview of LingBot-Touch, from the Touch & Force Sensing area. It is in the **Upcoming** group. It was made by Robbyant (Ant Group), first released Nov 2026, and its job is: Tactile foundation model. It belongs to these families: Tactile foundation model, Cross-sensor, Plug-in tokens. [Touch models](../02_touch-models.md) shows it beside the other models of its group.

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

Turn signals from any type of touch sensor into the same kind of "touch tokens" that a policy can read.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Tactile signals** (input; Pressure, magnetic, camera-based). Time series or images from different sensors.
2. **Sensor adapters** (encoder, which reads the input; Per-sensor input). Map each sensor type into a shared format.
3. **Shared touch encoder** (encoder, which reads the input; Pretrained). Learns contact representations across sensors (5,000 hours of data).
4. **Output** (output; Touch tokens). Added to diffusion policies or VLAs.

With the layers named, the next section follows one use of the model through them.

## How it works

Signals from different touch sensors (pressure pads, magnetic skins, camera-based gels) go through small per-sensor adapters (steps 1–2). A shared encoder, pretrained on 5,000 hours of touch data, turns them into a common representation (step 3).

The result is a set of "touch tokens" that can be added to an existing diffusion policy or VLA (step 4).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

One encoder works across very different sensor types and extends to new ones without retraining.

It is designed as a plug-in, so teams do not have to redesign their policy around one sensor.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

The authors report gains across 26 real and 12 simulated tasks for imitation, VLA and RL policies.

It addresses the biggest blocker for touch: every lab using a different sensor.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Research only (paper November 2026), with no independent results yet.

Still requires touch sensors, which most arms do not have.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Paper released November 2026.

No public deployments yet.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Visuo-tactile foundation models](02_visuo-tactile-foundation-models.md) (Upcoming). Same goal; earlier encoders were camera-based sensors only.
- [LingBot-Vision + LingBot-Depth 2.0](../../02_vision/03_architecture-overviews/08_lingbot-vision-lingbot-depth-2-0.md) (Current · 2026). Same company's vision models.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Force-torque contact & collision detection](01_force-torque-contact-collision-detection.md) (Current · 2026). Wrist forces only, no learned representation.

← [Visuo-tactile foundation models](02_visuo-tactile-foundation-models.md) · [Vision-tactile-language-action (VTLA) models](04_vtla-models.md) →
