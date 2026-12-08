# CLIP / SigLIP

This is the architecture overview of CLIP / SigLIP, from the Vision area. It is in the **Recent past** group. It was made by OpenAI / Google, first released 2021 / 2023, and its job is: Image–text embeddings. It belongs to these families: Two-tower, Image–text contrastive, Encoder only. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Two encoders, one for images and one for text, trained so matching pairs land close together.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Image** (input; RGB). A picture.
   - **Text** (input; Caption / label). Words.
2. These parts run side by side:
   - **Image encoder** (encoder, which reads the input; ViT). Image → one vector (plus patch features).
   - **Text encoder** (encoder, which reads the input; Transformer). Text → one vector.
3. **Shared embedding space** (fusion, reasoning or generation; Compare vectors). Image and text vectors live in the same space and are compared by similarity.
4. **Output** (output; Similarity scores). Which text matches which image; or the image features alone feed a larger model.

With the layers named, the next section follows one use of the model through them.

## How it works

An image reader and a text reader turn their inputs into vectors in the same space (step 2). Matching image–text pairs end up close together, so you can score how well a caption fits an image (step 3).

Robots mainly used them inside larger models: as the "eyes" of vision-language models and VLAs, or to match camera views to text labels.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It linked images and language at scale, which made zero-shot labels and modern vision-language models possible.

SigLIP's sigmoid loss made training cheaper and scaling easier, which is why many 2024–25 models chose it over CLIP.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It is simple and fast, good for search and rough labelling. It was the vision part of early robot models such as OpenVLA and π0.

Fast zero-shot labelling: compare an image with a list of text labels and pick the closest.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It is good at "what is this", weak at "exactly where". That hurts robots that need positions. Newer encoders such as SigLIP 2 and Perception Encoder, and spatial backbones like DINOv3, now do better.

Weak at counting, small details and precise location, all of which matter for manipulation.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Used in image search and content tagging at large scale, and as the vision part of many vision-language models and early robot models such as OpenVLA and π0.

Still the vision side of many deployed vision-language systems; newer encoders are taking over in new models.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Cosmos Reason 2](../../04_action-and-policies/04_architecture-overviews/02_cosmos-reason-2.md) (Current · 2026). VLMs like it use this kind of encoder as their vision side.
- [Grounding DINO / OWLv2](15_grounding-dino-owlv2.md) (Recent past). OWLv2 is built on a CLIP-style encoder.
- [DINOv2](13_dinov2.md) (Recent past). Also an encoder-only backbone, but trained without text.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [FoundationPose](07_foundationpose.md) (Current · 2026). Precise geometric pose.
- [Depth Anything V2](14_depth-anything-v2.md) (Recent past). Dense geometry.
- [YOLOv8 / YOLO11](16_yolov8-yolo11.md) (Recent past). Detector with boxes.

← [DUSt3R / MASt3R](17_dust3r-mast3r.md) · [Vision techniques & pipelines for robot arms](../04_vision-techniques-and-pipelines-for-robot-arms.md) →
