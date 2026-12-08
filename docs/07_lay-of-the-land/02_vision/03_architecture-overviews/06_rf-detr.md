# RF-DETR

This is the architecture overview of RF-DETR, from the Vision area. It is in the **Current · 2026** group. It was made by Roboflow, first released Mar 2025 (ICLR 2026), and its job is: Real-time detection. It belongs to these families: Detection Transformer, Pretrained ViT backbone, Closed-set after fine-tuning, NMS-free. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

A pretrained ViT reads the image, and a small set of "object queries" each claim one object.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Image** (input; Camera frame). One frame.
2. **DINOv2 backbone** (encoder, which reads the input; ViT, windowed attention). A self-supervised ViT. Most layers use local windows for speed; a few use global attention for context.
3. **Multi-scale projector** (fusion, reasoning or generation; Features at a few sizes). Turns the ViT output into feature maps at several resolutions.
4. **DETR decoder** (decoder or head; Object queries). Learned queries use deformable cross-attention to look at likely spots; each claims one object.
5. **Heads** (decoder or head; Box, class, mask). Small heads turn each query into a box, class and optional mask.
6. **Output** (output; Final detections). No NMS needed.

With the layers named, the next section follows one use of the model through them.

## How it works

A pretrained image transformer (DINOv2) reads the image (step 2). Its features are resized to a few scales (step 3). A small set of learned "object queries" each look at likely spots and claim one object (step 4). Each query becomes a box, a class and an optional mask.

You usually fine-tune it on your own labelled images in the Roboflow platform or with the open code, then export it for deployment.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It brings a strong pretrained backbone into a real-time detector. Because each object is matched to exactly one query during training, it never needs the duplicate-removal step.

Weight-sharing architecture search trains many sizes at once, so you can pick the one that fits your device without retraining from scratch.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It beats YOLO26 on accuracy and transfers better to new kinds of images, so it does well when you only have a small labelled dataset of your own parts. Most sizes are Apache 2.0, which is easy for commercial use.

Because of the DINOv2 backbone, it copes better than CNN detectors with unusual lighting, textures and viewpoints, which are common in factories.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

The largest sizes are slower than the smallest YOLOs, and transformer models can be fussier to run on some edge chips. Like YOLO, its classes are fixed after training. It gives no depth or pose.

Its training and export tooling is younger than Ultralytics', and some edge chips run transformers less efficiently than CNNs.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Used by teams that train custom detectors on the Roboflow platform, across manufacturing, logistics and agriculture. It is newer than YOLO, so its install base is smaller.

It is available both on the Roboflow platform and as open code, which makes it easy to adopt for custom detectors.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [YOLO26](05_yolo26.md) (Current · 2026). Same job and also NMS-free, but convolutional.
- [DINOv2](13_dinov2.md) (Recent past). Its backbone.
- [SAM 3](01_sam-3.md) (Current · 2026). Shares the DETR object-query idea, but with prompts.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [FoundationPose](07_foundationpose.md) (Current · 2026). A render-and-compare pose estimator.
- [V-JEPA 2.1](09_v-jepa-2-1.md) (Current · 2026). A video representation model with no detection head.
- [Cosmos Reason 2](../../04_action-and-policies/04_architecture-overviews/02_cosmos-reason-2.md) (Current · 2026). A language model.

← [YOLO26](05_yolo26.md) · [FoundationPose](07_foundationpose.md) →
