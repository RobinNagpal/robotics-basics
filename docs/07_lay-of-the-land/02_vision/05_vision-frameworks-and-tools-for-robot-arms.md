# Vision frameworks & tools for robot arms

The software used to build and run vision on an arm: the robot framework that connects everything, vision libraries, training and inference tools, data and simulation tools, viewers, and camera SDKs.

The facts here are as of November 2026.

## Contents

1. [1 · Robot framework (middleware)](#1--robot-framework-middleware)
2. [2 · Vision libraries](#2--vision-libraries)
3. [3 · Training and running models](#3--training-and-running-models)
4. [4 · Data, labelling and simulation](#4--data-labelling-and-simulation)
5. [5 · Viewing and debugging](#5--viewing-and-debugging)
6. [6 · Camera SDKs and drivers](#6--camera-sdks-and-drivers)
7. [Notes and sources](#notes-and-sources)

## 1 · Robot framework (middleware)

The plumbing that connects cameras, models, planners and the arm.

### ROS 2

*Framework · Standard practice*

**What it is.** The standard open robot framework. Each part (camera driver, detector, planner, arm driver) runs as a separate "node", and they pass messages. It also tracks coordinate frames (TF).

**In practice.** Latest long-term release is Lyrical Luth (May 2026), supported until May 2031. Vision pieces include image_pipeline, camera drivers and point-cloud tools.

### NVIDIA Isaac ROS

*Framework · Standard practice*

**What it is.** GPU-accelerated ROS 2 packages for perception and manipulation: learned stereo depth, visual SLAM, nvblox 3D mapping, FoundationPose, and a ready pick-and-place workflow.

**In practice.** Version 5.0 (September 2026) moved to ROS 2 Lyrical and Ubuntu 24.04 and added skills for AI coding agents. Used by Intrinsic, Magna, Ekumen and others. Needs NVIDIA hardware.

### MoveIt 2 (perception side)

*Framework · Common*

**What it is.** Mainly a motion planner, but it also builds the collision map from depth cameras and hosts hand-eye calibration tools.

**In practice.** Most teams that use ROS 2 for arms use MoveIt. Its planning side is covered under Motion Planning & Control.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Tool | What it does | Licence / cost | Pick it when | Note |
|---|---|---|---|---|
| ROS 2 (Lyrical) | Connects all robot software | Open source (Apache 2.0) | Almost any arm project | Lyrical LTS supported to 2031 |
| Isaac ROS 5.0 | GPU perception + manipulation packages | Free, open source | NVIDIA Jetson or GPU on the robot | Moved to Lyrical; NITROS replaced |
| MoveIt 2 | Collision map from depth, calibration plugins | Open source; MoveIt Pro is paid | ROS 2 arm projects | Planning covered in Motion area |

The next section is vision libraries.

## 2 · Vision libraries

Libraries for images, geometry and point clouds.

### OpenCV

*Library · Standard practice*

**What it is.** The classic computer vision library: calibration, image processing, markers (ArUco), geometry, and running neural networks.

**In practice.** OpenCV 5.0 (June 2026) rewrote the neural-network engine, raising ONNX model support above 80% and adding vision-language model support (CPU only at launch). 5.1 (November 2026) adds CUDA work.

### Open3D

*Library · Standard practice*

**What it is.** Point clouds and 3D: filtering, aligning scans (ICP), meshing and viewing.

**In practice.** The usual choice for 3D work in Python. Often used to clean depth data before grasp planning.

### PCL (Point Cloud Library)

*Library · Common*

**What it is.** Older C++ point-cloud library.

**In practice.** Still inside many ROS stacks; new Python code tends to use Open3D instead.

### Kornia / torchvision

*Library · Common*

**What it is.** Image operations and geometry that run on the GPU inside PyTorch.

**In practice.** Useful when pre-processing should run on the GPU alongside the model.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Library | Best at | Language | Licence |
|---|---|---|---|
| OpenCV 5 | Calibration, 2D vision, running ONNX models | C++ / Python | Apache 2.0 |
| Open3D | Point clouds, registration, meshes | Python / C++ | MIT |
| PCL | Point clouds in C++ ROS code | C++ | BSD |
| Kornia / torchvision | GPU image ops inside PyTorch | Python | Apache 2.0 / BSD |

The next section is training and running models.

## 3 · Training and running models

Where models are trained, and how they are made fast on the robot.

### PyTorch + Hugging Face

*Training · Standard practice*

**What it is.** PyTorch is where almost every model on these pages is trained; Hugging Face hosts the weights and libraries to load them.

**In practice.** Most open models (SAM 3, DINOv3, Depth Anything 3, RF-DETR) ship as PyTorch code with Hugging Face checkpoints.

### Ultralytics

*Training · Standard practice*

**What it is.** Python package to train and export YOLO models in a few lines.

**In practice.** The easiest path to a custom detector. AGPL licence, so commercial products need a paid licence.

### TensorRT

*Inference · Standard practice*

**What it is.** NVIDIA's optimiser that compiles models to run fast on Jetson and NVIDIA GPUs.

**In practice.** Used by Isaac ROS (for example FoundationPose) and for most on-robot deployments on NVIDIA hardware.

### ONNX Runtime / OpenVINO

*Inference · Standard practice*

**What it is.** Run exported models on CPUs, Intel chips and other accelerators.

**In practice.** Export once to ONNX, then run on whatever hardware the robot has.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Tool | Role | Runs on | Licence |
|---|---|---|---|
| PyTorch + Hugging Face | Train, load models | Any GPU / CPU | Open source |
| Ultralytics | Train / export YOLO | Any | AGPL or paid |
| TensorRT | Fast inference | NVIDIA GPUs, Jetson | Free (NVIDIA licence) |
| ONNX Runtime / OpenVINO | Portable inference | CPU, Intel, others | MIT / Apache 2.0 |

The next section is data, labelling and simulation.

## 4 · Data, labelling and simulation

Tools for building datasets, real and synthetic.

### Isaac Sim + Replicator

*Simulation · Standard practice*

**What it is.** Photoreal robot simulator that also renders labelled synthetic images (masks, depth, poses).

**In practice.** Used to make training data and to test the whole pipeline before touching a real robot.

### BlenderProc

*Simulation · Common*

**What it is.** Open-source synthetic data generator built on Blender.

**In practice.** Popular for pose-estimation datasets, including the BOP benchmark training data.

### CVAT / Label Studio / Roboflow

*Labelling · Standard practice*

**What it is.** Tools to draw boxes and masks, now with SAM-assisted one-click masks and auto-labelling.

**In practice.** CVAT and Label Studio are open source; Roboflow is hosted and adds training and deployment.

### FiftyOne

*Data · Common*

**What it is.** Explore datasets, find label mistakes and compare model results visually.

**In practice.** Useful once a dataset grows past what you can eyeball.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Tool | Use | Licence / cost |
|---|---|---|
| Isaac Sim + Replicator | Synthetic images, pipeline testing | Free (NVIDIA licence) |
| BlenderProc | Synthetic images for pose and segmentation | Open source (GPL) |
| CVAT / Label Studio / Roboflow | Labelling, auto-labelling | Open source / open source / paid tiers |
| FiftyOne | Dataset exploration and QA | Open source + paid team edition |

The next section is viewing and debugging.

## 5 · Viewing and debugging

Seeing what the robot sees is most of debugging.

### RViz2

*Viewer · Standard practice*

**What it is.** ROS 2's built-in 3D viewer for camera images, point clouds, coordinate frames and planned paths.

**In practice.** Comes with ROS 2. First tool to open when calibration looks off.

### Foxglove

*Viewer · Common*

**What it is.** Web and desktop viewer for live ROS data and recordings.

**In practice.** An Isaac ROS partner; used in its tutorials for 3D topics, nvblox meshes and recordings.

### Rerun

*Viewer · Common*

**What it is.** Open-source logging and 3D viewer for robotics and vision data, usable without ROS.

**In practice.** Popular for debugging Python vision and policy code.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Tool | Strength | Needs ROS? |
|---|---|---|
| RViz2 | Built in, robot-centric | Yes |
| Foxglove | Recordings, sharing, web | No (best with ROS) |
| Rerun | Quick logging from any code | No |

The next section is camera sdks and drivers.

## 6 · Camera SDKs and drivers

Each camera family has its own SDK and ROS 2 driver. Choosing cameras is covered under Sensors & Cameras.

### RealSense SDK

*SDK · Standard practice*

**What it is.** Open-source SDK and ROS 2 driver for RealSense stereo depth cameras.

**In practice.** RealSense spun out of Intel as its own company in July 2025. It says its cameras are in about 60% of mobile robots and humanoids.

### Orbbec SDK

*SDK · Common*

**What it is.** SDK and ROS 2 driver for Orbbec depth cameras.

**In practice.** Orbbec has certified LingBot-Depth 2.0 and plans cameras with it built in.

### Stereolabs ZED SDK

*SDK · Common*

**What it is.** SDK for ZED stereo cameras, with neural depth and tracking.

**In practice.** Integrated with Isaac ROS for GPU perception.

### Industrial 3D camera SDKs

*SDK · Common*

**What it is.** SDKs for high-accuracy structured-light cameras (for example Zivid, Photoneo) used in bin picking.

**In practice.** Chosen when millimetre accuracy matters more than cost.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| SDK | Camera type | Best for |
|---|---|---|
| RealSense | Active stereo depth | General arms and mobile robots, low cost |
| Orbbec | Stereo / ToF depth | Low-cost depth, LingBot-Depth support |
| ZED | Passive stereo + neural depth | Longer range, outdoor, Isaac ROS |
| Zivid / Photoneo | Structured light | Bin picking, high accuracy |

The notes below give the sources.

## Notes and sources

Status labels: **Standard practice** means expected in most real projects; **Common** means widely used but not universal; **Emerging** means mostly research or early pilots.

- [ROS 2 release schedule (Lyrical Luth)](https://docs.ros.org/en/lyrical/The-ROS2-Project/Release-Schedule.html)
- [Isaac ROS 5.0 announcement (NVIDIA)](https://blogs.nvidia.com/blog/isaac-ros-5-0-agentic-open-source-robotics/)
- [OpenCV 5.0 release (Phoronix)](https://phoronix.com/news/opencv-5.0-released) · [OpenCV 5.1](https://phoronix.com/news/OpenCV-5.1-Released)
- [RealSense spins out of Intel (TechCrunch)](https://techcrunch.com/2025/07/11/realsense-spins-out-of-intel-to-scale-its-stereoscopic-imaging-technology)

← [Vision techniques & pipelines for robot arms](04_vision-techniques-and-pipelines-for-robot-arms.md) · [Grasping for robot arms](../03_grasping/01_grasping-for-robot-arms.md) →
