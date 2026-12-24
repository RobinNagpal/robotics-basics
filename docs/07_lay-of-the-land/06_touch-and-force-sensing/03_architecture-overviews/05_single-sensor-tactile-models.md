# Single-sensor tactile models

This is the architecture overview of Single-sensor tactile models, from the Touch & Force Sensing area. It is in the **Recent past** group. It was made by Various labs, first released 2018–2023, and its job is: Touch models per sensor. It belongs to these families: Small CNNs, One sensor. [Touch models](../02_touch-models.md) shows it beside the other models of its group.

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

A small network trained on one sensor's images for one task.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Tactile image** (input; One sensor). For example GelSight frames.
2. **CNN** (encoder, which reads the input; Small). Features.
3. **Task head** (decoder or head; Slip / pose / force). One output.
4. **Output** (output; Signal). Used by the controller.

With the layers named, the next section follows one use of the model through them.

## How it works

A tactile image from one sensor goes into a small CNN with one task head, such as slip, contact pose or force.

The output feeds a controller.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

They proved touch helps grasping and manipulation.

Camera-based tactile sensors made it practical.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

Simple and effective for one fixed setup.

Low compute.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

Had to be retrained for every sensor and task.

Shared encoders such as Sparsh and LingBot-Touch are replacing them.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Used in research labs 2018–2023.

Being replaced by shared encoders.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Visuo-tactile foundation models](02_visuo-tactile-foundation-models.md) (Upcoming). The general encoders that replaced them.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Vision-tactile-language-action (VTLA) models](04_vtla-models.md) (Upcoming). Full policies with touch.

← [Vision-tactile-language-action (VTLA) models](04_vtla-models.md) · [When a robot fails](../../07_handling-failures/01_when-a-robot-fails.md) →
