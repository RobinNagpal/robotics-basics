# DUSt3R / MASt3R

This is the architecture overview of DUSt3R / MASt3R, from the Vision area. It is in the **Recent past** group. It was made by Naver Labs, first released 2024, and its job is: 3D from uncalibrated images. It belongs to these families: Vision Transformer, Two-view 3D, No calibration needed. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Give it two photos and it predicts a 3D point for every pixel in both, with no camera settings needed.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Image A** (input; Photo 1). First view.
   - **Image B** (input; Photo 2). Second view.
2. **Shared ViT encoder** (encoder, which reads the input; Same weights for both). Each image is read by the same encoder.
3. **Two cross-attending decoders** (fusion, reasoning or generation; Views exchange info). Each image's decoder attends to the other's, so they agree on geometry.
4. **Heads** (decoder or head; Pointmap + confidence). Predict a 3D point per pixel and how confident it is. MASt3R adds matching features.
5. **Global alignment** (decoder or head; Optimisation, >2 images). For many images, a separate optimisation step stitches pairwise results together (slow).
6. **Output** (output; Point cloud + cameras). A 3D reconstruction.

With the layers named, the next section follows one use of the model through them.

## How it works

Two photos go into the same encoder (step 2). Two decoders look at each other (step 3) and output a 3D point for every pixel, plus a confidence score (step 4). For more than two photos, an optimisation step stitches the pairs together (step 5).

MASt3R added dense matching features, which made it useful for finding the same point in two images, for example for camera localisation.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It rebuilt 3D from photos with no camera settings at all, which removed a painful calibration step.

It reframed 3D reconstruction as directly predicting 3D points per pixel, an idea later models built on.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It made quick 3D capture of a scene easy and robust, even from casual photos.

Robust on casual photos where classic structure-from-motion fails.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It works in pairs, so many photos need slow stitching. Newer models such as Depth Anything 3 handle many views in one pass, faster.

Slow for large photo sets and not designed for real-time robot use.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Mainly research and 3D-capture experiments. Influential, but not common in production robot systems.

Used in some 3D capture apps and research mapping systems.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Depth Anything 3](04_depth-anything-3.md) (Current · 2026). Successor approach: many views in one pass.
- [SAM 3D](02_sam-3d.md) (Current · 2026). Also 3D from images, but generative.
- [4D point tracking](11_4d-point-tracking.md) (Upcoming). Also builds geometry from video.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLOv8 / YOLO11](16_yolov8-yolo11.md) (Recent past). 2D boxes.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Embeddings only.
- [Gemini Robotics-ER 1.5 / 1.6](../../04_action-and-policies/04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md) (Recent past). Language reasoning.

← [YOLOv8 / YOLO11](16_yolov8-yolo11.md) · [CLIP / SigLIP](18_clip-siglip.md) →
