# Octo

This is the architecture overview of Octo, from the Action & Policies area. It is in the **Recent past** group. It was made by UC Berkeley et al., first released May 2024, and its job is: Open generalist policy. It belongs to these families: Transformer policy, Diffusion head, Open. [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) shows it beside the other models of its group.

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

A small transformer reads images, instruction or goal image, and a diffusion head outputs actions.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Images + task** (input; Text or goal image). Inputs.
2. **Tokenisers** (encoder, which reads the input; Images, text). Turn inputs into tokens.
3. **Transformer** (fusion, reasoning or generation; Small). Mixes tokens across time.
4. **Diffusion head** (decoder or head; Actions). Generates action chunks.
5. **Output** (output; Actions). Arm commands.

With the layers named, the next section follows one use of the model through them.

## How it works

Images and a task (text or goal image) are turned into tokens, mixed by a small transformer, and a diffusion head outputs actions.

It was designed to be fine-tuned quickly to new robots.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

A small, open generalist policy trained on hundreds of thousands of robot episodes.

Flexible inputs: language or goal images.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

Fast and light, good for low-compute setups and teaching.

Easy to fine-tune.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

No large language model inside, so it follows new instructions poorly.

Overtaken by larger VLAs.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research.

Largely replaced.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [Diffusion Policy & ACT](09_diffusion-policy-act.md) (Current · 2026). Same diffusion action idea.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [π0.7](06_pi-0-7.md) (Current · 2026). Large VLA with language understanding.

← [OpenVLA / OpenVLA-OFT](13_openvla-openvla-oft.md) · [GR00T N1 – N1.6](15_gr00t-n1-n1-6.md) →
