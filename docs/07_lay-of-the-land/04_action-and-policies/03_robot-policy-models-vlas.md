# Robot policy models (VLAs)

Models that turn camera images and instructions directly into arm movements. Most are vision-language-action models (VLAs); small single-task imitation policies (Diffusion Policy, ACT) are included because they are still the most common alternative.

The facts here are as of November 2026.

## Contents

1. [Story chart](#story-chart)
2. [Current policy models (2026)](#current-policy-models-2026)
3. [Upcoming (watch list)](#upcoming-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (4 items): [π0.7](04_architecture-overviews/06_pi-0-7.md), [Gemini Robotics 2](04_architecture-overviews/07_gemini-robotics-2.md), [GR00T N1.7](04_architecture-overviews/08_gr00t-n1-7.md), [Diffusion Policy & ACT](04_architecture-overviews/09_diffusion-policy-act.md).
- **Upcoming** (2 items): [GR00T 2](04_architecture-overviews/10_gr00t-2.md), [Online RL for VLAs](04_architecture-overviews/11_online-rl-for-vlas.md).
- **Recent past** (4 items): [π0 / π0.5](04_architecture-overviews/12_pi-0-pi-0-5.md), [OpenVLA / OpenVLA-OFT](04_architecture-overviews/13_openvla-openvla-oft.md), [Octo](04_architecture-overviews/14_octo.md), [GR00T N1 – N1.6](04_architecture-overviews/15_gr00t-n1-n1-6.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current policy models (2026)

Generalist VLAs from the big labs, an open VLA you can ship, and small single-task policies that are still the workhorse for one repeated job.

### π0.7

*Physical Intelligence · Apr 2026 · Generalist VLA (steerable)*

**What it is.** A vision-language-action model: camera images and an instruction go in, arm movements come out. You can also tell it how to do the task (speed, quality, step-by-step coaching).

**How it is different.** Earlier π models needed fine-tuning per task. π0.7 shows signs of combining skills to solve new tasks out of the box, and matched π*0.6 specialist models on tasks like folding and coffee making. Offered through the Pi API beta, not as open weights.

[Architecture overview of π0.7](04_architecture-overviews/06_pi-0-7.md)

### Gemini Robotics 2

*Google DeepMind · Jul 2026 · VLA (+ On-Device 2)*

**What it is.** Google's vision-language-action model. It turns what the robot sees and is told into motor commands, from bi-arm setups up to full humanoids. On-Device 2 is a smaller version that runs on the robot.

**How it is different.** Works as a pair with Gemini Robotics ER 2: ER plans, the VLA acts. Over 1.5 it adds whole-body control and more hand types; On-Device 2 adapts to a new robot with under 200 examples. Early-access partners only.

[Architecture overview of Gemini Robotics 2](04_architecture-overviews/07_gemini-robotics-2.md)

### GR00T N1.7

*NVIDIA · 2026 · Open VLA (commercial licence)*

**What it is.** NVIDIA's open vision-language-action model, about 3B parameters, with a reasoning model (Cosmos Reason) as its "slow thinking" part and a fast action head.

**How it is different.** The first GR00T model licensed for commercial use (N1.5 and N1.6 were non-commercial). Built mainly for humanoids but used on arms too; runs on Jetson Thor.

[Architecture overview of GR00T N1.7](04_architecture-overviews/08_gr00t-n1-7.md)

### Diffusion Policy & ACT

*Columbia / Stanford (TRI, ALOHA) · 2023, still workhorses · Single-task imitation learning*

**What it is.** Small policies trained from your own demonstrations (tens to hundreds) for one task. ACT predicts chunks of actions with a transformer; Diffusion Policy generates actions by denoising.

**How it is different.** Not foundation models: no language, no general knowledge. But they train in hours on one GPU, run fast, and are very reliable for one well-defined task. Default policies in Hugging Face LeRobot.

[Architecture overview of Diffusion Policy & ACT](04_architecture-overviews/09_diffusion-policy-act.md)

### Compare: Current policy models (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| π0.7 | Generalist arm control from images + language | Images + instruction (+ how-to hints) → action chunks | Cloud API; large | Pi API beta (closed weights) | Many tasks, coaching in plain language | Fold laundry, make coffee, use a new appliance with coaching | Early adopters |
| Gemini Robotics 2 | Turn plans into motor commands | Images + instruction → motor commands | Cloud + on-device version | Early access (closed) | You want Google's full stack with ER 2 | Bi-arm assembly, humanoid tasks with ER 2 planning | Early adopters |
| GR00T N1.7 | Open VLA you can ship | Images + state + instruction → actions | ~3B; Jetson Thor | Open weights, commercial licence | You need open weights for a product | Fine-tune for a factory arm task, run on-robot | Early adopters |
| Diffusion Policy & ACT | Learn one task from demos | Images + state → action chunks | Small; single GPU | Open source | One repeated task, quick to train | Insert a part, fold one item type, kit a tray | In real products |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming (watch list)

Policies that imagine the future before acting, and policies that keep improving through practice.

### GR00T 2

*NVIDIA · Announced Nov 2026 · World action model*

**What it is.** A 2B-parameter model built on Cosmos-Predict2.5 that predicts what the camera will see next and the next actions together, trained largely on human first-person video.

**How it is different.** It learns from human video, not only robot data, and "imagines" before acting. NVIDIA reports 71% success with one demo per task and 95% with five. Code release planned for December.

[Architecture overview of GR00T 2](04_architecture-overviews/10_gr00t-2.md)

### Online RL for VLAs

*Physical Intelligence, NVIDIA, others · 2025 → maturing · Improve policies on the real robot*

**What it is.** After a VLA is trained on demonstrations, it keeps improving from its own attempts using reinforcement learning, with a few hours of robot time.

**How it is different.** Imitation alone plateaus at human-demo quality. RL pushes speed and reliability higher on precise tasks. Examples: π*0.6 Recap, Physical Intelligence's RL Token, NVIDIA's RL post-training in Isaac Lab 3.0.

[Architecture overview of Online RL for VLAs](04_architecture-overviews/11_online-rl-for-vlas.md)

### Compare: Upcoming (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| GR00T 2 | Predicts future views + actions; learns from human video | Announced; code planned Dec 2026 | Fast teaching from a few demos | Independent results, open release | Mostly research |
| Online RL for VLAs | Policies that get better with practice | Early (research + pilots) | Precise, repeated factory tasks | Safety during practice, setup effort | Early adopters |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Open VLAs that defined 2024–25 and are now replaced by newer versions.

### π0 / π0.5

*Physical Intelligence · Oct 2024 / Apr 2025 · Open VLA*

**What it is.** π0 combined a vision-language model with a flow-matching "action expert" for smooth, fast actions. π0.5 added co-training for open-world generalisation, such as cleaning unseen kitchens.

**How it is different.** Still the most-used open generalist VLAs (via openpi), but Physical Intelligence's newer models are much stronger and not open.

Replaced by **π0.6 / π0.7**.

[Architecture overview of π0 / π0.5](04_architecture-overviews/12_pi-0-pi-0-5.md)

### OpenVLA / OpenVLA-OFT

*Stanford et al. · Jun 2024 / Feb 2025 · Open VLA*

**What it is.** A 7B open VLA built on a language model with DINOv2 and SigLIP vision encoders, trained on the Open X-Embodiment dataset. OFT made it much faster.

**How it is different.** Predicted actions as text tokens, which was slow and coarse until OFT. Newer VLAs with continuous action heads perform better.

Replaced by **π0.5, GR00T N1.7, newer open VLAs**.

[Architecture overview of OpenVLA / OpenVLA-OFT](04_architecture-overviews/13_openvla-openvla-oft.md)

### Octo

*UC Berkeley et al. · May 2024 · Open generalist policy*

**What it is.** A small open transformer policy with a diffusion action head, trained on hundreds of thousands of robot episodes, easy to fine-tune.

**How it is different.** No large language model inside, so weaker at following new instructions than VLAs.

Replaced by **π0 family, GR00T**.

[Architecture overview of Octo](04_architecture-overviews/14_octo.md)

### GR00T N1 – N1.6

*NVIDIA · Mar 2025 – Dec 2025 · Open humanoid VLA*

**What it is.** NVIDIA's earlier open VLAs with a dual design: a vision-language model for understanding and a diffusion transformer for actions. N1.6 used Cosmos Reason.

**How it is different.** N1.5 and N1.6 were non-commercial; N1.7 added a commercial licence.

Replaced by **GR00T N1.7, GR00T 2**.

[Architecture overview of GR00T N1 – N1.6](04_architecture-overviews/15_gr00t-n1-n1-6.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| π0 / π0.5 | π0.6 / π0.7 | Strong open VLA with smooth actions | You need open weights to fine-tune | Folding, table clearing research | Early adopters |
| OpenVLA / OFT | π0.5, GR00T N1.7 | First popular open VLA | Teaching and baselines | Research table-top tasks | Mostly research |
| Octo | π0 family, GR00T | Small, fast, easy to fine-tune | Low compute, simple tasks | Research fine-tuning | Mostly research |
| GR00T N1 – N1.6 | GR00T N1.7, GR00T 2 | Open humanoid-ready VLA | Research only (licence) | Humanoid and arm research | Mostly research |

That ends the models. The notes below give the sources.

## Notes and sources

- [Physical Intelligence research blog (π0.7, π*0.6, RL Token)](https://www.pi.website/blog)
- [Gemini Robotics (Google DeepMind)](https://deepmind.google/models/gemini-robotics/)
- [NVIDIA at CoRL 2026: GR00T 2, Isaac Lab 3.0](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)
- [LeRobot v0.6.0 release (GR00T N1.7 and other policies)](https://huggingface.co/blog/lerobot-release-v060)

← [Reasoning & planning models](02_reasoning-and-planning-models.md) · [Gemini Robotics ER 2](04_architecture-overviews/01_gemini-robotics-er-2.md) →
