# Frameworks & tools for robot policies

The software and hardware used to collect data, train, test and run robot policies.

The facts here are as of November 2026.

## Contents

1. [1 · Policy training libraries](#1--policy-training-libraries)
2. [2 · Simulators for robot learning](#2--simulators-for-robot-learning)
3. [3 · Datasets and formats](#3--datasets-and-formats)
4. [4 · Data collection hardware](#4--data-collection-hardware)
5. [5 · Benchmarks and evaluation](#5--benchmarks-and-evaluation)
6. [6 · Running policies on the robot](#6--running-policies-on-the-robot)
7. [Notes and sources](#notes-and-sources)

## 1 · Policy training libraries

Where policies are trained and fine-tuned.

### Hugging Face LeRobot

*Library · Standard practice*

**What it is.** Open-source PyTorch library for the whole robot learning loop: recording data, datasets, training, evaluation and deployment, on low-cost and research robots.

**In practice.** v0.6.0 (July 2026) added world-model policies, more VLAs (including GR00T N1.7), a reward-model API, six simulation benchmarks and a rollout tool with human corrections.

### openpi

*Library · Common*

**What it is.** Physical Intelligence's open code and weights for π0 and π0.5, with fine-tuning and a simple policy server.

**In practice.** The usual route to fine-tune an open π model on your own robot.

### Isaac GR00T

*Library · Common*

**What it is.** NVIDIA's code and weights for GR00T models, with fine-tuning recipes and deployment on Jetson Thor.

**In practice.** Integrated with Isaac Lab, Isaac Lab-Arena and LeRobot.

### robomimic

*Library · Emerging*

**What it is.** Earlier research framework for imitation learning from demonstrations.

**In practice.** Still used in papers; most new work starts in LeRobot.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Library | Best for | Models included | Licence |
|---|---|---|---|
| LeRobot | End-to-end, low-cost arms, community | ACT, Diffusion, π0/π0.5, GR00T N1.7, HIL-SERL, world-model policies | Apache 2.0 |
| openpi | Fine-tuning π models | π0, π0-FAST, π0.5 | Open source |
| Isaac GR00T | GR00T on NVIDIA hardware | GR00T N1.x | Open; N1.7 commercial |
| robomimic | Research baselines | BC variants | MIT |

The next section is simulators for robot learning.

## 2 · Simulators for robot learning

Used for RL, synthetic data and testing before touching a real robot.

### NVIDIA Isaac Lab 3.0

*Simulator · Standard practice*

**What it is.** Open-source robot learning framework on Isaac Sim, now with the Newton physics engine as well as PhysX.

**In practice.** Version 3.0 (November 2026) reports up to 2.5× training throughput over 2.3 on a vision-based dexterity benchmark, plus an RL post-training library for models like GR00T.

### MuJoCo + MuJoCo Warp + Playground

*Simulator · Standard practice*

**What it is.** Google DeepMind's widely used physics engine, with GPU versions (MJX, Warp) and Playground, a ready set of environments for training and sim-to-real.

**In practice.** Playground 1.0 is open source and integrates with MuJoCo Warp; simple tasks train in minutes on one GPU. mjlab (UC Berkeley) offers an Isaac Lab-style API on MuJoCo Warp.

### ManiSkill3

*Simulator · Common*

**What it is.** GPU-parallel simulator focused on manipulation, with many ready tasks and fast rendering.

**In practice.** Popular in academic manipulation research.

### Genesis

*Simulator · Emerging*

**What it is.** Newer open-source physics platform aiming at very fast, general simulation.

**In practice.** Growing research use.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Simulator | Strength | GPU parallel | Licence |
|---|---|---|---|
| Isaac Lab 3.0 | Photoreal rendering, NVIDIA ecosystem, Newton | Yes | Open source (BSD-3) |
| MuJoCo / Warp / Playground | Accurate contact, lightweight, sim-to-real | Yes | Apache 2.0 |
| ManiSkill3 | Manipulation tasks, fast rendering | Yes | Apache 2.0 |
| Genesis | Speed, generality | Yes | Apache 2.0 |

The next section is datasets and formats.

## 3 · Datasets and formats

Shared data for pretraining and comparison.

### LeRobotDataset + Hugging Face Hub

*Dataset · Standard practice*

**What it is.** A standard format for robot episodes (video, states, actions, language), with thousands of community datasets on the Hub.

**In practice.** The default format for low-cost arm projects; v0.6 adds richer language annotations.

### Open X-Embodiment

*Dataset · Standard practice*

**What it is.** Large pooled dataset from many robots and labs, in the RLDS format.

**In practice.** Used to pretrain early generalist policies such as Octo and OpenVLA.

### DROID

*Dataset · Common*

**What it is.** Large dataset of a Franka arm doing varied tasks in many real buildings.

**In practice.** Valued for its diversity of scenes.

### AgiBot World

*Dataset · Common*

**What it is.** Large dual-arm dataset collected in purpose-built real environments.

**In practice.** Used for pretraining bimanual policies.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Dataset | Robots | Strength |
|---|---|---|
| LeRobot Hub datasets | Many, mostly low-cost arms | Volume, easy to use |
| Open X-Embodiment | Many robots | Breadth |
| DROID | Franka | Scene diversity |
| AgiBot World | Dual-arm robots | Bimanual tasks at scale |

The next section is data collection hardware.

## 4 · Data collection hardware

What teams use to record demonstrations.

### SO-101 (LeRobot)

*Hardware · Standard practice*

**What it is.** Open-source 3D-printable arm, sold as leader-follower pairs for teleoperation.

**In practice.** Kits from about $100 to $500 depending on assembly and supplier. The usual starting point for learning robot learning.

### ALOHA 2 / GELLO

*Hardware · Common*

**What it is.** Research teleoperation rigs: ALOHA for two-arm tasks, GELLO as a cheap leader arm for common research arms.

**In practice.** Used widely in labs for fine bimanual skills.

### UMI-style handheld devices

*Hardware · Common*

**What it is.** Handheld grippers with cameras (and sometimes touch sensors) for robot-free data collection.

**In practice.** Orbbec sells head-mounted, handheld and wrist-camera devices; many labs build their own from open designs.

### VR headsets

*Hardware · Common*

**What it is.** Consumer VR headsets used to track hands for teleoperation.

**In practice.** Common for humanoids and remote data collection.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Hardware | Robot needed | Cost | Best for |
|---|---|---|---|
| SO-101 | Yes (pair) | ~$100–$500 | Learning, small datasets |
| ALOHA 2 / GELLO | Yes | $$ (research) | Bimanual, fine skills |
| UMI-style devices | No | $ | Large varied datasets |
| VR headsets | Yes | $ | Humanoids, remote teleop |

The next section is benchmarks and evaluation.

## 5 · Benchmarks and evaluation

Tools to compare and test policies.

### Isaac Lab-Arena

*Evaluation · Common*

**What it is.** Open-source framework to build simulated test environments and evaluate policies in parallel across many variations.

**In practice.** Version 0.4 developer preview arrived at CoRL 2026; partners have contributed hundreds of tasks.

### LIBERO / SimplerEnv

*Evaluation · Common*

**What it is.** Widely used simulated benchmark suites for manipulation policies.

**In practice.** SimplerEnv is designed so simulated results track real-robot results.

### lerobot-eval

*Evaluation · Common*

**What it is.** LeRobot's evaluation command with six simulation benchmarks built in.

**In practice.** Lets small teams compare policies with one command.

### DexBench

*Evaluation · Emerging*

**What it is.** Benchmark for dexterous manipulation from NVIDIA and RLWRLD, built from factory and warehouse tasks.

**In practice.** Runs on Isaac Lab-Arena.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Tool | Focus | Runs on |
|---|---|---|
| Isaac Lab-Arena | Large-scale parallel evaluation | Isaac Lab |
| LIBERO / SimplerEnv | Standard manipulation suites | Various simulators |
| lerobot-eval | Quick comparisons | LeRobot |
| DexBench | Dexterity | Isaac Lab-Arena |

The next section is running policies on the robot.

## 6 · Running policies on the robot

Getting a trained policy to run fast and safely.

### NVIDIA Jetson Thor

*Compute · Common*

**What it is.** On-robot computer built to run large robot models such as GR00T locally.

**In practice.** The main on-board platform for open VLAs; earlier Jetson Orin suits smaller policies.

### Policy server pattern

*Deploy · Common*

**What it is.** Run the big model on a nearby GPU machine and stream actions to the robot over the network.

**In practice.** openpi and LeRobot both support this. Action chunking hides network delay.

### ROS 2 integration

*Deploy · Common*

**What it is.** Wrap the policy as a ROS 2 node so it works with existing drivers, safety layers and planners.

**In practice.** Lets a learned policy sit next to classical motion planning and safety checks.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Option | Latency | Best for |
|---|---|---|
| Jetson Thor on robot | Lowest | Mobile robots, no network |
| Policy server | Network-dependent | Arms in a fixed cell with a GPU nearby |
| ROS 2 node | Depends on host | Mixing learned and classical control |

The notes below give the sources.

## Notes and sources

Status labels: **Standard practice** means expected in most real projects; **Common** means widely used but not universal; **Emerging** means mostly research or early pilots.

- [LeRobot v0.6.0 release (Hugging Face)](https://huggingface.co/blog/lerobot-release-v060)
- [MuJoCo Playground](https://playground.mujoco.org/) · [mjlab](https://github.com/mujocolab/mjlab)
- [NVIDIA at CoRL 2026: Isaac Lab 3.0, Isaac Lab-Arena](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)
- [openpi (Physical Intelligence)](https://github.com/Physical-Intelligence/openpi)

← [How robot policies are taught](05_how-robot-policies-are-taught.md) · [Motion planning & control for robot arms](../05_motion-planning-and-control/01_motion-planning-and-control-for-robot-arms.md) →
