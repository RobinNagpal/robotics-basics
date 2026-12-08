# Vision models: now, next and recently retired

Three groups. **Current**: what teams use in 2026. **Upcoming**: what is new or still maturing. **Recent past**: models that were very useful until 2024–25 but have now been overtaken. Older models are left out on purpose. Only models whose main job is seeing are kept here.

The facts here are as of November 2026.

**Moved out of Vision.** These use camera images but their main job is not seeing, so they now live in other areas: [Gemini Robotics ER 2](../04_action-and-policies/04_architecture-overviews/01_gemini-robotics-er-2.md) → Action & Policies · [Cosmos Reason 2](../04_action-and-policies/04_architecture-overviews/02_cosmos-reason-2.md) → Action & Policies · [World foundation models](../04_action-and-policies/04_architecture-overviews/03_world-foundation-models.md) → Action & Policies · [3D-native robot perception](../04_action-and-policies/04_architecture-overviews/04_3d-native-robot-perception.md) → Action & Policies · [Gemini Robotics-ER 1.5 / 1.6](../04_action-and-policies/04_architecture-overviews/05_gemini-robotics-er-1-5-1-6.md) → Action & Policies · [Visuo-tactile foundation models](../06_touch-and-force-sensing/03_architecture-overviews/02_visuo-tactile-foundation-models.md) → Touch & Force Sensing.

## Contents

1. [Story chart](#story-chart)
2. [Current models (2026)](#current-models-2026)
3. [Upcoming models (watch list)](#upcoming-models-watch-list)
4. [Recent past (overtaken by 2026)](#recent-past-overtaken-by-2026)
5. [Notes and sources](#notes-and-sources)

## Story chart

The chart puts every model on this page into its group. Each name links to the model's architecture overview.

- **Current · 2026** (9 items): [SAM 3](03_architecture-overviews/01_sam-3.md), [SAM 3D](03_architecture-overviews/02_sam-3d.md), [DINOv3](03_architecture-overviews/03_dinov3.md), [Depth Anything 3](03_architecture-overviews/04_depth-anything-3.md), [YOLO26](03_architecture-overviews/05_yolo26.md), [RF-DETR](03_architecture-overviews/06_rf-detr.md), [FoundationPose](03_architecture-overviews/07_foundationpose.md), [LingBot-Vision + LingBot-Depth 2.0](03_architecture-overviews/08_lingbot-vision-lingbot-depth-2-0.md), [V-JEPA 2.1](03_architecture-overviews/09_v-jepa-2-1.md).
- **Upcoming** (2 items): [Intrinsic Vision Model](03_architecture-overviews/10_intrinsic-vision-model.md), [4D point tracking](03_architecture-overviews/11_4d-point-tracking.md).
- **Recent past** (7 items): [SAM 2](03_architecture-overviews/12_sam-2.md), [DINOv2](03_architecture-overviews/13_dinov2.md), [Depth Anything V2](03_architecture-overviews/14_depth-anything-v2.md), [Grounding DINO / OWLv2](03_architecture-overviews/15_grounding-dino-owlv2.md), [YOLOv8 / YOLO11](03_architecture-overviews/16_yolov8-yolo11.md), [DUSt3R / MASt3R](03_architecture-overviews/17_dust3r-mast3r.md), [CLIP / SigLIP](03_architecture-overviews/18_clip-siglip.md).

The sections below take the groups one at a time, starting with the models in use today.

## Current models (2026)

What robotics teams actually use today. Most real systems chain several of these together, for example YOLO26 or SAM 3 to find the object, Depth Anything 3 for depth, and FoundationPose for exact pose.

### SAM 3

*Meta · Nov 2025 · Segmentation + tracking*

**What it is.** A model that finds, outlines and tracks objects in images and video. You can prompt it with a click, a box, a short phrase like "red mug", or an example image, and it returns a pixel mask for every matching object.

**How it is different.** Earlier SAM versions only cut out what you clicked. SAM 3 understands concepts in words, so "all screwdrivers" works without clicks. A detector and a tracker share one encoder, and it runs about 30 ms per image on a data-center GPU even with 100+ objects. It is heavy for small on-robot chips.

[Architecture overview of SAM 3](03_architecture-overviews/01_sam-3.md)

### SAM 3D

*Meta · Nov 2025 · Single-image 3D shape*

**What it is.** Turns one photo of an object into a full 3D shape with texture, including the sides the camera cannot see.

**How it is different.** Older pipelines needed many views or a CAD file. SAM 3D guesses the hidden back from what it has learned, so you get a usable mesh from one shot. It is a best guess, so it is less exact than a real 3D scan.

[Architecture overview of SAM 3D](03_architecture-overviews/02_sam-3d.md)

### DINOv3

*Meta · Aug 2025 · Vision backbone (features)*

**What it is.** A "backbone": it turns an image into rich feature maps that other models build on for detection, segmentation, depth or robot policies. It learned without labels from about 1.7 billion images. The largest version has 7B parameters, with smaller distilled versions.

**How it is different.** Compared with DINOv2 it gives much sharper per-pixel features at high resolution, so it works well frozen with only a small head on top. It does nothing on its own; you always add a task head.

[Architecture overview of DINOv3](03_architecture-overviews/03_dinov3.md)

### Depth Anything 3

*ByteDance Seed · Nov 2025 · Depth + camera pose*

**What it is.** Predicts depth and camera position from one image, several images, or a video, and gives geometry that is consistent across views so it can be fused into a 3D point cloud.

**How it is different.** Depth Anything V2 worked on single images only. Version 3 handles any number of views and recovers depth and camera poses together, replacing separate reconstruction steps. It is still an estimate, so a good stereo or depth camera is more exact up close.

[Architecture overview of Depth Anything 3](03_architecture-overviews/04_depth-anything-3.md)

### YOLO26

*Ultralytics · Jan 2026 · Real-time detection*

**What it is.** The newest YOLO family. One family does boxes, masks, pose keypoints, rotated boxes and classification in real time, in sizes from Nano to X-Large. YOLOE-26 adds text-prompted detection.

**How it is different.** It drops the NMS clean-up step, so latency is steadier, and it is tuned for CPUs and edge chips. Reported 40.9–57.5 COCO mAP at 1.7–11.8 ms on a T4 GPU. The licence is AGPL, so commercial products need a paid licence.

[Architecture overview of YOLO26](03_architecture-overviews/05_yolo26.md)

### RF-DETR

*Roboflow · Mar 2025 (ICLR 2026) · Real-time detection*

**What it is.** A real-time detection transformer for boxes, masks and keypoints, built on a DINOv2 backbone, in sizes from Nano to 2XL.

**How it is different.** It scores higher than YOLO26 on COCO (48.4–59.9 vs 39.9–56.3 mAP) and transfers better to new kinds of images. Most sizes are Apache 2.0, so free for commercial use. The biggest sizes are slower than the smallest YOLOs.

[Architecture overview of RF-DETR](03_architecture-overviews/06_rf-detr.md)

### FoundationPose

*NVIDIA · 2024, still standard · 6D object pose*

**What it is.** Finds and tracks the exact 3D position and rotation (6D pose) of an object it was never trained on, using a CAD model or a few reference photos plus a depth camera.

**How it is different.** Older pose methods had to be trained for each object. This one works on new objects straight away and switches to fast tracking after the first estimate. It needs depth input and an object mask, often from SAM 3.

[Architecture overview of FoundationPose](03_architecture-overviews/07_foundationpose.md)

### LingBot-Vision + LingBot-Depth 2.0

*Robbyant (Ant Group) · Jul 2026 · Spatial backbone + depth repair*

**What it is.** LingBot-Vision is a backbone trained to keep fine spatial detail such as edges and depth jumps. LingBot-Depth 2.0, built on it, fills holes in depth-camera output, especially on glass, mirrors and shiny metal.

**How it is different.** Most backbones focus on what things are; this one is trained on where boundaries are. It matches DINOv3 on a standard depth test with far fewer parameters, and halves depth error over v1 in hard indoor scenes. Open under Apache 2.0, but newer with a smaller user base.

[Architecture overview of LingBot-Vision + LingBot-Depth 2.0](03_architecture-overviews/08_lingbot-vision-lingbot-depth-2-0.md)

### V-JEPA 2.1

*Meta FAIR · Mar 2026 · Video world-model encoder*

**What it is.** A video model trained without labels on over a million hours of video. It learns how scenes change over time, and its features can be used for understanding, prediction and planning.

**How it is different.** V-JEPA 2 learned scene-level features. Version 2.1 trains every image patch, so features are dense and local, which helps depth, segmentation and reportedly improves grasp success by about 20%. It is research-oriented rather than plug-and-play.

[Architecture overview of V-JEPA 2.1](03_architecture-overviews/09_v-jepa-2-1.md)

### Compare: Current models (2026)

Which one to use when, with example arm-robot uses and whether each is used in real products yet. Each row is one model from this group, and the last column says how far it is used.

| Model | Main job | Input → output | Speed / size | Licence | Pick it when… | Example arm-robot use | Real-world status |
|---|---|---|---|---|---|---|---|
| SAM 3 | Outline + track any object named in words | Image/video + text, click or box → masks + IDs | ~30 ms/image on H200 GPU; large | Open weights (SAM licence) | You need exact object outlines and the object list changes often | "Pick all the bolts": mask every part on a messy tray before grasp planning | In real products |
| SAM 3D | 3D shape from one photo | 1 RGB image → textured 3D mesh | GPU, seconds per object | Open weights | No CAD model exists and you only have a photo | Make a quick mesh of an unknown item so the grasp planner or pose model can use it | In real products |
| DINOv3 | General feature extractor | Image → dense feature map | Sizes up to 7B; distilled small versions | Open (commercial allowed) | You are building your own head or policy and want strong frozen features | Shared encoder for a robot policy; match parts across views by features | In real products |
| Depth Anything 3 | Depth + camera pose | 1 to many RGB images → depth + poses | GPU; several sizes | Open weights (check size) | Only plain RGB cameras, or depth sensor is missing/far | Add depth to an RGB wrist camera; rebuild a workcell in 3D from a few photos | Mostly research |
| YOLO26 | Fast boxes, masks, keypoints | Image → boxes/masks/poses | 1.7–11.8 ms on T4; runs on CPU/edge | AGPL (paid for commercial) | Known object classes, tight latency, small edge computer | Spot known parts on a conveyor at high frame rate on a Jetson | In real products |
| RF-DETR | Accurate real-time detection | Image → boxes/masks/keypoints | Real-time; Nano to 2XL | Apache 2.0 (XL/2XL differ) | You fine-tune on your own small dataset and need a permissive licence | Custom detector for your factory's parts in a commercial product | Early adopters |
| FoundationPose | Exact 6D pose + tracking | RGB-D + mask + CAD or ref photos → 6D pose | Real-time in tracking mode | NVIDIA source licence | Millimetre-level placement on objects never seen in training | Peg-in-hole, kitting, assembly, tracking an object while the arm moves | In real products |
| LingBot-Vision / Depth 2.0 | Fix bad depth on tricky surfaces | RGB + raw depth → clean dense depth | ViT S to G sizes | Apache 2.0 | Depth camera fails on glass, mirrors, shiny metal | Grasping clear cups, chrome tools, shrink-wrapped packs | Early adopters |
| V-JEPA 2.1 | Learn motion and predict next frames | Video → dense spatio-temporal features | 1B–2B, plus distilled small | Open code and weights (research) | You want a video encoder for planning or policy learning | Predict outcome of a push before acting; detect contact events in video | Mostly research |

Those are the models in use today. The next section turns to what is coming next.

## Upcoming models (watch list)

New directions that are announced, in limited release, or still at research stage in late 2026. They are likely to matter for robot vision soon but are not yet the default.

### Intrinsic Vision Model

*Intrinsic (Alphabet) · Announced early 2026 · Industrial perception foundation model*

**What it is.** A perception foundation model aimed at factory work: recognising and locating industrial parts with production-grade reliability. It was launched alongside Intrinsic's "AI for Industry" developer challenge.

**How it is different.** Most open models are built for everyday images. This one targets industrial accuracy and reliability, and comes inside a commercial robotics platform rather than as free weights. Access is still limited.

[Architecture overview of Intrinsic Vision Model](03_architecture-overviews/10_intrinsic-vision-model.md)

### 4D point tracking

*e.g. SpatialTrackerV2 · 2025 → maturing · Track any point in 3D over time*

**What it is.** Models that follow any point in a video through 3D space and time, giving dense motion for the whole scene, including soft or moving objects.

**How it is different.** Classic tracking follows whole objects in 2D. 4D trackers follow every point in 3D, which is what you need for cloth, cables and food. Speed and robustness are still improving.

[Architecture overview of 4D point tracking](03_architecture-overviews/11_4d-point-tracking.md)

### Compare: Upcoming models (watch list)

What each direction adds and what to watch. Each row is one model from this group, and the last column says how far it is used.

| Model / direction | What it adds | Status (Nov 2026) | Will be useful for | Watch for | Real-world status |
|---|---|---|---|---|---|
| Intrinsic Vision Model | Factory-grade part detection and pose | Announced; limited access via Intrinsic platform | Bin picking and assembly without per-part training | Wider release, pricing, benchmark results | Mostly research |
| 4D point tracking | Dense 3D motion of every point | Research to early use | Cloth folding, cable routing, food handling | Real-time speed on robot hardware | Mostly research |

Those are the directions to watch. The next section looks back at the models that were recently overtaken.

## Recent past (overtaken by 2026)

Very useful models from 2023–2025 that have now been replaced by newer versions. Many are still found in older code and are fine when you need something lighter.

### SAM 2

*Meta · Jul 2024 · Click-based segmentation + video*

**What it is.** Segments and tracks objects in images and video from clicks or boxes. It became the standard way to get masks for robot grasping in 2024–25.

**How it is different.** It has no understanding of text, so you must click or give a box. SAM 3 added word-based concepts and finds all instances. SAM 2 is still lighter and fine for click-to-segment.

Replaced by **SAM 3**.

[Architecture overview of SAM 2](03_architecture-overviews/12_sam-2.md)

### DINOv2

*Meta · 2023 · Vision backbone*

**What it is.** The go-to self-supervised backbone of 2023–25. It sits inside many models, including RF-DETR, LingBot-Depth v1 and OpenVLA.

**How it is different.** Its per-pixel features are weaker than DINOv3's at high resolution. Still widely used because so much existing code is built on it.

Replaced by **DINOv3, LingBot-Vision**.

[Architecture overview of DINOv2](03_architecture-overviews/13_dinov2.md)

### Depth Anything V2

*HKU / TikTok · Jun 2024 · Single-image depth*

**What it is.** Predicts a depth map from a single RGB image, quickly and robustly. It was the default monocular depth model in 2024–25.

**How it is different.** Works on one image at a time and gives relative depth. Version 3 handles many views and camera poses together. V2 is still handy when you want something small and fast.

Replaced by **Depth Anything 3**.

[Architecture overview of Depth Anything V2](03_architecture-overviews/14_depth-anything-v2.md)

### Grounding DINO / OWLv2

*IDEA / Google · 2023–2024 · Open-vocabulary detection*

**What it is.** Detect objects from a text prompt ("find the blue cup"), giving boxes for things never in the training labels. Often paired with SAM as "Grounded-SAM".

**How it is different.** Two-model pipelines were slow and boxes only. SAM 3 does text-to-mask in one model and roughly doubles concept-segmentation accuracy; YOLOE-26 does fast text-prompted detection.

Replaced by **SAM 3, YOLOE-26**.

[Architecture overview of Grounding DINO / OWLv2](03_architecture-overviews/15_grounding-dino-owlv2.md)

### YOLOv8 / YOLO11

*Ultralytics · 2023 / 2024 · Real-time detection*

**What it is.** The workhorse real-time detectors of 2023–25, used in countless conveyor and bin-picking systems.

**How it is different.** They need the NMS clean-up step, which adds variable delay in busy scenes. YOLO26 removes it and is faster on CPUs; RF-DETR is more accurate.

Replaced by **YOLO26, RF-DETR**.

[Architecture overview of YOLOv8 / YOLO11](03_architecture-overviews/16_yolov8-yolo11.md)

### DUSt3R / MASt3R

*Naver Labs · 2024 · 3D from uncalibrated images*

**What it is.** Built a 3D point cloud from photos with no known camera settings, which made quick 3D scene capture much easier.

**How it is different.** They work on image pairs and need a slow alignment step for many images. Newer models handle many views in one pass.

Replaced by **VGGT, Depth Anything 3**.

[Architecture overview of DUSt3R / MASt3R](03_architecture-overviews/17_dust3r-mast3r.md)

### CLIP / SigLIP

*OpenAI / Google · 2021 / 2023 · Image–text embeddings*

**What it is.** Image encoders that link pictures and words. They were the vision part inside many VLMs and robot models such as OpenVLA and π0.

**How it is different.** Good at "what is this", weaker at "exactly where". Newer encoders keep more spatial detail and are now preferred.

Replaced by **SigLIP 2, Perception Encoder**.

[Architecture overview of CLIP / SigLIP](03_architecture-overviews/18_clip-siglip.md)

### Compare: Recent past (overtaken by 2026)

What each one did and when it is still fine to use. Each row is one model from this group, and the last column says how far it is used.

| Model | Replaced by | Why it was so useful | Still OK when… | Use case it served | Real-world status |
|---|---|---|---|---|---|
| SAM 2 | SAM 3 | First strong click-to-mask for images and video | You click or box targets yourself and want a lighter model | Mask the target object before grasping; track it in video | In real products |
| DINOv2 | DINOv3, LingBot-Vision | Strong label-free features for everything | Your existing pipeline already uses it | Backbone in detectors, depth models, VLAs | In real products |
| Depth Anything V2 | Depth Anything 3 | Fast, robust depth from one image | You need small, quick single-frame depth | Rough depth from an RGB-only camera | In real products |
| Grounding DINO / OWLv2 | SAM 3, YOLOE-26 | Find objects by text without retraining | Boxes are enough and you have the pipeline running | "Find the blue cup" → box → SAM mask → grasp | In real products |
| YOLOv8 / YOLO11 | YOLO26, RF-DETR | Easy to train, fast, huge community | Legacy systems that work well | Conveyor sorting, bin picking of known parts | In real products |
| DUSt3R / MASt3R | VGGT, Depth Anything 3 | 3D from photos with no calibration | Two-view matching or small offline jobs | Quick 3D capture of a workcell | Mostly research |
| CLIP / SigLIP | SigLIP 2, Perception Encoder | Linked images and language | Image search, simple zero-shot labels | Vision encoder inside early VLAs | In real products |

That ends the models. The notes below give the sources.

## Notes and sources

Dates are first public release. Speed figures are as reported by the model makers and depend on hardware. "Upcoming" entries are directions to watch, not settled standards.
- [SAM 3: Segment Anything with Concepts (Meta)](https://arxiv.org/abs/2511.16719)
- [YOLO26 analysis (arXiv)](https://arxiv.org/abs/2601.12882) · [RF-DETR vs YOLO26 (Roboflow)](https://playground.roboflow.com/models/compare/rf-detr-vs-yolo26)
- [V-JEPA 2.1 (Meta FAIR)](https://arxiv.org/abs/2603.14482)
- [LingBot-Depth 2.0 and LingBot-Vision (Robbyant)](https://www.roboticstomorrow.com/news/2026/07/07/robbyant-unveils-lingbot-depth-20-and-lingbot-vision-to-redefine-robotic-spatial-perception/26812/)
- [FoundationPose (NVIDIA)](https://research.nvidia.com/publication/2024-06_foundationpose-unified-6d-pose-estimation-and-tracking-novel-objects)
- [Intrinsic Vision Model announcement](https://roboticsandautomationnews.com/tag/intrinsic-ai/)

← [Computer vision for robot arms](01_computer-vision-for-robot-arms.md) · [SAM 3](03_architecture-overviews/01_sam-3.md) →
