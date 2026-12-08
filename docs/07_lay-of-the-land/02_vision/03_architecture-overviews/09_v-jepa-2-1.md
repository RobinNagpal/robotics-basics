# V-JEPA 2.1

This is the architecture overview of V-JEPA 2.1, from the Vision area. It is in the **Current · 2026** group. It was made by Meta FAIR, first released Mar 2026, and its job is: Video world-model encoder. It belongs to these families: Vision Transformer, Self-supervised (JEPA), Video + image, Predicts in feature space. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Hide parts of a video and train the model to predict what the hidden parts **mean** (their features), not their pixels.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Video clip or image** (input; Frames). A short video clip (an image is treated as a one-frame video).
2. **Tubelet embedding** (encoder, which reads the input; Space-time cubes → tokens). The video is cut into small cubes spanning space and time; each becomes a token.
3. **ViT encoder** (encoder, which reads the input; Up to 2B params). Produces dense features for every space-time patch.
4. **Dense features** (output; Per patch, per time step). The main product: features that capture where things are and how they move.
5. These parts run side by side:
   - **Probes / heads** (decoder or head; Depth, segmentation…). Small heads trained on frozen features for each task.
   - **Action-conditioned predictor** (decoder or head; Optional, for planning). Given features and a candidate action, predicts future features (the V-JEPA 2-AC idea).

With the layers named, the next section follows one use of the model through them.

## How it works

A video clip is cut into small space-time cubes (step 2). A large transformer turns them into features (step 3). During training, parts of the video are hidden and a predictor must guess the features of the hidden parts. After training you keep the encoder and add small heads, or an action-aware predictor for planning (step 5).

For robotics, the interesting part is the planning variant (V-JEPA 2-AC): give it the current scene and a goal image, and it searches for actions whose predicted result looks like the goal.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Version 2 learned only the big picture of a scene. Version 2.1 trains every patch, so its features also know exactly where things are and how they move.

It unifies image and video training, so one model serves both still images and clips.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It gives better per-pixel features from video than earlier video models, and Meta reports about 20% better grasp success. It is a strong base for robots that need to understand motion or plan by predicting outcomes.

Because it predicts in feature space rather than pixels, it is far cheaper than video-generating world models for the same planning job.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is a research model, not a ready tool. You must build heads or planners on top. It is large, and for simple frame-by-frame tasks such as detecting parts, a detector is cheaper and easier.

Planning with it is still slow compared with a trained policy, and it has mainly been shown on simple pick-and-place, not long tasks.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only so far. Meta FAIR and academic labs use it for robot planning and video-understanding experiments. Not used in production robots.

Meta has shown planning demos on real robot arms, but there are no reported product deployments.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DINOv3](03_dinov3.md) (Current · 2026). Self-supervised ViT backbone for images.
- [World foundation models](../../04_action-and-policies/04_architecture-overviews/03_world-foundation-models.md) (Upcoming). V-JEPA 2-AC is a latent world model.
- [4D point tracking](11_4d-point-tracking.md) (Upcoming). Also about how points move through time.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](05_yolo26.md) (Current · 2026). A supervised detector with fixed classes.
- [FoundationPose](07_foundationpose.md) (Current · 2026). A render-and-compare pose loop.
- [SAM 3D](02_sam-3d.md) (Current · 2026). Generates 3D shapes.

← [LingBot-Vision + LingBot-Depth 2.0](08_lingbot-vision-lingbot-depth-2-0.md) · [Intrinsic Vision Model](10_intrinsic-vision-model.md) →
