# DINOv2

This is the architecture overview of DINOv2, from the Vision area. It is in the **Recent past** group. It was made by Meta, first released 2023, and its job is: Vision backbone. It belongs to these families: Vision Transformer, Self-supervised, Backbone only. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

The previous-generation label-free image reader: image in, features out.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Image** (input; RGB). An image.
2. **Patch embedding** (encoder, which reads the input; 14×14 patches). Image cut into patches → tokens.
3. **Transformer blocks** (encoder, which reads the input; ViT up to ~1B). Self-attention layers over all patches.
4. **Global + patch features** (output; Summary + dense map). A whole-image vector and per-patch features.
5. **Your task head** (decoder or head; Small add-on). Linear, depth, detection or policy head.

With the layers named, the next section follows one use of the model through them.

## How it works

Same flow as DINOv3: the image is cut into squares, a transformer relates them, and you get one summary vector plus a feature per square. You add a small head for your task.

It was trained on a carefully curated set of about 142 million images, a curation method many later models copied.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

In 2023 it showed that label-free training could beat supervised backbones on many tasks. That made it the default backbone for 2024–25 models.

Its features worked across many tasks with only a linear layer on top, which made "frozen backbone + small head" a standard recipe.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It is robust and widely supported, and many tools ship with it built in: RF-DETR, Depth Anything V2, LingBot-Depth v1 and OpenVLA.

Huge tool support: most frameworks and many robot models load it out of the box.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

Its per-pixel features get noisy at high resolution, which hurts fine segmentation and depth. DINOv3 and LingBot-Vision now do better on those.

For new projects, DINOv3 is usually the better starting point.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

NASA JPL used it in Mars exploration robot prototypes, and the first version of WRI's canopy height maps used it. It also sits inside many widely used models (Depth Anything V2, RF-DETR, OpenVLA), so it runs in many places indirectly.

RF-DETR and many robotics models still ship with DINOv2 inside.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DINOv3](03_dinov3.md) (Current · 2026). Successor with the same design.
- [LingBot-Vision + LingBot-Depth 2.0](08_lingbot-vision-lingbot-depth-2-0.md) (Current · 2026). LingBot-Depth v1 used DINOv2.
- [RF-DETR](06_rf-detr.md) (Current · 2026). Uses DINOv2 as its backbone.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](05_yolo26.md) (Current · 2026). Full convolutional detector.
- [Gemini Robotics-ER 1.5 / 1.6](../../04_action-and-policies/04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md) (Recent past). Language model.
- [FoundationPose](07_foundationpose.md) (Current · 2026). Render-and-compare pose.

← [SAM 2](12_sam-2.md) · [Depth Anything V2](14_depth-anything-v2.md) →
