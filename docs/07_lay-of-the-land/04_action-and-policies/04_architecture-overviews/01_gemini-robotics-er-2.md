# Gemini Robotics ER 2

This is the architecture overview of Gemini Robotics ER 2, from the Action & Policies area. It is in the **Current · 2026** group. It was made by Google DeepMind, first released Jul 2026, and its job is: Embodied reasoning (VLM). It belongs to these families: Multimodal LLM, Closed weights, Reasoning + tool use, Streaming. [Reasoning & planning models](../02_reasoning-and-planning-models.md) shows it beside the other models of its group.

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

A large multimodal language model, tuned for robots, that answers in coordinates, plans and tool calls.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Camera images / video** (input; Live stream). Frames from one or more cameras, streamed continuously.
   - **Instruction** (input; Text or speech). E.g. "clear the table".
2. **Multimodal tokeniser** (encoder, which reads the input; Pixels + words → tokens). Images and video frames become tokens next to the words.
3. **Gemini transformer** (fusion, reasoning or generation; Reasoning with "thinking"). A large transformer reasons step by step about space, objects and task progress. The thinking budget can be raised for hard tasks or lowered for speed.
4. These parts run side by side:
   - **Structured text** (decoder or head; Points, boxes, plans). Answers written as text, e.g. JSON with 2D points, boxes, trajectories or a step list.
   - **Tool calls** (decoder or head; VLA, grasp model, APIs). Calls other systems to act: a vision-language-action model, a grasp planner, robot APIs or search.
5. **Output** (output; Plan + coordinates + actions). Orchestrates the robot through tools and checks progress.

Google has not published layer-level details. This shows the publicly described shape only.

With the layers named, the next section follows one use of the model through them.

## How it works

Camera frames and your instruction go into one large multimodal model (steps 2–3). It reasons step by step, then writes its answer as text: points, boxes, a plan, or a call to another tool such as a grasp model or an action model (step 4). It streams, so it can keep watching while the robot acts.

In a typical setup, ER 2 receives the user's request, breaks it into steps, and for each step calls a tool: the Gemini Robotics 2 VLA, a grasp model or a robot API. It then watches the video to check the step worked before moving on.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Compared with ER 1.6, it follows video continuously, tracks task progress, finds key moments, and coordinates several robots. It is meant to be the robot's planner, not its eyes for fine detail.

It is built on Gemini 3.5 Flash with a long context window, and Google reports it is its safest robotics model on safety-instruction-following and human-proximity benchmarks.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It handles open-ended tasks in plain language, such as "clear the table", which no detector can. It checks whether each step succeeded and retries. It can also stop the robot when a person comes close.

It reads gauges, labels and screens, finds things by description, and explains what it is doing in plain language, which helps operators trust and correct it.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It runs in Google's cloud with closed weights, so you depend on network and API costs. Points written as text are less exact than SAM 3 masks or FoundationPose poses. It is too slow for tight control loops, so it always needs faster models underneath.

Every call costs money and time, so it should not sit inside fast control loops. Its spatial answers are approximate and should be refined by precise models.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Boston Dynamics used the earlier ER 1.6 in Spot's Orbit software to read gauges on industrial inspection rounds. Google's ER 2 demos run on Spot, Apptronik's Apollo humanoid and Franka arms. Open to developers through the Gemini API, but deployments are mostly pilots.

ER 2 is available on Google AI Studio and in private preview for enterprises, so developers can build with it now.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Cosmos Reason 2](02_cosmos-reason-2.md) (Current · 2026). Same role and layout, with open weights.
- [Gemini Robotics-ER 1.5 / 1.6](05_gemini-robotics-er-1-5-1-6.md) (Recent past). Earlier, turn-based versions.
- [3D-native robot perception](04_3d-native-robot-perception.md) (Upcoming). Also a VLM-based robot brain.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](../../02_vision/03_architecture-overviews/05_yolo26.md) (Current · 2026). Small, fast, closed-set detector.
- [DINOv3](../../02_vision/03_architecture-overviews/03_dinov3.md) (Current · 2026). A feature backbone with no reasoning.
- [FoundationPose](../../02_vision/03_architecture-overviews/07_foundationpose.md) (Current · 2026). Precise geometric pose loop.

← [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) · [Cosmos Reason 2](02_cosmos-reason-2.md) →
