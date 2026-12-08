# DINOv3

This is the architecture overview of DINOv3, from the Vision area. It is in the **Current · 2026** group. It was made by Meta, first released Aug 2025, and its job is: Vision backbone (features). It belongs to these families: Vision Transformer, Self-supervised, Backbone only. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

A big image reader with no task attached: image in, rich features out. It learned by having a student copy a teacher, with no labels.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Image** (input; Any resolution). An RGB image.
2. **Patch embedding** (encoder, which reads the input; 16×16 patches → tokens). The image is cut into small square patches; each becomes a token (a vector).
3. **Transformer blocks** (encoder, which reads the input; Self-attention, up to 7B). Stacked self-attention layers let every patch look at every other patch. Uses rotary position encoding (RoPE) and a few extra "register" tokens that soak up noise.
4. These parts run side by side:
   - **Global token** (output; One vector per image). A summary vector of the whole image, good for classification and retrieval.
   - **Patch features** (output; One vector per patch). A dense feature map; this is what makes DINOv3 good for segmentation, depth and matching.
5. **Your task head** (decoder or head; Small add-on you train). A light layer you add for your job: linear classifier, depth head, detector, or a robot policy input.

With the layers named, the next section follows one use of the model through them.

## How it works

The image is cut into small squares (step 2). A large transformer lets each square look at every other square (step 3). The output is one summary vector for the whole image and one feature vector per square (step 4). On its own it does nothing; you add a small head for your task (step 5).

Most people do not run the 7B model. They take a distilled version (ViT-S, B or L, or ConvNeXt), keep it frozen, and train only a small head, which takes hours instead of weeks.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Nothing new in the layers. The gain is in training: it learned from about 1.7 billion images with no labels, and an extra step called Gram anchoring keeps the per-square features sharp at high resolution.

Meta also showed the same recipe works on satellite images, with a separate DINOv3 trained on satellite data, which hints at how general the method is.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

Its per-pixel features are clearly better than DINOv2's, so depth, segmentation and matching heads built on it work better with less training data. It is a strong default backbone if you are building your own perception or policy model.

It is released under a licence that allows commercial use, so companies can build products on it, unlike some research backbones.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is not a ready tool. You must train a head, and the largest version is heavy, so in practice you use a distilled smaller one. It has no idea about words, so for "find the red cup" you need SAM 3 or a vision-language model.

For real-time use on small robot computers, even the smaller versions can be heavy at high resolution. Many teams still use DINOv2-based models because their tools already support them.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

The World Resources Institute uses it to analyse satellite images and detect tree loss and land-use change, to support forest restoration. NASA JPL has used DINOv2 (the previous version) in Mars exploration robot prototypes to run several vision tasks on little compute. In arm robotics it is mainly a backbone inside research models.

Because the licence allows commercial use, it is appearing as the backbone of new detection, depth and robot models from other groups.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DINOv2](13_dinov2.md) (Recent past). Same design and training recipe, smaller and older.
- [LingBot-Vision + LingBot-Depth 2.0](08_lingbot-vision-lingbot-depth-2-0.md) (Current · 2026). Also a self-supervised ViT backbone, but trained to focus on boundaries.
- [V-JEPA 2.1](09_v-jepa-2-1.md) (Current · 2026). Also a self-supervised ViT backbone, trained on video by prediction.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Trained by pairing images with text captions.
- [YOLO26](05_yolo26.md) (Current · 2026). A complete task model with a detection head built in.
- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). A full language model that reasons and answers.

← [SAM 3D](02_sam-3d.md) · [Depth Anything 3](04_depth-anything-3.md) →
