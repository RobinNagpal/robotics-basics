# Task-oriented grasping with VLMs

This is the architecture overview of Task-oriented grasping with VLMs, from the Grasping area. It is in the **Upcoming** group. It was made by Various labs, first released 2024 → maturing, and its job is: Grasp that suits the task. It belongs to these families: VLM + grasp model, Language in, Task-aware. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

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

Ask a vision-language model which part to hold for this task, then let a grasp model find a stable grip on that part.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Image** (input; Scene). Camera view.
   - **Task** (input; Text). For example "hand me the knife".
2. **VLM** (fusion, reasoning or generation; Which part to hold). Points at or masks the right region of the object.
3. **Grasp model** (decoder or head; Stable grip there). A geometric grasp model is restricted to that region.
4. **Output** (output; Task-appropriate grasp). A grip that suits the next action.

A family of research methods; designs vary.

With the layers named, the next section follows one use of the model through them.

## How it works

A camera image and a task ("hand me the knife") go to a vision-language model, which points at or outlines the right part of the object (step 2).

A normal grasp model then finds a stable grip, but only on that part (step 3).

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It adds meaning to grasping: the right grip depends on what happens next, not only on what holds.

It reuses general-purpose VLMs instead of training a special grasp model per task.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

It matters for tool use, handovers to people and home robots, where how you hold something changes what you can do with it.

It can reuse a reasoning model the robot already runs, such as Gemini Robotics ER 2.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

VLM pointing can be wrong or slow, and errors stack with grasp errors.

There is no standard benchmark yet, so it is hard to compare methods.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research and pilots, mainly in home-robot and assistive work.

No standard product yet.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). A reasoning model that can do the pointing step.
- [GraspGen-X](01_graspgen-x.md) (Current · 2026). The geometric grasp step.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [AnyGrasp](02_anygrasp.md) (Current · 2026). Purely geometric; ignores the task.

← [Grasp-MPC](04_grasp-mpc.md) · [Contact-GraspNet](06_contact-graspnet.md) →
