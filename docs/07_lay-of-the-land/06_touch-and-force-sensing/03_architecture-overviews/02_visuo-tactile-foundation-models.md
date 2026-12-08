# Visuo-tactile foundation models

This is the architecture overview of Visuo-tactile foundation models, from the Touch & Force Sensing area. It is in the **Upcoming** group. It was made by e.g. Meta Sparsh, first released 2024 → maturing, and its job is: Vision + touch. It belongs to these families: Self-supervised ViT, Touch sensors, Multimodal (vision + touch). [Touch models](../02_touch-models.md) shows it beside the other models of its group.

Moved here from Vision: it uses camera images, but its main job is reading touch sensors.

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

Use the same backbone recipes as vision models, but trained on images from touch sensors pressed against objects.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Tactile images** (input; GelSight / DIGIT). Camera-based touch sensors that image a soft gel as it presses on an object.
   - **Camera images** (input; Normal vision). The regular robot camera view.
2. These parts run side by side:
   - **Tactile encoder** (encoder, which reads the input; Self-supervised ViT). Trained on unlabelled touch data with MAE, DINO or JEPA-style objectives.
   - **Vision encoder** (encoder, which reads the input; E.g. DINO-style). A standard image backbone.
3. **Fusion** (fusion, reasoning or generation; Combine touch + sight). Merges contact information with visual features (still an active research area).
4. **Task heads** (decoder or head; Force, slip, contact pose). Small heads for each touch task.
5. **Output** (output; Contact signals). Force, slip warnings and contact shape for control.

Based on Meta Sparsh-style encoders; joint vision-touch models are still early.

With the layers named, the next section follows one use of the model through them.

## How it works

Images from touch sensors, which film a soft gel pressed on an object, go into a self-supervised encoder (step 2). That can be combined with normal camera features (step 3), and small heads read out force, slip or contact shape (step 4).

Meta's Sparsh trained one encoder on several camera-based tactile sensors, so the same features work for force estimation, slip and grasp stability.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

The layers are standard; what is new is training them on large amounts of unlabelled touch data, so one encoder works across many touch tasks.

The main step was showing that self-supervised training on unlabelled touch data gives features that work across tasks.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

Touch fills the gap when the gripper hides the object from the camera. It helps with in-hand rotation, slip detection and handling fragile items.

Combined with vision, touch can make grasps far more reliable on soft, slippery or fragile objects.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Touch sensors are not standard; they differ a lot and wear out. Joint vision-touch models are early, and most arms in use today have no touch sensors at all.

Camera-based touch sensors are fragile and different from one another; Touch & Force covers newer models such as LingBot-Touch that work across sensor types.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Mostly research labs. Touch sensors such as GelSight and DIGIT are sold, but foundation models on top of them are not yet in common production use.

Meta released Sparsh openly along with its Digit 360 tactile fingertip research.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DINOv3](../../02_vision/03_architecture-overviews/03_dinov3.md) (Current · 2026). Same self-supervised ViT recipe.
- [V-JEPA 2.1](../../02_vision/03_architecture-overviews/09_v-jepa-2-1.md) (Current · 2026). JEPA-style training is one option.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). High-level language reasoning.
- [YOLO26](../../02_vision/03_architecture-overviews/05_yolo26.md) (Current · 2026). Visual detection only.
- [SAM 3D](../../02_vision/03_architecture-overviews/02_sam-3d.md) (Current · 2026). Generative 3D from photos.

← [Force-torque contact & collision detection](01_force-torque-contact-collision-detection.md) · [LingBot-Touch](03_lingbot-touch.md) →
