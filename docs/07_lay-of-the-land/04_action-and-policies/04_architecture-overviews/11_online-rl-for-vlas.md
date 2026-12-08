# Online RL for VLAs

This is the architecture overview of Online RL for VLAs, from the Action & Policies area. It is in the **Upcoming** group. It was made by Physical Intelligence, NVIDIA, others, first released 2025 → maturing, and its job is: Improve policies on the real robot. It belongs to these families: Reinforcement learning, Post-training, On-robot. [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) shows it beside the other models of its group.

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

Start from a VLA trained on demos, let it practise, reward success, and update it so it gets faster and more reliable.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Pretrained VLA** (input; From demos). The starting policy.
2. **Practice on robot / sim** (fusion, reasoning or generation; Attempts + rewards). The robot tries the task; successes and failures are scored.
3. **Policy update** (decoder or head; RL step). Updates the policy (or a small add-on) from the scored attempts.
4. **Output** (output; Improved policy). Higher success and speed on that task.

A training approach used with several models rather than a single model.

With the layers named, the next section follows one use of the model through them.

## How it works

Start from a VLA trained on demonstrations (step 1). Let the robot (or a simulator) practise the task, scoring each attempt (step 2).

Update the policy from those scored attempts (step 3). Repeat for a few hours until success and speed stop improving.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Reinforcement learning is now efficient enough to run on large VLAs with hours, not weeks, of robot time.

Methods include Physical Intelligence's Recap (π*0.6) and RL Token, and NVIDIA's RL post-training library in Isaac Lab 3.0.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

It pushes past the quality of human demonstrations, which matters for precise factory tasks like cable insertion.

MicroAGI uses RL-trained GR00T 2 to swap Ethernet cables with a robot arm.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Practice on a real robot needs safety measures and someone to reset scenes.

Gains are per task, so it does not replace general training.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Used by Physical Intelligence for its specialist models and by NVIDIA partners through Isaac Lab 3.0.

Mostly pilots on precise industrial tasks.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [π0.7](06_pi-0-7.md) (Current · 2026). π*0.6 and RL Token come from the same company.
- [GR00T 2](10_gr00t-2.md) (Upcoming). NVIDIA uses RL post-training with GR00T.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [MoveIt 2 classical planners](../../05_motion-planning-and-control/03_architecture-overviews/02_moveit-2-classical-planners.md) (Current · 2026). No learning at all.

← [GR00T 2](10_gr00t-2.md) · [π0 / π0.5](12_pi-0-pi-0-5.md) →
