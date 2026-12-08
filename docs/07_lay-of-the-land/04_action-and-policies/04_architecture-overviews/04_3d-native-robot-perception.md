# 3D-native robot perception

This is the architecture overview of 3D-native robot perception, from the Action & Policies area. It is in the **Upcoming** group. It was made by e.g. SPEAR-1 (INSAIT), first released CVPR 2026, and its job is: 3D-aware foundation models. It belongs to these families: VLM-based robot model, 3D-aware training, Action output. [Reasoning & planning models](../02_reasoning-and-planning-models.md) shows it beside the other models of its group.

Moved here from Vision: it uses camera images, but its main job is deciding what to do.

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

A robot foundation model whose vision-language core is first taught to reason in 3D, then given an action module.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Images** (input; Robot cameras). What the robot sees.
   - **Instruction** (input; Text). The task.
2. **VLM backbone** (encoder, which reads the input; Vision + language). A standard vision-language model reads images and text.
3. **3D-aware training** (fusion, reasoning or generation; Learn 3D coordinates). Extra training on 3D-annotated, non-robot images teaches the VLM to reason about 3D positions, not just 2D.
4. **Action module** (decoder or head; Robot actions). Generates arm movements from the 3D-aware features.
5. **Output** (output; Arm actions). Motor commands for the task.

Shown at the level described in the SPEAR-1 paper summary (CVPR 2026); details vary across research groups.

With the layers named, the next section follows one use of the model through them.

## How it works

A vision-language model reads images and the task (step 2). It gets extra training to reason about 3D positions (step 3). An action module then turns that into arm movements (step 4).

SPEAR-1 trains the vision-language model on 3D-annotated, non-robot images to predict where things are in 3D, then adds an action part trained on robot data.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Most robot models start from vision-language models trained on flat internet photos. This approach adds a 3D understanding step before learning actions.

It targets the main weakness of internet-trained models: they see flat pictures, while robots act in 3D.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

The aim is robots that transfer better to new rooms, objects and robot bodies, with less robot-specific data.

Better 3D understanding could cut the robot data needed to learn new tasks, the most expensive part of robot learning.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It is still research, with few open, tested releases. Results on real robots at scale are still limited. For now it is something to track, not to build on.

Results are from research papers; it is not a product and not easy to reproduce outside the lab.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research only (for example SPEAR-1, CVPR 2026). Not used in products yet.

Watch for open releases and results on standard benchmarks before planning around it.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Gemini Robotics ER 2](01_gemini-robotics-er-2.md) (Current · 2026). VLM-based robot brain.
- [Cosmos Reason 2](02_cosmos-reason-2.md) (Current · 2026). Same encoder + LLM base pattern.
- [Depth Anything 3](../../02_vision/03_architecture-overviews/04_depth-anything-3.md) (Current · 2026). Shares the focus on 3D geometry.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](../../02_vision/03_architecture-overviews/05_yolo26.md) (Current · 2026). Small 2D detector.
- [DINOv2](../../02_vision/03_architecture-overviews/13_dinov2.md) (Recent past). Backbone only, no reasoning or actions.
- [CLIP / SigLIP](../../02_vision/03_architecture-overviews/18_clip-siglip.md) (Recent past). 2D image–text matching only.

← [World foundation models](03_world-foundation-models.md) · [Gemini Robotics-ER 1.5 / 1.6](05_gemini-robotics-er-1-5-1-6.md) →
