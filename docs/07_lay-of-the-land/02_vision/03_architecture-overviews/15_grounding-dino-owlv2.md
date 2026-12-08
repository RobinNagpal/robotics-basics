# Grounding DINO / OWLv2

This is the architecture overview of Grounding DINO / OWLv2, from the Vision area. It is in the **Recent past** group. It was made by IDEA / Google, first released 2023–2024, and its job is: Open-vocabulary detection. It belongs to these families: Detection Transformer, Text-prompted, Boxes only. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Type what you want and get boxes: image and text are read separately, mixed, and decoded into matching boxes.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Image** (input; RGB). The scene.
   - **Text prompt** (input; "blue cup"). What to find.
2. These parts run side by side:
   - **Image backbone** (encoder, which reads the input; Swin transformer). Reads the image into features.
   - **Text backbone** (encoder, which reads the input; BERT-style). Reads the words into features.
3. **Feature enhancer** (fusion, reasoning or generation; Image ↔ text cross-attention). Image and text features exchange information.
4. **Query selection** (fusion, reasoning or generation; Pick likely regions). Chooses starting object queries from regions that match the text.
5. **Cross-modality decoder** (decoder or head; Queries → boxes). Refines queries using both image and text into boxes.
6. **Output** (output; Boxes + matched words). Each box linked to the phrase it matches. Masks need a second model like SAM.

Diagram shows Grounding DINO. OWLv2 is simpler: a CLIP-style ViT puts a small box head on every patch and uses text embeddings as the classifier.

With the layers named, the next section follows one use of the model through them.

## How it works

The image and the text go into separate readers (step 2). They are mixed so the image features know what to look for (step 3). The decoder then outputs boxes, each tied to a word in the prompt (step 5). For outlines you pass the boxes to SAM.

Typical use: type the class names, get boxes, pass them to SAM for masks. Tools such as Autodistill used it to label datasets automatically.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It was the first widely used way to detect anything from a typed phrase, without retraining.

Grounding DINO 1.5 and DINO-X later improved accuracy and speed, and OWLv2 scaled up training with self-labelled web images.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It made "pick up the blue cup" possible with off-the-shelf parts. Grounded-SAM became a common robot pipeline.

It let teams try new object types in minutes instead of collecting and labelling data first.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It gives boxes only, so you need a second model for masks, which is slow. It often misses or confuses objects in clutter. SAM 3 now does the whole job in one model, more accurately.

Struggled with small, rare or similar-looking parts, and the two-model pipeline added latency.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Common in auto-labelling tools: you type the classes and it draws boxes to bootstrap a dataset. Also used in many research robot demos as part of "Grounded-SAM".

Many existing auto-labelling pipelines still run it, though new ones increasingly use SAM 3.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [SAM 3](01_sam-3.md) (Current · 2026). Successor that does text-to-mask in one model.
- [RF-DETR](06_rf-detr.md) (Current · 2026). Same DETR decoder family.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). OWLv2 is built on a CLIP-style encoder.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Depth Anything V2](14_depth-anything-v2.md) (Recent past). Geometry, not objects.
- [FoundationPose](07_foundationpose.md) (Current · 2026). Render-and-compare pose.
- [YOLOv8 / YOLO11](16_yolov8-yolo11.md) (Recent past). CNN, fixed classes.

← [Depth Anything V2](14_depth-anything-v2.md) · [YOLOv8 / YOLO11](16_yolov8-yolo11.md) →
