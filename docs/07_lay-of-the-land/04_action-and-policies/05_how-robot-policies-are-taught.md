# How robot policies are taught

Policy models are only as good as how they are trained. This page covers the main ways teams collect data, learn from demonstrations, learn by trial and error, scale data with simulation, and check that a policy really works.

The facts here are as of November 2026.

## Contents

1. [The robot learning loop](#the-robot-learning-loop)
2. [1 · Collecting demonstrations](#1--collecting-demonstrations)
3. [2 · Learning from demonstrations (imitation)](#2--learning-from-demonstrations-imitation)
4. [3 · Reinforcement learning (trial and error)](#3--reinforcement-learning-trial-and-error)
5. [4 · Scaling data with simulation](#4--scaling-data-with-simulation)
6. [5 · Evaluating policies](#5--evaluating-policies)
7. [Notes and sources](#notes-and-sources)

## The robot learning loop

These are the steps in order. Each one is covered in the sections below.

1. Collect demos
2. Train (imitation)
3. Evaluate in sim + real
4. Improve (RL, corrections)
5. Deploy
6. Turn failures into new data

The sections below take the steps in that order.

## 1 · Collecting demonstrations

Almost every policy starts with people showing the robot what to do. The method decides cost, speed and data quality.

### Leader-follower teleoperation

*Data · Standard practice*

**What it is.** A person moves a small "leader" arm by hand and the real robot (the "follower") copies it exactly, while cameras record everything.

**In practice.** The most common way to collect arm data. Examples: ALOHA for two arms, GELLO, and the low-cost SO-101, whose kits cost about $100 to $500 depending on assembly and supplier.

### VR and phone teleoperation

*Data · Common*

**What it is.** A headset or phone tracks the person's hand, and the robot gripper follows it.

**In practice.** No leader arm needed, so it suits robots with unusual shapes and humanoids. Isaac Lab-Teleop supports this in simulation and on real robots.

### Handheld grippers (UMI-style)

*Data · Common*

**What it is.** A person holds a gripper-shaped tool with cameras on it and does the task directly, with no robot present. The wrist-camera view matches what the robot will later see.

**In practice.** Much faster and cheaper than teleoperation and works anywhere. Orbbec now sells head-mounted, handheld and wrist-camera devices for exactly this, and data vendors sell UMI-style datasets.

### Human first-person video

*Data · Common*

**What it is.** Wearable cameras record people doing everyday tasks. No gripper, no robot.

**In practice.** The cheapest way to reach huge scale. GR00T 2 was trained on over 400,000 hours of it. It shows what to do but not exactly how a robot should move, so it is mixed with robot data.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Method | Robot needed? | Data quality for robots | Cost and scale | Best for |
|---|---|---|---|---|
| Leader-follower teleop | Yes | Highest (exact robot actions) | Slow, needs a robot per operator | Fine skills, first datasets |
| VR / phone teleop | Yes | High | Medium | Humanoids, unusual robots |
| Handheld grippers (UMI) | No | Good (matched wrist view) | Fast, cheap, anywhere | Large, varied datasets |
| First-person human video | No | Indirect (no robot actions) | Cheapest, huge scale | Pretraining world knowledge |

The next section is learning from demonstrations (imitation).

## 2 · Learning from demonstrations (imitation)

The default way to teach a robot arm today: show it, then train a model to copy.

### Behaviour cloning with action chunks

*Training · Standard practice*

**What it is.** Train a model to predict what the person did next. Predicting a "chunk" of future actions at once, instead of one step, makes motion smooth and reliable.

**In practice.** ACT, Diffusion Policy and flow-matching policies all do this. Tens to hundreds of demos per task; trains in hours on one GPU.

### Fine-tuning a pretrained VLA

*Training · Common*

**What it is.** Start from a big generalist model (for example π0.5 or GR00T N1.7) and train it a little on your own robot and task.

**In practice.** Needs fewer demos than training from scratch and keeps general skills such as following new instructions. Usually done with LeRobot, openpi or the GR00T tools.

### Co-training with large datasets

*Training · Common*

**What it is.** Mix your own data with large multi-robot and web data during training, so the model keeps its general knowledge.

**In practice.** Physical Intelligence used this to make π0.5 work in homes it had never seen.

### Human corrections (DAgger-style)

*Training · Common*

**What it is.** Run the policy; when it starts to fail, a person takes over and fixes it. Those corrections become new training data.

**In practice.** Targets exactly the situations the policy gets wrong. LeRobot v0.6 added a rollout tool with this human-in-the-loop correction built in.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Technique | Demos needed | Compute | Gets you | Watch out for |
|---|---|---|---|---|
| Action-chunk behaviour cloning | Tens to hundreds per task | One GPU, hours | A reliable single-task policy | Breaks on unseen layouts |
| Fine-tuning a VLA | Tens to hundreds | Multi-GPU, hours to days | Task skill + general knowledge | Forgetting general skills |
| Co-training | Your data + big datasets | Large | Better generalisation | Data mixing is fiddly |
| Human corrections | Ongoing | Small per round | Fixes real failure cases | Needs an operator on hand |

The next section is reinforcement learning (trial and error).

## 3 · Reinforcement learning (trial and error)

Imitation stops at the level of the demonstrations. Reinforcement learning lets the robot improve beyond them by practising and being scored.

### Massively parallel RL in simulation

*Training · Common*

**What it is.** Run thousands of simulated copies of the robot on a GPU, let each try the task, reward success, then transfer the result to the real robot.

**In practice.** Standard for legged robots and in-hand dexterity; growing for arms. Isaac Lab 3.0 and MuJoCo Playground are the main tools.

### Real-world RL with human help (HIL-SERL)

*Training · Emerging*

**What it is.** The robot practises on the real task, starting from a few demos. A person steps in when it is about to fail or do something unsafe, and a learned reward model scores success.

**In practice.** Reaches near-perfect success on precise tasks in a few hours of real robot time. Available in LeRobot, including on the SO-101.

### RL post-training of VLAs

*Training · Common*

**What it is.** Take a VLA trained on demos and improve it with RL on a specific task, so it gets faster and more reliable.

**In practice.** Examples: Physical Intelligence's Recap (π*0.6) and RL Token, and NVIDIA's RL post-training library in Isaac Lab 3.0.

### Learned reward models

*Training · Emerging*

**What it is.** A model that watches the robot and scores how well the task is going, so you do not have to write a reward by hand.

**In practice.** LeRobot v0.6 added a reward-model API (for example Robometer, TOPReward). Vision-language models are also used as judges.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Approach | Where it runs | Time needed | Best for | Main risk |
|---|---|---|---|---|
| Parallel sim RL | GPU simulator | Hours to days of GPU | Dexterity, locomotion, contact skills | Sim-to-real gap |
| HIL-SERL | Real robot | A few hours on robot | Precise single tasks | Needs supervision and safe setup |
| RL post-training of VLAs | Sim or real | Hours | Pushing a VLA past demo quality | Gains are per task |
| Reward models | Anywhere | — | Scoring success automatically | Reward model mistakes get exploited |

The next section is scaling data with simulation.

## 4 · Scaling data with simulation

Real demos are expensive. These techniques multiply them.

### Sim-to-real with domain randomisation

*Data · Standard practice*

**What it is.** Randomise physics (friction, mass) and visuals (colour, light) in simulation so the policy learns to cope with variation and works on the real robot.

**In practice.** Standard whenever a policy is trained in simulation.

### Synthetic demo multiplication

*Data · Common*

**What it is.** From a handful of human demos, automatically generate thousands of new ones in simulation with objects moved and scenes changed.

**In practice.** Isaac Lab-Mimic and MimicGen-style tools. Cuts teleoperation time sharply for tasks that can be simulated.

### World-model data augmentation

*Data · Common*

**What it is.** Use video world models to make simulated video look real, or to create new variations of real scenes.

**In practice.** NVIDIA Cosmos Transfer is the best-known example; companies such as Skild AI and 1X use Cosmos in training.

### Shared cross-robot datasets

*Data · Standard practice*

**What it is.** Large public datasets from many robots and labs, used to pretrain generalist policies.

**In practice.** Open X-Embodiment, DROID, AgiBot World and thousands of community datasets on the Hugging Face Hub.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Technique | Multiplies | Tools | Limit |
|---|---|---|---|
| Domain randomisation | Robustness | Isaac Lab, MuJoCo | Cannot fix wrong physics |
| Synthetic demos | Number of demos | Isaac Lab-Mimic, MimicGen | Task must be simulatable |
| World-model augmentation | Visual variety | Cosmos Transfer | Can introduce subtle physics errors |
| Cross-robot datasets | Pretraining data | Open X-Embodiment, DROID, HF Hub | Different robots, mixed quality |

The next section is evaluating policies.

## 5 · Evaluating policies

Robot policies are hard to test fairly. Small changes in lighting or object position can swing results, so evaluation needs care.

### Real-world evaluation protocol

*Evaluation · Standard practice*

**What it is.** A fixed set of trials with randomised object positions, scoring success rate and time per task, compared against a baseline.

**In practice.** Still the final test. Typically 20–100 trials per task, with conditions logged.

### Simulation benchmarks

*Evaluation · Common*

**What it is.** Standard simulated task suites so policies can be compared quickly and repeatably.

**In practice.** LIBERO and SimplerEnv are common; LeRobot's lerobot-eval ships six benchmarks; DexBench (NVIDIA and RLWRLD) targets dexterity.

### Large-scale parallel evaluation

*Evaluation · Common*

**What it is.** Run a policy across thousands of scene variations in parallel to find which conditions make it fail.

**In practice.** Isaac Lab-Arena does this; version 0.4 arrived at CoRL 2026.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Method | Speed | Trust | Use for |
|---|---|---|---|
| Real-world trials | Slow | Highest | Final sign-off |
| Sim benchmarks | Fast | Medium | Comparing models, regressions |
| Parallel sim evaluation | Very fast | Medium | Finding failure conditions |

The notes below give the sources.

## Notes and sources

Status labels: **Standard practice** means expected in most real projects; **Common** means widely used but not universal; **Emerging** means mostly research or early pilots.

- [HIL-SERL project page (UC Berkeley)](https://hil-serl.github.io/)
- [LeRobot v0.6.0 release](https://huggingface.co/blog/lerobot-release-v060)
- [NVIDIA at CoRL 2026: Isaac Lab 3.0, Isaac Lab-Arena, DexBench](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)
- [SO-101 arm (TechCrunch)](https://techcrunch.com/2025/04/28/hugging-face-releases-a-3d-printed-robotic-arm-starting-at-100)

← [GR00T N1 – N1.6](04_architecture-overviews/15_gr00t-n1-n1-6.md) · [Frameworks & tools for robot policies](06_frameworks-and-tools-for-robot-policies.md) →
