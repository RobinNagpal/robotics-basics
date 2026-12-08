# Cosmos Reason 2

This is the architecture overview of Cosmos Reason 2, from the Action & Policies area. It is in the **Current · 2026** group. It was made by NVIDIA, first released Jan 2026, and its job is: Open physical-reasoning VLM. It belongs to these families: Vision-language model, Open weights, Chain-of-thought reasoning. [Reasoning & planning models](../02_reasoning-and-planning-models.md) shows it beside the other models of its group.

Moved here from Vision: it uses camera images, but its main job is deciding what to do.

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

An open vision-language model (image reader + adapter + language model) trained to reason about the physical world.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Images / video** (input; Frames). What the robot sees.
   - **Question / task** (input; Text). What to reason about.
2. **Vision encoder** (encoder, which reads the input; ViT). Turns frames into visual tokens.
3. **Projector** (fusion, reasoning or generation; Visual → word space). A small adapter maps visual features into the language model's token space.
4. **Language model** (fusion, reasoning or generation; Long reasoning). A decoder-only LLM writes out its reasoning, then the answer.
5. **Output** (output; Reasoning + plan). Text answers, plans, or points/boxes written as text.

With the layers named, the next section follows one use of the model through them.

## How it works

An image reader turns frames into tokens (step 2). A small adapter maps them into the language model's space (step 3). The language model writes out its reasoning and then an answer or plan (step 4).

It comes in 2B and 8B sizes. The smaller one can run at the edge for video analytics; the larger one suits planning and data curation on a server.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It is an open model built and trained for physical tasks: robots, driving and everyday physics. Training adds reinforcement learning to improve reasoning.

Version 2 adds reading text in images (OCR) and 2D/3D point localisation, and can output robot trajectories as coordinates.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

You can run it on your own hardware and fine-tune it on your own robot data. That matters for factories with no cloud access or with private data. It is also useful for labelling and checking large sets of robot videos.

It is popular for curating and captioning large robot and driving video datasets, a job where running in your own data centre matters for cost and privacy.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Like other language models, its outputs are text, so positions are rough and it is slow for control. Hosted frontier models such as Gemini Robotics ER 2 are generally stronger on hard reasoning. You need a capable GPU to run it.

Open models usually trail the best closed models on the hardest reasoning. Expect to fine-tune it on your own tasks for good results.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Uber is exploring it to caption and search self-driving training video. Milestone Systems, VAST Data and Hitachi use Cosmos Reason for video analytics and safety. NVIDIA's own robotics team uses it to filter training data and as the reasoning part behind its GR00T robot models. Use on real robot arms is still early.

Encord supports it natively in its data platform, and NVIDIA announced availability on major clouds, which makes it easy to try on existing robot data.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Gemini Robotics ER 2](01_gemini-robotics-er-2.md) (Current · 2026). Same role; closed and hosted.
- [CLIP / SigLIP](../../02_vision/03_architecture-overviews/18_clip-siglip.md) (Recent past). Encoders of this kind form its vision side.
- [Gemini Robotics-ER 1.5 / 1.6](05_gemini-robotics-er-1-5-1-6.md) (Recent past). Same robot-reasoning role.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](../../02_vision/03_architecture-overviews/05_yolo26.md) (Current · 2026). Fast boxes-only detector.
- [Depth Anything 3](../../02_vision/03_architecture-overviews/04_depth-anything-3.md) (Current · 2026). Dense geometry prediction.
- [SAM 3D](../../02_vision/03_architecture-overviews/02_sam-3d.md) (Current · 2026). Generates 3D shapes.

← [Gemini Robotics ER 2](01_gemini-robotics-er-2.md) · [World foundation models](03_world-foundation-models.md) →
