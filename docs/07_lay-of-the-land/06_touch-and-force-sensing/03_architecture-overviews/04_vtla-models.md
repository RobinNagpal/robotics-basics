# Vision-tactile-language-action (VTLA) models

This is the architecture overview of Vision-tactile-language-action (VTLA) models, from the Touch & Force Sensing area. It is in the **Upcoming** group. It was made by e.g. N0-VTLA, TaF-VLA, Tabero, first released 2026 → maturing, and its job is: VLAs that also feel. It belongs to these families: Vision-language-action, Plus touch, Force-aware. [Touch models](../02_touch-models.md) shows it beside the other models of its group.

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

A VLA with an extra touch input, trained to output force as well as position.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Images + text** (input; Inputs). As in a VLA.
   - **Touch signals** (input; Tactile sensors). Contact information.
2. **Touch encoder** (encoder, which reads the input; Force-aligned). Encodes touch, often aligned to measured forces.
3. **VLA backbone** (fusion, reasoning or generation; Vision + language + touch). Combines everything.
4. **Action head** (decoder or head; Force + position). Commands for a compliant controller.
5. **Output** (output; Force-aware actions). Gentler, contact-aware control.

Several research models; designs vary.

With the layers named, the next section follows one use of the model through them.

## How it works

Like a VLA, images and text go in, plus touch signals (step 1). A touch encoder, often trained to match measured forces, encodes contact (step 2).

The backbone combines everything (step 3) and outputs both position and force targets for a compliant controller (step 4).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

They add touch to VLAs, which are otherwise "force-blind".

N0-VTLA is described as the first VTLA pretrained on tactile data at scale (2026).

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

They aim at tasks where vision is not enough: fragile items, insertion, tool use and deformable objects.

Early results beat vision-only baselines on contact-rich tasks.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Research only. Touch hardware is costly and not standard, and aligned vision-touch-language data is scarce.

Every model uses different sensors, making comparisons hard.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only (several 2026 papers, some with open code).

No production use.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [π0.7](../../04_action-and-policies/04_architecture-overviews/06_pi-0-7.md) (Current · 2026). The VLA side.
- [LingBot-Touch](03_lingbot-touch.md) (Upcoming). Supplies touch tokens.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Force-torque contact & collision detection](01_force-torque-contact-collision-detection.md) (Current · 2026). Classical, no learning.

← [LingBot-Touch](03_lingbot-touch.md) · [Single-sensor tactile models](05_single-sensor-tactile-models.md) →
