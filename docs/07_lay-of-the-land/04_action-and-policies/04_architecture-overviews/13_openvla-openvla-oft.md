# OpenVLA / OpenVLA-OFT

This is the architecture overview of OpenVLA / OpenVLA-OFT, from the Action & Policies area. It is in the **Recent past** group. It was made by Stanford et al., first released Jun 2024 / Feb 2025, and its job is: Open VLA. It belongs to these families: Vision-language-action, Open, Token actions. [Robot policy models (VLAs)](../03_robot-policy-models-vlas.md) shows it beside the other models of its group.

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

A language model with two vision encoders that writes actions as tokens; OFT replaced token decoding with faster continuous outputs.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. **Image + instruction** (input; One view). Camera image and task.
2. **DINOv2 + SigLIP** (encoder, which reads the input; Vision encoders). Two image encoders combined.
3. **Language model (7B)** (fusion, reasoning or generation; Reasoning). Processes vision and text.
4. **Action output** (decoder or head; Tokens → (OFT) continuous). Original: actions as discrete tokens. OFT: parallel continuous actions.
5. **Output** (output; Arm actions). End-effector commands.

With the layers named, the next section follows one use of the model through them.

## How it works

An image and an instruction go in. Two vision encoders (DINOv2, SigLIP) feed a 7B language model, which originally wrote actions as text-like tokens.

OFT changed the output to continuous actions predicted in parallel, making it much faster.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It was the first popular fully open VLA, trained on the large Open X-Embodiment dataset.

It made VLA research accessible to university labs.

The next section says why it was useful.

## Why it was useful

What is new says what changed. This section says what that change is good for.

Easy to study and fine-tune, with lots of tutorials.

Still a common teaching baseline.

The next section says why it was replaced.

## Why it was replaced

Every model has limits as well as strengths, and this section names them.

Token-based actions were slow and coarse until OFT. Newer open VLAs (π0.5, GR00T N1.7) perform better.

At 7B, it is heavy for on-robot use.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Mostly research**.

Research and teaching.

Largely replaced by newer open VLAs.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [π0 / π0.5](12_pi-0-pi-0-5.md) (Recent past). Open VLA.
- [DINOv2](../../02_vision/03_architecture-overviews/13_dinov2.md) (Recent past). One of its vision encoders.
- [CLIP / SigLIP](../../02_vision/03_architecture-overviews/18_clip-siglip.md) (Recent past). The other.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [Diffusion Policy & ACT](09_diffusion-policy-act.md) (Current · 2026). No language model.

← [π0 / π0.5](12_pi-0-pi-0-5.md) · [Octo](14_octo.md) →
