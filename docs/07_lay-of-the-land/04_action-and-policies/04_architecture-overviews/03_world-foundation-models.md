# World foundation models

This is the architecture overview of World foundation models, from the Action & Policies area. It is in the **Upcoming** group. It was made by e.g. NVIDIA Cosmos, Meta V-JEPA 2-AC, first released 2025 → maturing, and its job is: Predict the future from actions. It belongs to these families: Predictive / generative, Action-conditioned, Video. [Reasoning & planning models](../02_reasoning-and-planning-models.md) shows it beside the other models of its group.

Moved here from Vision: it uses camera images, but its main job is deciding what to do.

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

Models that predict what the camera will see next if the robot takes a given action, so the robot can "imagine" before it moves.

The next section opens that sentence up into the model's layers.

## Architecture at a glance

This section shows the high-level layers only, in the order data flows. Each number is a step. Where one step has more than one part, those parts run side by side.

1. These parts run side by side:
   - **Past frames** (input; Recent video). What the robot has just seen.
   - **Candidate action** (input; Or text). The move being considered (or a text description).
2. **Encoder / video tokeniser** (encoder, which reads the input; Frames → latent tokens). Compresses video into a compact internal representation.
3. **Predictor** (fusion, reasoning or generation; Forecast next state). Either a diffusion transformer that generates future frames (Cosmos style) or a latent predictor that forecasts future features (V-JEPA 2-AC style), conditioned on the action.
4. **Decoder (optional)** (decoder or head; Latents → video). Turns predictions back into pixels; latent planners skip this step to save time.
5. **Predicted future** (output; Frames or states). What the scene will look like after the action.
6. **Planner** (decoder or head; Try many actions). Searches over candidate actions and keeps the one whose predicted future best matches the goal.

With the layers named, the next section follows one use of the model through them.

## How it works

Recent frames and a proposed action go in (step 1). An encoder compresses the frames (step 2). A predictor forecasts what happens next (step 3), either as video or as features. A planner tries many actions and picks the one whose predicted result is closest to the goal (step 6).

NVIDIA's Cosmos family has three main uses: Predict (generate future video), Transfer (turn simulated scenes into photo-real video), and Reason (the reasoning model). For robots, Transfer is used most today to make training data look real.

The next section says what is new in it.

## What is new

The steps above are how the model works. This section says what in them was new.

Normal vision models describe the current frame. These predict the future given an action, so a robot can "try" moves in its head first.

GR00T 2 shows the next step: a world model turned directly into a robot policy, predicting both future frames and actions.

The next section says why it could matter.

## Why it could matter

What is new says what changed. This section says what that change is good for.

They can cut real-world trial and error, and generative ones can produce large amounts of synthetic training video. Latent ones, like V-JEPA 2-AC, are fast enough to start being used for planning.

They reduce how much real data you must collect, and let you test rare or risky situations safely.

The next section says where it falls short.

## Where it falls short

Every model has limits as well as strengths, and this section names them.

Predictions drift over longer horizons and are weak on fine contact, such as how a part slides as it is pushed. Generative models are slow and costly to run. They are not yet a standard part of production arm stacks.

Generated video can look right but break physics in small ways, which can teach a robot wrong lessons if not checked.

The next section says how far the model is used in practice.

## Used in the real world

Its status is **Early adopters**.

NVIDIA lists 1X, Agility, Figure AI, Skild AI and XPENG among early Cosmos users, mainly to generate and augment training data. Japanese makers such as Fanuc, Kawasaki and Mitsubishi are also building on Cosmos. Using world models to plan live robot moves is still research.

Cosmos models have been downloaded millions of times, and Skild AI and 1X use them in training; production robots run the policies trained with them, not the world models themselves.

The last two sections place it among the other models in this book.

## Similar to it

These models share part of its design or its job:

- [V-JEPA 2.1](../../02_vision/03_architecture-overviews/09_v-jepa-2-1.md) (Current · 2026). The basis of a latent world model (V-JEPA 2-AC).
- [SAM 3D](../../02_vision/03_architecture-overviews/02_sam-3d.md) (Current · 2026). Also a generative model.
- [4D point tracking](../../02_vision/03_architecture-overviews/11_4d-point-tracking.md) (Upcoming). Also models how a scene changes over time.

The opposite question is which models work in a very different way, and the last section answers it.

## Very different from it

These models do a different job, or do it in a very different way:

- [YOLO26](../../02_vision/03_architecture-overviews/05_yolo26.md) (Current · 2026). Single-frame detector with no notion of actions.
- [CLIP / SigLIP](../../02_vision/03_architecture-overviews/18_clip-siglip.md) (Recent past). Static image–text matching.

← [Cosmos Reason 2](02_cosmos-reason-2.md) · [3D-native robot perception](04_3d-native-robot-perception.md) →
