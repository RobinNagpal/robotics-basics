# Gemini Robotics 2

This is the architecture overview of Gemini Robotics 2, from the Action & Policies area. It is in the **Current · 2026** group. It was made by Google DeepMind, first released Jul 2026, and its job is: VLA (+ On-Device 2). It belongs to these families: Vision-language-action, Closed weights, Cloud + on-device. [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) shows it beside the other models of its group.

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

A Gemini-based VLA turns plans and camera views into motor commands; a small on-device version runs locally.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Camera images** (input; Robot views). What the robot sees.
   - **Instruction / plan** (input; From user or ER 2). Often the next step from Gemini Robotics ER 2.
2. **Gemini VLA backbone** (encoder, which reads the input; Vision + language). Large model that understands the scene and instruction.
3. **Action decoder** (decoder or head; Motor commands). Turns the backbone output into joint commands for arms, hands or a whole humanoid.
4. **Output** (output; Motor commands). Low-level control for the robot.

Layer details are not published. On-Device 2 is a smaller model reported to be built on Gemma.

With the layers named, the next section follows one use of the model through them.

## How it works

Camera views and an instruction, often the next step from Gemini Robotics ER 2, go into a large Gemini-based VLA (step 2). An action decoder turns that into motor commands for arms, hands or a full humanoid (step 3).

Gemini Robotics On-Device 2 is a smaller version that runs on the robot's own computer with no cloud connection.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It extends from upper-body tabletop control (1.5) to whole-body control, with more hand types.

On-Device 2 can adapt to a brand-new robot with under 200 examples, a few hours of data.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

Paired with ER 2 it forms a full stack: reasoning on top, acting below. That makes long, multi-step tasks practical.

The on-device version helps where networks are unreliable or latency must be low.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Access is early-access only and weights are closed, so you cannot inspect or freely fine-tune it.

Google does not claim dexterity or balance are solved, and there are few independent results yet.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Available to early-access partners; On-Device 2 through a trusted tester programme.

Demos include Apptronik's Apollo humanoid and bi-arm systems; no broad production use yet.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [π0.7](06_pi-0-7.md) (Current · 2026). Generalist VLA.
- [GR00T N1.7](08_gr00t-n1-7.md) (Current · 2026). Open alternative.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Gemini Robotics ER 2](01_gemini-robotics-er-2.md) (Current · 2026). Its planning partner; does not drive motors.
- [Diffusion Policy & ACT](09_diffusion-policy-act.md) (Current · 2026). Small single-task policy.

← [π0.7](06_pi-0-7.md) · [GR00T N1.7](08_gr00t-n1-7.md) →
