# GraspGen-X

This is the architecture overview of GraspGen-X, from the Grasping area. It is in the **Current · 2026** group. It was made by NVIDIA, first released Jun 2026 (CVPR 2026), and its job is: 6-DoF grasp generation, any gripper. It belongs to these families: Diffusion (generative), Transformer, Point cloud in, Cross-gripper. [Grasp models](../02_grasp-models.md) shows it beside the other models of its group.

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

Generate many candidate grips with a diffusion model, then score them and keep the best. The gripper's shape is an input, so one model fits many grippers.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Object point cloud** (input; From depth + mask). The object's 3D points, usually cut out with a vision model.
   - **Gripper description** (input; Shape / swept volume). A representation of the gripper derived from the space it sweeps when closing.
2. These parts run side by side:
   - **Point cloud encoder** (encoder, which reads the input; 3D features). Turns the object points into features.
   - **Gripper encoder** (encoder, which reads the input; Gripper features). Turns the gripper description into features, so the model knows what hand it is planning for.
3. **Diffusion grasp generator** (fusion, reasoning or generation; Denoise into poses). A diffusion transformer starts from random poses and refines them into grasps that fit the object and gripper.
4. **Grasp scorer** (decoder or head; Rank candidates). A discriminator scores each grasp; trained on the generator's own samples so it catches its typical mistakes.
5. **Output** (output; Top-K grasps + scores). A ranked list of 6-DoF grip poses, then filtered for collisions with the scene.

With the layers named, the next section follows one use of the model through them.

## How it works

A vision model cuts the object out of the depth image, giving a point cloud. GraspGen-X reads that point cloud and a description of your gripper (steps 1–2). A diffusion model starts from random gripper poses and refines them, step by step, into poses that fit the object (step 3).

A second network scores every candidate grasp (step 4). You keep the top few, remove any that hit the table or other objects, and hand the best one to the motion planner.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

The gripper is an input. Before this, every gripper needed its own trained model, so teams picked one gripper and stuck with it.

It was trained on 350 million simulated grasps across 25 made-up grippers, so it learned general rules about geometry and contact rather than one hand's quirks.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It works out of the box on common grippers it never saw, and fine-tuning from it beats training from scratch. That matters for integrators who switch grippers between projects.

Compared with older grasp detectors such as Contact-GraspNet, it does better in clutter and on unusual shapes, and it pairs directly with cuRoboV2 for planning.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It needs a decent point cloud. On glass or shiny parts, depth fails first and the grasps follow; fix depth first (for example LingBot-Depth).

It chooses a grip, not a task. It will happily grab a knife by the blade. For "which part to hold", you need a reasoning model on top. It also does not handle multi-finger hands.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

Released with code and weights at CVPR 2026. NVIDIA positions it as the first foundation model for grasping and pairs it with cuRoboV2 for planning.

Use so far is research and early pilots. The original GraspGen is also used in Isaac-based workflows.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [AnyGrasp](02_anygrasp.md) (Current · 2026). Same job (6-DoF grasps), but scores densely instead of generating.
- [Contact-GraspNet](06_contact-graspnet.md) (Recent past). Earlier NVIDIA grasp model it replaces.
- [SAM 3D](../../02_vision/03_architecture-overviews/02_sam-3d.md) (Current · 2026). Also a generative model; can supply full object shape.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [cuRoboV2 / cuMotion](../../05_motion-planning-and-control/03_architecture-overviews/01_curobov2-cumotion.md) (Current · 2026). Plans the arm path to the grasp, not the grasp itself.
- [π0.7](../../04_action-and-policies/04_architecture-overviews/06_pi-0-7.md) (Current · 2026). Outputs whole action sequences end-to-end, no explicit grasp pose.

← [Grasp models](../02_grasp-models.md) · [AnyGrasp](02_anygrasp.md) →
