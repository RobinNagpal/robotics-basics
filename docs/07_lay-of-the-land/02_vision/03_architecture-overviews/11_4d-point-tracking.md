# 4D point tracking

This is the architecture overview of 4D point tracking, from the Vision area. It is in the **Upcoming** group. It was made by e.g. SpatialTrackerV2, first released 2025 → maturing, and its job is: Track any point in 3D over time. It belongs to these families: Geometry + tracking, Transformer, Video. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Follow any point in a video through 3D space over time, separating camera motion from object motion.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Video** (input; Frames). A video from a moving or still camera.
   - **Query points** (input; What to follow). Points to track (or a dense grid).
2. **Depth + camera front end** (encoder, which reads the input; Per-frame geometry). Estimates depth and camera motion for each frame.
3. **Lift to 3D** (fusion, reasoning or generation; Pixels → world points). Converts tracked pixels into 3D positions in a shared world frame.
4. **Tracking transformer** (fusion, reasoning or generation; Iterative refinement). Repeatedly refines each point's 3D path across the clip and handles occlusion.
5. **Output** (output; 3D trajectories + visibility). Where every point is over time, and whether it is visible.

Based on SpatialTrackerV2-style designs; other 4D trackers differ in detail.

With the layers named, the next section follows one use of the model through them.

## How it works

A video and the points to follow go in (step 1). The model estimates depth and camera motion for each frame (step 2), lifts the points into 3D (step 3), then refines each point's path through the clip (step 4).

Outputs can feed a policy (where is each part of the cloth going?) or be used to learn from human videos by tracking how hands and objects move.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It tracks points in 3D through time and separates camera motion from object motion. Older trackers worked in 2D or tracked whole objects.

Training geometry and tracking together lets errors in one fix the other, instead of chaining two separate models.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

It suits soft or changing objects, such as cloth, cables and food, where an object box or a fixed pose means little. It also helps learn from human videos by tracking hand and object motion.

It gives dense motion for the whole scene, useful for checking whether a task succeeded, such as a cable fully inserted.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is slow for live control on robot hardware, and fast motion or long occlusion still break tracks. Most tools are research code.

Results drop with fast motion, motion blur and long occlusions.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Mostly research: learning from human videos and handling cloth and cables in labs. Not common in production.

Some labs use it to turn human videos into robot training data.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Depth Anything 3](04_depth-anything-3.md) (Current · 2026). Same kind of depth + pose front end.
- [SAM 2](12_sam-2.md) (Recent past). Also tracks through video, but whole objects in 2D.
- [V-JEPA 2.1](09_v-jepa-2-1.md) (Current · 2026). Learns space-time features from video.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](05_yolo26.md) (Current · 2026). Single-frame boxes.
- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). Language reasoning.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Static embeddings.

← [Intrinsic Vision Model](10_intrinsic-vision-model.md) · [SAM 2](12_sam-2.md) →
