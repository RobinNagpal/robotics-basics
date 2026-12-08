# Depth Anything 3

This is the architecture overview of Depth Anything 3, from the Vision area. It is in the **Current · 2026** group. It was made by ByteDance Seed, first released Nov 2025, and its job is: Depth + camera pose. It belongs to these families: Plain Vision Transformer, Multi-view geometry, Depth + camera pose. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

One plain transformer reads any number of photos together and predicts, for every pixel, how far away it is and which camera ray it came from.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Images (1 to N)** (input; Photos or video frames). One image, several images, or a video.
   - **Camera poses (optional)** (input; If known). Known camera positions can be fed in as extra tokens; otherwise the model estimates them.
2. **ViT backbone** (encoder, which reads the input; DINO-initialised). A standard Vision Transformer reads each image into tokens.
3. **Cross-view attention** (fusion, reasoning or generation; Views talk to each other). In some layers the tokens of all images attend to each other, so the views agree on one shared geometry.
4. These parts run side by side:
   - **Depth head** (decoder or head; Distance per pixel). A DPT-style head turns tokens into a full-resolution depth map.
   - **Ray head** (decoder or head; Camera ray per pixel). A second head predicts each pixel's viewing ray; from these rays the camera pose falls out.
5. **Output** (output; Depth, poses, point cloud). Depth maps and camera poses, which combine into a 3D point cloud.

With the layers named, the next section follows one use of the model through them.

## How it works

One or more photos go into a standard image transformer (step 2). In some layers, all the photos look at each other, so they agree on one shared 3D scene (step 3). Two heads then predict, per pixel, how far away it is and which direction the camera was looking. From those two maps you get depth, camera positions and a 3D point cloud.

With one image it acts as a monocular depth model; with a video or several photos it also recovers how the camera moved. That makes it useful both live on a robot and offline to map a cell.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It handles any number of views with one plain model. Depth Anything V2 worked on single images only. DUSt3R and VGGT needed special 3D parts; Depth Anything 3 shows they are not needed.

The team argues that a plain transformer and a simple depth-plus-ray target are enough, and that special 3D architectures are not needed. That makes it easier to scale and to reuse pretrained backbones.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It turns a plain RGB camera into a usable depth sensor, and rebuilds a workcell from a handful of photos. It also replaces the older multi-step reconstruction pipelines with one model.

For a wrist camera with no depth sensor, it can add useful depth at low cost, which is handy for low-budget arms.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It still estimates rather than measures. Up close, near the gripper, a good stereo or time-of-flight camera is more exact. Glass and shiny surfaces can still fool it; LingBot-Depth is aimed at those. It needs a GPU.

Scale can be off without a reference, so for grasping you often still need a metric depth sensor or a known object size to fix the scale.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Widely downloaded and used in research and prototypes for 3D reconstruction and depth from RGB. No major production robot-arm deployments are publicly documented yet.

Today it is mainly used for 3D reconstruction experiments and research prototypes.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DUSt3R / MASt3R](17_dust3r-mast3r.md) (Recent past). Same goal of 3D from photos, with heavier custom decoders.
- [Depth Anything V2](14_depth-anything-v2.md) (Recent past). The single-image predecessor with a similar DPT head.
- [4D point tracking](11_4d-point-tracking.md) (Upcoming). Uses a depth + camera-pose front end like this one.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [SAM 3](01_sam-3.md) (Current · 2026). Finds objects, not distances.
- [YOLO26](05_yolo26.md) (Current · 2026). Convolutional boxes-only detector.
- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). Reasons in language instead of predicting dense geometry.

← [DINOv3](03_dinov3.md) · [YOLO26](05_yolo26.md) →
