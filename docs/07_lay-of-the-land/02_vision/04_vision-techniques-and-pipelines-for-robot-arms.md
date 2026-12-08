# Vision techniques & pipelines for robot arms

Models alone do not pick anything up. This page covers how vision is set up and chained together on a real arm: calibrating cameras, the common pipelines, getting training data, handling hard cases, and running it fast on the robot.

The facts here are as of November 2026.

## Contents

1. [A typical vision pipeline on an arm](#a-typical-vision-pipeline-on-an-arm)
2. [1 · Setting up the cameras (calibration)](#1--setting-up-the-cameras-calibration)
3. [2 · Perception pipelines (how models are chained)](#2--perception-pipelines-how-models-are-chained)
4. [3 · Getting training data](#3--getting-training-data)
5. [4 · Handling hard cases](#4--handling-hard-cases)
6. [5 · Running it on the robot](#5--running-it-on-the-robot)
7. [Notes and sources](#notes-and-sources)

## A typical vision pipeline on an arm

These are the steps in order. Each one is covered in the sections below.

1. Calibrate cameras
2. Detect / segment
3. Depth
4. 6D pose or point cloud
5. Hand to grasp + planner
6. Watch while moving
7. Check result

The sections below take the steps in that order.

## 1 · Setting up the cameras (calibration)

Without calibration, "the cup is at pixel (300, 200)" cannot become "move the gripper here". This is the most common reason a good model still misses in practice.

### Camera (intrinsic) calibration

*Setup · Standard practice*

**What it is.** Works out the camera's own lens settings: focal length, image centre and distortion. With these, every pixel maps to a known direction in 3D.

**In practice.** Show a checkerboard or ChArUco board at many angles and solve with OpenCV or the ROS camera_calibration tool. Most depth cameras ship factory-calibrated, but recheck after knocks or lens changes.

### Hand-eye calibration

*Setup · Standard practice*

**What it is.** Finds where the camera sits relative to the robot. "Eye-in-hand" means the camera is on the wrist; "eye-to-hand" means it is fixed in the cell.

**In practice.** Move the arm to 10–20 poses while the camera sees a marker board, then solve for the camera-to-robot transform (OpenCV calibrateHandEye; ROS 2 tools such as easy_handeye2 or MoveIt calibration). Redo it whenever the camera mount moves.

### Multi-camera alignment (extrinsics)

*Setup · Common*

**What it is.** Puts several cameras into one shared coordinate frame so their views can be merged into one 3D scene.

**In practice.** Calibrate each camera to the same board or to the robot base. Used when one camera cannot see everything, for example a wrist camera plus an overhead camera.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Technique | What it fixes | How it is done | Typical tools | Redo when |
|---|---|---|---|---|
| Camera calibration | Pixel-to-direction errors, lens distortion | Board images at many angles | OpenCV, ROS camera_calibration | Lens change, knock, temperature drift |
| Hand-eye calibration | Camera-to-robot offset | Arm poses + marker board | OpenCV calibrateHandEye, easy_handeye2, MoveIt calibration | Camera mount moves |
| Multi-camera alignment | Views that do not line up | Shared board or robot as reference | OpenCV, Isaac ROS multi-camera | Any camera moves |

The next section is perception pipelines (how models are chained).

## 2 · Perception pipelines (how models are chained)

The common recipes that turn camera images into something the grasp planner and motion planner can use.

### Known-object pick-and-place

*Pipeline · Standard practice*

**What it is.** Detect the object, cut it out, read depth, estimate its exact 6D pose, then look up a grasp defined on its 3D model and plan the move.

**In practice.** NVIDIA's Isaac pick-and-place workflow chains a detector, FoundationPose and cuMotion. Workr Labs and Intrinsic run versions of this in factory cells.

### Open-vocabulary picking

*Pipeline · Emerging*

**What it is.** The target is given in words ("the blue cup"). A text-prompted model finds and outlines it, the masked depth becomes a point cloud, and a grasp model picks a grip.

**In practice.** Typically SAM 3 (or the older Grounded-SAM) + depth + a grasp model such as GraspGen-X or AnyGrasp. Mostly research and pilots in homes and labs.

### Mixed-item bin picking

*Pipeline · Common*

**What it is.** Piles of different items with no CAD models: split the pile into items, find a good suction or grip spot on the top item, pick, then take a new image.

**In practice.** Common in warehouse piece picking, usually with high-accuracy 3D cameras (structured light) and suction grippers. Re-imaging after each pick handles items that shift.

### Visual servoing

*Closed loop · Common*

**What it is.** The camera keeps watching while the arm moves, and the arm corrects itself based on what it sees, instead of planning once and moving blind.

**In practice.** Used for the final approach, insertion and moving targets on conveyors. Feeds from pose tracking (for example FoundationPose tracking mode) or markers.

### 3D map for collision avoidance

*Scene · Common*

**What it is.** Fuses depth frames into a 3D map of the workcell so the planner knows where obstacles, and people, are.

**In practice.** nvblox (Isaac ROS) and cuRoboV2's depth mapper on GPU, or OctoMap inside MoveIt on CPU.

### Visual inspection

*Pipeline · Standard practice*

**What it is.** The arm moves a camera to set viewpoints and checks for defects, missing parts or wrong labels.

**In practice.** Often uses anomaly-detection models trained only on good parts, so you do not need examples of every defect. Very common in factories.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Pipeline | Steps | Typical models / tools | Use when | Real example |
|---|---|---|---|---|
| Known-object pick | Detect → mask → depth → 6D pose → grasp → plan | RT-DETR or YOLO26, SAM 3, FoundationPose, cuMotion | You have CAD or reference photos | Isaac pick-and-place; Workr Labs bin picking |
| Open-vocabulary pick | Text → mask → point cloud → grasp → plan | SAM 3, Depth Anything 3, GraspGen-X / AnyGrasp | Items change often, task given in words | Research home robots, pilots |
| Mixed-item bin picking | Segment pile → pick point → pick → re-image | Instance segmentation, suction-point scoring | Warehouse piece picking, no CAD | Warehouse picking cells |
| Visual servoing | See → compare to target → correct → repeat | Pose tracking, markers | Final approach, insertion, conveyors | Conveyor tracking, insertion |
| 3D collision map | Depth frames → voxel map → planner | nvblox, cuRoboV2 mapper, OctoMap | Changing scenes, people nearby | Isaac Manipulator workflows |
| Visual inspection | Move camera → image → anomaly score | Anomaly-detection models | Quality checks on parts and assemblies | Factory inspection cells |

The next section is getting training data.

## 3 · Getting training data

Most of the effort in a real project goes here. These are the ways teams avoid labelling thousands of images by hand.

### Synthetic data + domain randomisation

*Data · Standard practice*

**What it is.** Render millions of labelled images in simulation with random textures, lights and poses, so the model learns to ignore those and works on real images.

**In practice.** Isaac Sim Replicator and BlenderProc. FoundationPose was trained only on synthetic data.

### Auto-labelling with big models

*Data · Common*

**What it is.** A large model (SAM 3, Grounding DINO) labels your images, a person checks them, and you train a small fast model (YOLO26, RF-DETR) on the result.

**In practice.** Built into labelling tools such as Roboflow, CVAT and Label Studio. This is how most teams get a fast custom detector in days.

### Zero-shot / few-shot instead of training

*Data · Common*

**What it is.** Use a foundation model directly: a text prompt for SAM 3, or about 16 reference photos for FoundationPose. No training run.

**In practice.** Good for high-mix work where parts change weekly. Slower and less predictable than a trained small model.

### Fine-tuning a pretrained backbone

*Data · Common*

**What it is.** Start from strong features (DINOv3, DINOv2) and train a small head on a few hundred labelled images.

**In practice.** Standard for custom segmentation or keypoints when off-the-shelf models do not know your parts.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Technique | Labels needed | Speed to first result | Best for | Watch out for |
|---|---|---|---|---|
| Synthetic data | None (rendered) | Days to set up the scene | Pose, segmentation, rare views | Sim-to-real gap if renders look fake |
| Auto-labelling | Checking only | Days | Fast custom detectors | Label errors copied from the big model |
| Zero-shot / few-shot | None or ~16 photos | Hours | High-mix, changing parts | Speed, consistency |
| Fine-tuning a backbone | Hundreds of images | Days | Custom parts and keypoints | Overfitting to one cell's lighting |

The next section is handling hard cases.

## 4 · Handling hard cases

Where vision for arms usually breaks, and what teams do about it.

### Transparent and shiny objects

*Hard case · Emerging*

**What it is.** Depth cameras return holes or wrong values on glass, mirrors and polished metal.

**In practice.** Depth completion (LingBot-Depth 2.0), learned stereo depth (FoundationStereo, now in Isaac ROS), polarisation cameras, or diffuse lighting.

### Clutter and occlusion

*Hard case · Common*

**What it is.** Objects hide each other, so masks and poses are partial.

**In practice.** Add a second view (move the wrist camera or add a camera), pick the top item first and re-image, or use models that predict the hidden part.

### Lighting changes

*Hard case · Standard practice*

**What it is.** Sunlight, shadows and reflections change how objects look across the day.

**In practice.** Active illumination (structured light, IR projectors), controlled cell lighting, HDR cameras, and lighting variation in training data.

### Moving targets

*Hard case · Common*

**What it is.** Parts on a conveyor move between the image and the grasp.

**In practice.** Track the part and predict where it will be; trigger the camera from the conveyor encoder so timing is known.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Problem | Why it happens | Main fixes | Cost of the fix |
|---|---|---|---|
| Transparent / shiny | Light passes through or bounces off | Depth completion, learned stereo, polarisation | Low (software) to medium (new camera) |
| Clutter / occlusion | Objects block each other | Second view, re-image after each pick | Extra cycle time or extra camera |
| Lighting changes | Appearance shifts | Active light, cell lighting, training variation | Low to medium |
| Moving targets | Time gap between image and grasp | Tracking + prediction, encoder triggers | Low (software) |

The next section is running it on the robot.

## 5 · Running it on the robot

A model that works on a workstation often needs work to run fast and reliably on the robot's own computer.

### Model optimisation

*Deploy · Standard practice*

**What it is.** Make models smaller and faster: lower precision (FP16, INT8), compiled engines, and distilling big models into small ones.

**In practice.** TensorRT on NVIDIA Jetson, OpenVINO on Intel, ONNX Runtime elsewhere. Usually a 2–5× speed-up with little accuracy loss.

### Edge vs cloud split

*Deploy · Common*

**What it is.** Fast models (detection, pose, tracking) run on the robot; slow ones (reasoning models) run on a server or in the cloud.

**In practice.** Typical setup: Jetson on the robot for perception, a GPU server or API for planning. Keeps the control loop independent of the network.

### End-to-end latency budget

*Deploy · Standard practice*

**What it is.** Time the whole loop (camera → model → plan → move), not just the model, and decide which steps can run in parallel.

**In practice.** Profile each stage. Camera exposure, data copying and planning often cost as much as the network itself.

### Compare

The table puts the items above side by side, to choose quickly. Each row is one item.

| Technique | What it buys | Tools | Trade-off |
|---|---|---|---|
| Model optimisation | 2–5× faster, less memory | TensorRT, OpenVINO, ONNX Runtime | Some accuracy loss, re-validation needed |
| Edge vs cloud split | Fast local loop + smart remote planning | Jetson + server or API | Network dependency for planning |
| Latency budget | Finds the real bottleneck | Profilers, ROS 2 tracing | Engineering time |

The notes below give the sources.

## Notes and sources

Status labels: **Standard practice** means expected in most real projects; **Common** means widely used but not universal; **Emerging** means mostly research or early pilots.

- [Isaac ROS manipulation concepts and workflows (NVIDIA)](https://nvidia-isaac-ros.github.io/concepts/manipulation/index.html)
- [Workr Labs case study (NVIDIA)](https://www.nvidia.com/en-us/case-studies/robot-retasking-in-high-mix-manufacturing-with-workr-labs/)
- [Isaac ROS 5.0 announcement (FoundationStereo, FoundationPose)](https://blogs.nvidia.com/blog/isaac-ros-5-0-agentic-open-source-robotics/)

← [CLIP / SigLIP](03_architecture-overviews/18_clip-siglip.md) · [Vision frameworks & tools for robot arms](05_vision-frameworks-and-tools-for-robot-arms.md) →
