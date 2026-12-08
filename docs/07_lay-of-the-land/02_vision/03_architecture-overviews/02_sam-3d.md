# SAM 3D

This is the architecture overview of SAM 3D, from the Vision area. It is in the **Current · 2026** group. It was made by Meta, first released Nov 2025, and its job is: Single-image 3D shape. It belongs to these families: Generative (flow matching), Transformer, Single image → 3D. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

A **generative** model: it imagines the full 3D object in two passes, rough shape first, then detail and colour.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Image** (input; One RGB photo). A single ordinary photo.
   - **Object mask** (input; Which object). A mask (often from SAM 3) saying which object to rebuild.
2. **Image + mask encoder** (encoder, which reads the input; Conditioning features). Reads the object and its surroundings into features that guide the generators.
3. **Geometry generator** (fusion, reasoning or generation; Coarse shape + pose). A flow-matching transformer starts from noise and shapes it step by step into a rough 3D volume (voxels), and also predicts where the object sits: position, rotation and scale.
4. **Detail & texture generator** (fusion, reasoning or generation; Refine surface + colour). A second generator adds fine surface detail and paints colour onto the coarse shape.
5. **3D decoders** (decoder or head; Mesh or Gaussians). Convert the internal 3D representation into a usable mesh or a set of 3D Gaussian splats.
6. **Output** (output; Textured 3D object + layout). A full 3D model, including sides the camera never saw.

With the layers named, the next section follows one use of the model through them.

## How it works

You give it one photo and a mask of the object. It first guesses a rough 3D shape and where the object sits (step 3). Then a second step adds surface detail and colour (step 4). The result is turned into a mesh you can load into a planner or simulator.

SAM 3 usually supplies the mask, so the two are used as a pair: SAM 3 finds the object, SAM 3D rebuilds it. A companion model, SAM 3D Body, does the same for people.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It is generative. It does not measure the hidden back side of the object; it imagines it, based on millions of objects it has seen. Older methods needed many photos from different angles, or a CAD file.

Training mixed synthetic 3D objects with real photos where people ranked or fixed generated shapes, which helped it work on real-world, cluttered photos rather than clean studio shots.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It gives a usable 3D model from a single shot in seconds, which used to need a turntable scan. That is handy for unknown items: you can quickly get a mesh for grasp planning, simulation, or FoundationPose.

It also gives the object's rough position, rotation and size in the scene, which is a useful first guess before a precise pose step.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

The hidden side is a guess, so sizes and fine details can be off. That is fine for rough grasp planning, but not for tight-fit assembly. It is also slow compared with a real depth camera, so it suits setup steps, not every frame.

Because it is generative, two runs can give slightly different shapes. For safety-critical contact or precise insertion, measure with a depth camera instead of trusting the imagined back side.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Powers "View in Room" on Facebook Marketplace, which lets buyers place a 3D version of a lamp or table in a photo of their room (still rolling out). In robotics it is mostly used in research, for making quick object meshes.

Meta also lets people try it in the Segment Anything Playground, and it has been used in research to make object meshes for simulation.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [World foundation models](../../04_action-and-policies/04_architecture-overviews/03_world-foundation-models.md) (Upcoming). Also generative (diffusion / flow models) that create content rather than label it.
- [DUSt3R / MASt3R](17_dust3r-mast3r.md) (Recent past). Same goal of 3D from images, but measures visible geometry instead of imagining hidden parts.
- [SAM 3](01_sam-3.md) (Current · 2026). Same family name; SAM 3 usually supplies the object mask that SAM 3D needs.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [FoundationPose](07_foundationpose.md) (Current · 2026). Measures pose precisely with render-and-compare; it consumes a 3D model rather than creating one.
- [YOLO26](05_yolo26.md) (Current · 2026). A small fast detector that outputs boxes only.
- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Only produces embeddings that match images and text.

← [SAM 3](01_sam-3.md) · [DINOv3](03_dinov3.md) →
