# Diffusion Policy & ACT

This is the architecture overview of Diffusion Policy & ACT, from the Action & Policies area. It is in the **Current · 2026** group. It was made by Columbia / Stanford (TRI, ALOHA), first released 2023, still workhorses, and its job is: Single-task imitation learning. It belongs to these families: Imitation learning, Small models, Single task. [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) shows it beside the other models of its group.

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

Learn one task from your own demonstrations: images and joint states in, short sequences of actions out.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Camera images** (input; 1–3 views). Wrist and scene cameras.
   - **Robot state** (input; Joints). Current joint positions.
2. **Image encoder** (encoder, which reads the input; Small CNN / ViT). Turns each image into features.
3. **Action generator** (decoder or head; Denoising or transformer). Diffusion Policy denoises an action sequence; ACT predicts an action chunk with a transformer.
4. **Output** (output; Action chunk). The next 10–100 steps of motion.

With the layers named, the next section follows one use of the model through them.

## How it works

You record tens to hundreds of demonstrations of one task. Images and joint positions go in (step 1), a small image encoder extracts features (step 2), and an action generator outputs the next chunk of motion (step 3).

Diffusion Policy creates the action sequence by denoising random noise; ACT predicts it directly with a transformer.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

In 2023, predicting chunks of actions instead of one step at a time made imitation learning far smoother and more reliable.

Low-cost bimanual setups (ALOHA) plus ACT showed fine skills could be learned from about 50 demos.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

They train in hours on one GPU and run fast. For a single, repeated task they are often more reliable than a big generalist.

They are the default policies in Hugging Face LeRobot, with huge community support.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

No language and no general knowledge: a new task means new demos and retraining.

They are sensitive to changes in lighting, camera position or objects not seen in demos.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

The default policies in Hugging Face LeRobot, used by a large community of low-cost arm builders.

Used by research labs and companies for single-task pilots; Toyota Research Institute's robot learning work builds on diffusion policy.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Octo](14_octo.md) (Recent past). Also a diffusion action head, but pretrained on many robots.
- [GR00T N1.7](08_gr00t-n1-7.md) (Current · 2026). Uses a diffusion action head too.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [π0.7](06_pi-0-7.md) (Current · 2026). Large generalist with language.
- [cuRoboV2 / cuMotion](../../05_motion-planning-and-control/03_architecture-overviews/01_curobov2-cumotion.md) (Current · 2026). Planned, not learned from demos.

← [GR00T N1.7](08_gr00t-n1-7.md) · [GR00T 2](10_gr00t-2.md) →
