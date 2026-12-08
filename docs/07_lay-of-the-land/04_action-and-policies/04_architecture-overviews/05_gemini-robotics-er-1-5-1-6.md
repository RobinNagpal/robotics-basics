# Gemini Robotics-ER 1.5 / 1.6

This is the architecture overview of Gemini Robotics-ER 1.5 / 1.6, from the Action & Policies area. It is in the **Recent past** group. It was made by Google DeepMind, first released Sep 2025 / Apr 2026, and its job is: Embodied reasoning. It belongs to these families: Multimodal LLM, Closed weights, Reasoning + tool use, Turn-based. [Reasoning & planning models](../02_reasoning-and-planning-models.md) shows it beside the other models of its group.

Moved here from Vision: it uses camera images, but its main job is deciding what to do.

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

Earlier versions of Google's robot "brain": images and text in, points, plans and tool calls out, one request at a time.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Images** (input; Camera frames). One or more images (video in limited form).
   - **Instruction** (input; Text). The task or question.
2. **Multimodal tokeniser** (encoder, which reads the input; Pixels + words → tokens). Images become tokens next to words.
3. **Gemini transformer** (fusion, reasoning or generation; Flash-class, with thinking). Reasons about space and tasks; thinking budget is adjustable.
4. **Structured text + tools** (decoder or head; Points, boxes, plans; tool calls). Answers as text and calls tools. 1.6 added "agentic vision" (code execution) and instrument reading.
5. **Output** (output; Plan + coordinates). Guides the robot step by step.

Layer-level details are not published; this is the publicly described shape.

With the layers named, the next section follows one use of the model through them.

## How it works

Images and the instruction go into a large multimodal model (steps 2–3). It reasons and answers in text: points, boxes, a plan or tool calls (step 4). Each call is one request and one answer.

ER 1.5 shipped alongside the Gemini Robotics 1.5 VLA in a planner-plus-actor setup that ER 2 and Gemini Robotics 2 continue.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

ER 1.5 was the first broadly available robot reasoning model from Google. 1.6 added running code to inspect images and reading gauges and dials.

Version 1.6 added "agentic vision", where the model writes and runs code to zoom, crop and measure in images, which helped with reading instruments.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

It made language-driven planning and pointing easy through an API, and was used in real products such as instrument reading on Boston Dynamics' Spot.

It was the first widely available API for robot pointing and planning.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

It is turn-based, so the robot pauses to think. It is weaker on continuous video. ER 2 now does better on progress tracking, streaming and multi-robot tasks.

Turn-based requests made the robot pause between steps, and continuous monitoring was limited.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

ER 1.6 runs in Boston Dynamics' Orbit software, so Spot robots can read pressure gauges and other dials during facility inspections. Developers used ER 1.5 through the Gemini API for planning and pointing.

Existing integrations keep running, but Google now points new users to ER 2.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Gemini Robotics ER 2](01_gemini-robotics-er-2.md) (Current · 2026). Successor with the same layout.
- [Cosmos Reason 2](02_cosmos-reason-2.md) (Current · 2026). Same robot-reasoning role, open weights.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLOv8 / YOLO11](../../02_vision/03_architecture-overviews/16_yolov8-yolo11.md) (Recent past). Fast fixed-class detector.
- [DINOv2](../../02_vision/03_architecture-overviews/13_dinov2.md) (Recent past). Feature backbone.
- [DUSt3R / MASt3R](../../02_vision/03_architecture-overviews/17_dust3r-mast3r.md) (Recent past). 3D reconstruction.

← [3D-native robot perception](04_3d-native-robot-perception.md) · [π0.7](06_pi-0-7.md) →
