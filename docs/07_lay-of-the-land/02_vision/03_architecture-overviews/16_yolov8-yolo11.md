# YOLOv8 / YOLO11

This is the architecture overview of YOLOv8 / YOLO11, from the Vision area. It is in the **Recent past** group. It was made by Ultralytics, first released 2023 / 2024, and its job is: Real-time detection. It belongs to these families: Convolutional (CNN), Single-stage, Closed-set, Needs NMS. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Fast convolutional detectors that predict many overlapping boxes and then clean them up with NMS.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Image** (input; Camera frame). One frame.
2. **CNN backbone** (encoder, which reads the input; C2f / C3k2 blocks). Convolution blocks extract features at several scales.
3. **PAN neck** (fusion, reasoning or generation; Multi-scale fusion). Mixes fine and coarse features.
4. **Decoupled head** (decoder or head; Anchor-free + DFL). Separate branches for box and class; Distribution Focal Loss refines box edges.
5. **NMS** (decoder or head; Remove duplicates). Non-maximum suppression deletes overlapping boxes; adds variable delay in busy scenes.
6. **Output** (output; Detections). Boxes, masks or keypoints with classes.

With the layers named, the next section follows one use of the model through them.

## How it works

Same flow as YOLO26: convolution layers, a neck that mixes scales, and a head that predicts boxes. The extra step at the end, NMS, removes duplicate boxes (step 5).

The Ultralytics package made training, validation and export to almost any device a few commands, which drove adoption.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

They made training a custom detector very easy, with good tooling and export.

YOLO11 refined the blocks and cut parameters compared with YOLOv8 at similar accuracy.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

They were fast, reliable and well documented, and many working systems still run them. If yours works, there is no rush to change.

Mature tooling and many tutorials make it the safest choice when a team has little ML experience.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

NMS adds variable delay in crowded scenes, and export to some chips is clumsier. YOLO26 is faster on CPUs; RF-DETR is more accurate.

Same AGPL licence question as YOLO26 for commercial use.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Very widely deployed in industry for inspection, counting, sorting and safety cameras, and in many robot cells. Most of these systems are still running.

These models sit in many production systems today and will stay there for years.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [YOLO26](05_yolo26.md) (Current · 2026). Direct successor.
- [RF-DETR](06_rf-detr.md) (Current · 2026). Same job, transformer-based.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [SAM 3](01_sam-3.md) (Current · 2026). Open-vocabulary transformer.
- [DUSt3R / MASt3R](17_dust3r-mast3r.md) (Recent past). 3D reconstruction.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Embeddings only.

← [Grounding DINO / OWLv2](15_grounding-dino-owlv2.md) · [DUSt3R / MASt3R](17_dust3r-mast3r.md) →
