# Intrinsic Vision Model

This is the architecture overview of Intrinsic Vision Model, from the Vision area. It is in the **Upcoming** group. It was made by Intrinsic (Alphabet), first released Announced early 2026, and its job is: Industrial perception foundation model. It belongs to these families: Perception foundation model, Industrial, Platform-delivered. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

A perception foundation model built for factory parts, delivered inside Intrinsic's robotics platform rather than as open weights.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Factory camera images** (input; Workcell views). Images of parts, bins and fixtures.
2. **Perception foundation model** (not published; Internals not published). Intrinsic has described what it does, not how it is built.
3. **Detection / segmentation / pose** (output; For industrial parts). Outputs a robot needs to pick, place and assemble parts reliably.

Layer-level architecture has not been published, so only inputs and outputs are shown. Treat comparisons below as being about purpose, not layers.

With the layers named, the next section follows one use of the model through them.

## How it works

Factory camera images go in; detections, outlines and poses for industrial parts come out. How it is built inside has not been published.

Intrinsic's platform already uses FoundationPose for object registration and tracking, so the vision model is likely to sit alongside such tools inside its software.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It is aimed squarely at industrial parts and production-grade reliability, delivered inside Intrinsic's robot software platform.

It was introduced together with a developer challenge aimed at industrial AI, which suggests an aim to build an ecosystem around it.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

If it delivers, it could make bin picking and assembly work on new parts without training a model per part, which is a big cost in factories today.

Being tuned on industrial parts (metal, plastic, repetitive shapes) could make it more reliable there than general models trained on web photos.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Access is limited, and there are no public benchmarks yet. It ties you to Intrinsic's platform. Until it is widely tested, open tools such as FoundationPose plus RF-DETR are the safer choice.

Without published details or benchmarks, it is hard to judge or plan around. Check access and pricing before relying on it.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Introduced alongside Intrinsic's 2026 "AI for Industry" developer challenge. No public production deployments yet.

Developers can get early access through Intrinsic's programmes; there is no public download.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [FoundationPose](07_foundationpose.md) (Current · 2026). Same goal of precise pose on new parts.
- [RF-DETR](06_rf-detr.md) (Current · 2026). Also aims at reliable detection on custom industrial objects.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). General reasoning model, not a precision perception model.
- [V-JEPA 2.1](09_v-jepa-2-1.md) (Current · 2026). General video representation research model.

← [V-JEPA 2.1](09_v-jepa-2-1.md) · [4D point tracking](11_4d-point-tracking.md) →
