# FoundationPose

This is the architecture overview of FoundationPose, from the Vision area. It is in the **Current · 2026** group. It was made by NVIDIA, first released 2024, still standard, and its job is: 6D object pose. It belongs to these families: Render-and-compare, CNN + transformer, Needs RGB-D + 3D model. [Vision models: now, next and recently retired](../02_vision-models-now-next-and-recently-retired.md) shows it beside the other models of its group.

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

Guess many poses, draw the object at each guess, compare each drawing with the real camera image, refine, and keep the best.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **RGB-D image** (input; Colour + depth). The camera view with depth.
   - **Object mask** (input; Which object). Usually from SAM 3 or a detector.
   - **CAD or reference photos** (input; Object shape). Either a CAD model, or about 16 photos of the object.
2. **Neural object model** (encoder, which reads the input; Builds 3D if no CAD). With only photos, it builds a neural 3D model (a signed distance field) it can render from any angle.
3. These parts run side by side:
   - **Pose hypotheses** (fusion, reasoning or generation; Many guesses). Samples many rotations around the object; position comes from the depth image.
   - **Renderer** (fusion, reasoning or generation; Draw at each guess). Renders what the object would look like at each guessed pose.
4. **Pose refiner** (decoder or head; Compare + nudge). A CNN + transformer compares each render with the real crop and adjusts the pose to fit better.
5. **Pose ranker** (decoder or head; Pick the best). Hierarchical attention compares all refined guesses together and scores them.
6. **Output** (output; 6D pose → tracking). Exact position and rotation. After the first frame it switches to fast tracking (refiner only).

With the layers named, the next section follows one use of the model through them.

## How it works

You give it a depth image, a mask of the object, and the object's shape (a CAD file or about 16 photos). It makes many guesses of the object's pose and draws the object at each guess (step 3). It compares each drawing with the real image and nudges the pose until they match (step 4). A ranker picks the best guess (step 5). After the first frame it just keeps tracking.

In Isaac ROS it runs as part of a ready pick-and-place pipeline: a detector, then FoundationPose, then the cuMotion planner. Isaac ROS 5.0 made it up to 5.5× faster.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

It works on objects it never saw in training, with or without a CAD model. Older pose methods had to be trained for each object.

It was trained only on synthetic data, using language models to help generate varied textures and scenes. That is why it generalises to new objects without any real training images.

The next section says where it is better than the alternatives.

## Where it is better

What is new says what changed. This section says what that change is good for.

It is the go-to choice for precise tasks: peg-in-hole, kitting, assembly, or tracking an object while the arm moves. Accuracy is high because it checks its own answer against the image.

Because it can track after the first frame, it suits tasks where the object moves, such as following a part on a fixture or while the arm pushes it.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

It needs a depth camera and a good mask from another model, and it needs the object's shape first. It struggles with shiny, see-through or very thin objects where depth is poor, and with heavy occlusion. Setup is more work than a detector.

It handles one object at a time per call, so busy scenes with many targets need several runs. Symmetric objects can give several "correct" poses that need handling in the grasp step.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **In real products**.

Built into NVIDIA Isaac ROS for pick-and-place. Workr Labs uses it in bin picking for high-mix manufacturing, with customers such as Yuasa International. Intrinsic uses it for object pose and tracking. This is one of the few models here running in real factory robot cells.

Isaac ROS 5.0 users including Intrinsic rely on it, and Intrinsic uses it in an open machine-tending solution that reduces the need for custom fixtures.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [SAM 3D](02_sam-3d.md) (Current · 2026). Can supply the 3D model FoundationPose needs.
- [Intrinsic Vision Model](10_intrinsic-vision-model.md) (Upcoming). Also aims at precise pose for industrial parts.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [CLIP / SigLIP](18_clip-siglip.md) (Recent past). Only matches images to text.
- [Gemini Robotics ER 2](../../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) (Current · 2026). Language reasoning; outputs rough points, not 6D pose.
- [YOLO26](05_yolo26.md) (Current · 2026). Boxes only, no 3D.

← [RF-DETR](06_rf-detr.md) · [LingBot-Vision + LingBot-Depth 2.0](08_lingbot-vision-lingbot-depth-2-0.md) →
