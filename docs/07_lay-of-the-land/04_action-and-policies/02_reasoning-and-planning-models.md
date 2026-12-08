# Reasoning & planning models

Models that sit above perception. They read images and instructions, then plan, predict outcomes or produce actions. Moved here from Vision because their main job is deciding what to do.

The facts here are as of November 2026.

## Contents

1. [Story chart](#story-chart)
2. [Current reasoning models (2026)](#current-reasoning-models-2026)
3. [Upcoming (watch list)](#upcoming-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (2 items): [Gemini Robotics ER 2](04_architecture-overviews/01_gemini-robotics-er-2.md), [Cosmos Reason 2](04_architecture-overviews/02_cosmos-reason-2.md).
- **Upcoming** (2 items): [World foundation models](04_architecture-overviews/03_world-foundation-models.md), [3D-native robot perception](04_architecture-overviews/04_3d-native-robot-perception.md).
- **Recent past** (1 item): [Gemini Robotics-ER 1.5 / 1.6](04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current reasoning models (2026)

Vision-language models used as the robot's planner. They look at the scene, break a task into steps, point at targets and call faster models (detectors, pose estimators, action models) to do the work.

### Gemini Robotics ER 2

*Google DeepMind · Jul 2026 · Embodied reasoning (VLM)*

**What it is.** A vision-language model that acts as the robot's high-level "brain". It looks at camera images and video, points to objects, plans steps, checks progress and calls tools such as a grasp model or an action model.

**How it is different.** It does not output pixel masks; it outputs points, boxes and plans. Over ER 1.6 it adds continuous video progress tracking, precise moment finding and multi-robot collaboration, with low-latency streaming. Cloud API only, weights are closed.

[Architecture overview of Gemini Robotics ER 2](04_architecture-overviews/01_gemini-robotics-er-2.md)

### Cosmos Reason 2

*NVIDIA · Jan 2026 · Open physical-reasoning VLM*

**What it is.** An open vision-language model for physical AI that reads images and video and produces plans for robots and other embodied agents.

**How it is different.** It fills a similar role to Gemini Robotics ER, but the weights are open, so you can run and fine-tune it on your own hardware without a cloud connection.

[Architecture overview of Cosmos Reason 2](04_architecture-overviews/02_cosmos-reason-2.md)

### Compare: Current reasoning models (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| Gemini Robotics ER 2 | High-level reasoning and planning | Images/video + instruction → points, boxes, plans, tool calls | Cloud; low-latency streaming | Closed, paid API | Long, multi-step tasks in language; success checking | "Clear the table": split into steps, point to each item, verify each step | Early adopters |
| Cosmos Reason 2 | Open reasoning and planning | Images/video + text → reasoning + plan | Runs on your own GPU | Open (NVIDIA open model licence) | No cloud allowed, or you want to fine-tune | On-site task planning; auto-labelling and checking robot videos | Early adopters |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming (watch list)

Directions that link seeing to acting: predicting what an action will do before doing it, and robot models that reason in 3D.

### World foundation models

*e.g. NVIDIA Cosmos, Meta V-JEPA 2-AC · 2025 → maturing · Predict the future from actions*

**What it is.** Models that predict what the camera will see next if the robot does a given action. The robot can "imagine" outcomes before moving, and the same models can generate synthetic training video.

**How it is different.** Normal vision models describe the present frame. World models describe the future and link it to actions. They are still slow and imperfect for fine contact tasks.

[Architecture overview of World foundation models](04_architecture-overviews/03_world-foundation-models.md)

### 3D-native robot perception

*e.g. SPEAR-1 (INSAIT) · CVPR 2026 · 3D-aware foundation models*

**What it is.** Robot foundation models trained to understand 3D space from the start, instead of re-using models trained on flat internet photos.

**How it is different.** Most current robot models start from 2D vision-language models, which limits how well they generalise to new scenes and robots. Building in 3D understanding aims to fix that. Still mostly research.

[Architecture overview of 3D-native robot perception](04_architecture-overviews/04_3d-native-robot-perception.md)

### Compare: Upcoming (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| World foundation models | "Imagine before acting"; synthetic video data | Open models exist; quality improving | Planning by simulation; making training data | Faster inference; action-conditioned accuracy on contact tasks | Early adopters |
| 3D-native robot perception | 3D understanding built into robot models | Research (CVPR 2026) | Better transfer to new scenes and robot types | Open weights and real-robot results at scale | Mostly research |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Earlier reasoning models now replaced by newer versions.

### Gemini Robotics-ER 1.5 / 1.6

*Google DeepMind · Sep 2025 / Apr 2026 · Embodied reasoning*

**What it is.** Earlier versions of Google's robot-reasoning model: pointing, planning, success detection, and in 1.6, reading gauges and instruments.

**How it is different.** ER 2 adds continuous video progress tracking, multi-robot collaboration and streaming. 1.5 was superseded within months.

Replaced by **Gemini Robotics ER 2**.

[Architecture overview of Gemini Robotics-ER 1.5 / 1.6](04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| Gemini Robotics-ER 1.5 / 1.6 | Gemini Robotics ER 2 | Pointing, planning, success checks via API | Already integrated and good enough | Task planning, gauge reading on Spot | In real products |

That ends the models. The notes below give the sources.

## Notes and sources

- [Introducing Gemini Robotics ER 2 (Google)](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)
- [Cosmos Reason 2 (NVIDIA)](https://huggingface.co/blog/nvidia/nvidia-cosmos-reason-2-brings-advanced-reasoning)
- [Cosmos world foundation models (NVIDIA)](https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-world-foundation-model-platform-to-accelerate-physical-ai-development)
- [SPEAR-1 (INSAIT, CVPR 2026)](https://vision.insait.ai/publications/spear-1-scaling-beyond-robot-demonstrations-via-3d-understanding/)

← [Action & policies for robot arms](01_action-and-policies-for-robot-arms.md) · [Robot policy models (VLAs)](03_robot-policy-models-vlas.md) →
