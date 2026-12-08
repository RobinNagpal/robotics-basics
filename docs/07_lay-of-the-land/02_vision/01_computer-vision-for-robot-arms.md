# Computer vision for robot arms

How the robot sees: finding objects, outlining them, judging depth, and working out exact position and angle so the arm can reach and grasp. Models, Techniques & Pipelines and Frameworks & Tools are filled in.

The facts here are as of November 2026.

## Contents

1. [What this chapter holds](#what-this-chapter-holds)
2. [Still to come](#still-to-come)

## What this chapter holds

The chapter has these parts, in reading order:

- [Models](02_vision-models-now-next-and-recently-retired.md). Vision models for detection, segmentation, depth, 3D, 6D pose and video features.
- [Techniques & Pipelines](04_vision-techniques-and-pipelines-for-robot-arms.md). Calibration, how models are chained into pick-and-place pipelines, getting training data, hard cases, running on the robot.
- [Frameworks & Tools](05_vision-frameworks-and-tools-for-robot-arms.md). ROS 2, Isaac ROS, OpenCV, Open3D, training and inference tools, labelling, simulation, viewers and camera SDKs.

Some parts of this area are not written yet, so the next section names them.

## Still to come

These parts are placeholders for later:

- **Sensors & Cameras**. RGB, RGB-D, stereo, time-of-flight and wrist cameras, and how to choose them.
- **Datasets & Benchmarks**. Data used to train and compare vision models for manipulation.

Start with [models](02_vision-models-now-next-and-recently-retired.md).

← [What goes into a robot arm today](../01_what-goes-into-a-robot-arm-today.md) · [Vision models: now, next and recently retired](02_vision-models-now-next-and-recently-retired.md) →
