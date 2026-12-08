# Depth Anything V2

This is the architecture overview of Depth Anything V2, from the Vision area. It is in the **Recent past** group. It was made by HKU / TikTok, first released Jun 2024, and its job is: Single-image depth. It belongs to these families: Vision Transformer, Single-image depth, Relative depth. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

One image in, one depth map out: a DINOv2 encoder plus a depth decoder.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Single image** (input; RGB). One photo.
2. **DINOv2 encoder** (encoder, which reads the input; ViT). Reads the image into multi-layer features.
3. **DPT decoder** (decoder or head; Reassemble to full res). Combines features from several layers into a full-resolution map.
4. **Output** (output; Relative depth). Which parts are nearer or farther (not exact metres unless fine-tuned).

With the layers named, the next section follows one use of the model through them.

## How it works

One photo goes into a DINOv2 encoder (step 2). A decoder rebuilds a full-resolution depth map from its features (step 3).

It shipped in several sizes, and the small ones run in real time on modest GPUs.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Its trick was the training: a teacher trained on clean synthetic data labelled about 62 million real photos, giving sharp and robust depth.

Its main lesson, train a teacher on clean synthetic data and then label real images, was reused by Depth Anything 3 and others.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It was fast, robust on everyday images, and easy to run. It is still fine for rough depth from one RGB camera when compute is tight.

Metric-depth fine-tuned versions were also released for indoor and outdoor scenes.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It gives relative depth (nearer or farther), not metres, unless fine-tuned. It works one image at a time with no camera pose. Depth Anything 3 replaces it for multi-view work.

Fine edges and thin objects were weaker than in newer models, and it had no notion of camera pose.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Widely used in apps, research and prototypes for quick depth from one image. Being replaced by Depth Anything 3 for multi-view work.

Still used in mobile and web apps where small model size matters.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Depth Anything 3](04_depth-anything-3.md) (Current · 2026). Successor, multi-view.
- [LingBot-Vision + LingBot-Depth 2.0](08_lingbot-vision-lingbot-depth-2-0.md) (Current · 2026). Similar encoder + depth decoder layout.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [SAM 3](01_sam-3.md) (Current · 2026). Object masks, not distance.
- [Gemini Robotics-ER 1.5 / 1.6](../../04_action-and-policies/04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md) (Recent past). Language reasoning.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Image–text embeddings.

← [DINOv2](13_dinov2.md) · [Grounding DINO / OWLv2](15_grounding-dino-owlv2.md) →
