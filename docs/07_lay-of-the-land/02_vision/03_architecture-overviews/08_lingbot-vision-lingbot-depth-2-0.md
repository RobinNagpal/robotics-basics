# LingBot-Vision + LingBot-Depth 2.0

This is the architecture overview of LingBot-Vision + LingBot-Depth 2.0, from the Vision area. It is in the **Current · 2026** group. It was made by Robbyant (Ant Group), first released Jul 2026, and its job is: Spatial backbone + depth repair. It belongs to these families: Vision Transformer, Self-supervised (boundary-focused), Depth completion. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

A backbone trained to care about edges, plus a depth model that treats missing depth as a fill-in-the-blank puzzle.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **RGB image** (input; Colour). The colour image.
   - **Raw sensor depth** (input; With holes). Depth from the RGB-D camera, often missing on glass, mirrors and shiny metal.
2. **RGB + depth tokens** (encoder, which reads the input; Both cut into patches). Both images become tokens; patches with missing depth are treated as masked.
3. **LingBot-Vision encoder** (encoder, which reads the input; Edge-aware ViT). The self-supervised backbone (sizes S/B/L/G) that keeps sharp boundaries and depth jumps.
4. **Joint attention** (fusion, reasoning or generation; Colour fills depth gaps). Colour and depth tokens attend to each other, so colour cues (edges, texture, context) fill in missing depth.
5. **Depth decoder** (decoder or head; Full-res metric depth). Upsamples back to a dense, metric depth map.
6. **Output** (output; Clean, complete depth). Depth with holes filled and sharp object edges.

With the layers named, the next section follows one use of the model through them.

## How it works

The colour image and the camera's depth image are both cut into squares (step 2). Squares where depth is missing are treated as blanks to fill in. An edge-aware image transformer reads everything (step 3), colour and depth help each other (step 4), and a decoder outputs a full, clean depth map (step 5).

In practice you run it right after the depth camera, before any grasp or pose model, so everything downstream gets clean depth.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Two things are new. The backbone is trained to care about edges and depth jumps, not just what things are. And the depth model fixes the sensor's depth instead of guessing depth from colour alone.

The first LingBot-Depth used a DINOv2 backbone; version 2.0 switches to LingBot-Vision, which is where much of the error reduction comes from.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It fills holes on glass, mirrors and shiny metal, where normal depth cameras fail. It roughly halves error compared with its first version in hard indoor scenes, and its backbone matches DINOv3 on depth with far fewer parameters.

It runs as a drop-in fix for existing RGB-D cameras, so you do not need new hardware to handle glass and shiny parts.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is new, with a small user base and few third-party tests. It assumes you already have a depth camera; with RGB only, Depth Anything 3 is the better pick. It does not find or name objects.

Its gains are biggest on hard surfaces; on matte, well-lit objects a good depth camera is already fine and the extra step adds latency.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Orbbec, a major depth-camera maker, certified LingBot-Depth 2.0, put a custom version in its RGB-D data-collection device, and plans a camera with it built in. Very new, so real deployments are just starting.

The code is open under Apache 2.0, so robot teams can try it on their own cameras today.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [DINOv3](03_dinov3.md) (Current · 2026). Same kind of self-supervised ViT backbone.
- [Depth Anything 3](04_depth-anything-3.md) (Current · 2026). Also produces dense depth, from colour only.
- [Depth Anything V2](14_depth-anything-v2.md) (Recent past). Similar encoder + depth decoder layout.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [SAM 3](01_sam-3.md) (Current · 2026). Object finding and masks.
- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). Language reasoning.
- [YOLO26](05_yolo26.md) (Current · 2026). Fast boxes-only detector.

← [FoundationPose](07_foundationpose.md) · [V-JEPA 2.1](09_v-jepa-2-1.md) →
