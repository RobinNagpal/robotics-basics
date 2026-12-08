# YOLO: one look, a grid of guesses

The page before this one, [ResNet](02_resnet.md), built a deep stack of
convolutional layers that turns a picture into feature maps. Feature maps describe
what is in a picture, but a robot arm needs more than a description. It needs to
know where each object is, so that it can reach for it. This page shows the first
network in the chapter that answers *where*. It is called **YOLO**, short for "You
Only Look Once", and the name is the whole idea: it finds every object in a picture
in a single pass through one network.

The job YOLO does is called **object detection**. For every object in the picture,
a detector gives a **box**, which is a rectangle drawn tightly round the object, and
a **class**, which is the object's name, such as "dog" or "car". [Detection and
segmentation](../09_models-that-see/02_detection-and-segmentation.md#1-four-jobs-that-are-easy-to-confuse)
separated detection from the jobs it is easily confused with, and explained how a
box is scored. This page opens one detector up.

The page answers four questions. What are the four steps YOLO takes from a picture
to a set of labelled boxes? How does a grid let one network make all its guesses at
once? What do the layers of the first YOLO look like, from the picture to the
output? And what do the 30 numbers that each grid cell outputs mean?

## Contents

1. [Why looking once matters](#1-why-looking-once-matters)
2. [YOLO in four steps](#2-yolo-in-four-steps)
3. [The same steps, one at a time](#3-the-same-steps-one-at-a-time)
4. [The first YOLO, from input to output](#4-the-first-yolo-from-input-to-output)
5. [The head: from features to the answer grid](#5-the-head-from-features-to-the-answer-grid)
6. [What the 7 × 7 × 30 output means](#6-what-the-7--7--30-output-means)
7. [What later versions changed](#7-what-later-versions-changed)
8. [Using it in Python](#8-using-it-in-python)

---

## 1. Why looking once matters

YOLO is easiest to understand next to the method it replaced, so this section starts
there. An earlier family of detectors, called **R-CNN** (region-based CNN), worked
in two stages. First, a separate method proposed about 2,000 regions of the picture
that might hold an object. Then a CNN looked at each region on its own and said
what, if anything, was in it. That is about 2,000 passes through a CNN for one
picture, so it was slow.

The diagram below draws those two stages as four panels. Read them from left to
right. Panel 1 is the input picture. Panel 2 covers it with region guesses, many of
which overlap or hold nothing. Panel 3 cuts out each region and sends every crop
through the same CNN, which asks "dog? car? none?" about each one. Panel 4 keeps the
best labelled boxes, here "dog 94%" and "car 90%". The coral box under the panels
names the weak spot.

[How R-CNN works. Read the four panels from left to right.](../../images/how-vision-networks-see/yolo/r-cnn.html "diagram")

The answer at the end is good. The cost is in panel 3, because the same CNN runs
about 2,000 times on one picture, and most of those crops hold nothing at all.

YOLO, published in 2015, turned detection into one pass. The whole picture goes
through one CNN once, and the network's output already holds every box and every
class. For a robot, speed is not a luxury. A camera gives a new picture many times
a second, and the arm has to react to what is there now, not to what was there a
second ago.

So the question is how a single pass can produce many boxes at once. The next
section gives the answer in four steps.

## 2. YOLO in four steps

The last section said YOLO finds everything in one pass. This section shows the
four steps of that pass as one picture, before the next section goes through them
one at a time.

Read the diagram below from left to right. Its four panels are the four steps, and
the strip under them lists what each grid cell outputs.

[YOLO overview in four steps. Read the four panels from left to right.](../../images/how-vision-networks-see/yolo/yolo-in-four-steps.html "diagram")

In step 1, the input is a picture with a dog and a car. In step 2, one CNN looks at
the picture once. Its layers are convolutions, often built in the ResNet style from
[the last page](02_resnet.md). In step 3, the network's output is a grid, and every
cell of the grid guesses some boxes. In step 4, the guesses are cleaned up so that
only the best box for each object is kept. The result is one labelled box per
object: "dog 92%" and "car 88%", where each percentage is how sure the network is.

The grid in step 3 is the idea that makes one pass enough, so the next section slows
down and follows it step by step.

## 3. The same steps, one at a time

The last section showed the four steps at once. The diagram below animates the same
detection in six steps, and the extra steps open up what happens inside the grid.
Press **Next** to move through them.

[How YOLO detects objects, step by step. Press "Next" to move through the six steps.](../../images/how-vision-networks-see/yolo/yolo-step-by-step.html "diagram")

In step 1, YOLO takes the whole picture and looks at it once, in a single pass
through one CNN.

In step 2, the picture is split into a grid. The diagram uses 4 by 4 so that it
stays readable, and real versions use finer grids, such as 13 by 13. The key rule is
that **each cell is responsible for the objects whose centre falls inside it**. That
rule is what lets every cell work at the same time: no two cells argue over the same
object, because an object has only one centre.

In step 3, each cell predicts three kinds of thing. It predicts a few **boxes**,
each given as x, y, width and height, which say *where*. It predicts a
**confidence** for each box, a number from 0 to 1 that says how sure the cell is
that the box holds an object. And it predicts **class scores**, which say *what* the
object is, such as dog 0.95 and car 0.05. The red cell in the diagram holds the
dog's centre, so it is the cell that predicts the dog.

In step 4, the class scores are drawn as a map. Orange cells think "dog" and blue
cells think "car". This shows that every cell says something, even where there is
no object centre.

In step 5, all the cells together produce many overlapping boxes. Strong guesses
are drawn solid and weak guesses dashed. Several neighbouring cells can see the
same dog, so the dog gets several boxes.

In step 6, the guesses are cleaned up in two moves. Weak boxes, those with low
confidence, are dropped. Then, among boxes that overlap a lot and name the same
class, only the most confident is kept. This second move is called **non-maximum
suppression**, often shortened to NMS. [Why a detector guesses many
times](../09_models-that-see/02_detection-and-segmentation.md#3-why-a-detector-guesses-many-times)
follows NMS on real guesses, and shows what happens when its overlap threshold is
set too high or too low. The result here is one box per object, all from one look.

Those six steps describe what YOLO does. The next section shows the layers that do
it, using the first version of YOLO, because its numbers are small enough to follow.

## 4. The first YOLO, from input to output

The last section described YOLO's output as a grid of guesses. This section shows
the network that produces that grid, using the first version, now called YOLO v1.

The diagram below shows YOLO v1 from left to right. The first part is the
**backbone**: 24 convolutional layers with pooling steps between them, drawn as five
blocks. The second part is the **head**: 2 fully connected layers that turn the
backbone's feature maps into the answer.

[YOLO v1 architecture, input to output. Read from left to right.](../../images/how-vision-networks-see/yolo/yolo-v1-architecture.html "diagram")

The table below gives the shape of the data after each part, in the order the data
flows. Read each shape as width × height × channels, as on [the ResNet
page](02_resnet.md#5-the-whole-network-a-stem-and-four-stages).

| Part | Shape |
|---|---|
| Input picture | 448 × 448 × 3 |
| Block 1 | 112 × 112 × 64 |
| Block 2 | 56 × 56 × 192 |
| Block 3 | 28 × 28 × 512 |
| Block 4 | 14 × 14 × 1024 |
| Block 5 | 7 × 7 × 1024 |
| 2 fully connected layers | 4096 numbers |
| Output | 7 × 7 × 30 |

The backbone follows the same pattern as a ResNet's stages. The picture gets
smaller, and the number of channels grows, so the network trades detail about
*where* for richer knowledge of *what*. It ends at a 7 by 7 grid, and that is not a
coincidence. The grid of the output is the grid of the last feature map: YOLO v1
uses a 7 by 7 grid of cells.

The head is where those 7 × 7 × 1024 features become the answer, and the next
section follows it step by step.

## 5. The head: from features to the answer grid

The last section ended with the backbone's 7 × 7 × 1024 feature maps. This section
shows how YOLO v1's head turns them into the 7 × 7 × 30 answer grid.

The diagram below shows the head as four numbered steps, from left to right.

[YOLO v1 head: from features to the answer grid. Follow the four numbered steps.](../../images/how-vision-networks-see/yolo/yolo-v1-head.html "diagram")

In step 1, the feature maps are **flattened**, which means their 7 × 7 × 1024 =
50,176 numbers are laid out as one long list. In step 2, a fully connected layer
turns that list into 4,096 numbers. Because it is fully connected, every output
number can use information from every part of the picture, so a cell's guess can
take the whole scene into account. In step 3, a second fully connected layer gives
exactly 1,470 numbers. In step 4, those 1,470 numbers are **reshaped** into a 7 by 7
grid with 30 numbers in each cell, because 7 × 7 × 30 = 1,470.

So the answer grid is just a list of 1,470 numbers arranged in a certain way. The
next section explains what each of a cell's 30 numbers means.

## 6. What the 7 × 7 × 30 output means

The last section reshaped the output into a 7 by 7 grid of 30 numbers each. This
section reads one cell's 30 numbers.

The diagram below shows the 448 by 448 picture cut into a 7 by 7 grid of regions,
and one highlighted region with its 30 numbers laid out beside it.

[What the 7×7×30 output means. One highlighted region and its 30 numbers.](../../images/how-vision-networks-see/yolo/yolo-output-grid.html "diagram")

Each region covers 448 ÷ 7 = 64 by 64 pixels. Its 30 numbers come in three groups.
The first 5 are the cell's first box guess: x and y, which give the box's centre
within the cell; w and h, which give its width and height compared with the whole
picture; and c, the box's confidence. The next 5 are a second box guess in the same
form, so each cell can offer two differently shaped boxes. The last 20 are class
scores, one for each of the 20 kinds of object YOLO v1 was trained on, such as dog,
car and person. The two boxes share these 20 scores, which means one cell can only
name one kind of object.

So 5 + 5 + 20 = 30 numbers per region, and 30 numbers × 49 regions is the whole
7 × 7 × 30 output. Every box YOLO v1 can ever draw is somewhere in that grid, which
is why one pass is enough.

YOLO v1 set the pattern, but it has limits that its successors worked on. The next
section names the main changes, without going into the newer versions in detail.

## 7. What later versions changed

The last section showed that each cell of YOLO v1 can name only one kind of object.
That limit, and others like it, are what later versions changed.

The first change was the grid. A 7 by 7 grid means one cell covers a large area, so
two small objects whose centres fall in the same cell cannot both be found. Later
versions use finer grids, such as 13 by 13, and they predict at several grid sizes
at once, a fine grid for small objects and a coarse one for large objects. That is
the idea of [features at several
sizes](../09_models-that-see/01_vision-backbones.md#5-features-at-several-sizes). The
second change was the head. Later versions dropped the fully connected layers and
predict each cell's numbers with convolutions, so the network is convolutional from
end to end.

The third change is the newest. Most versions still need non-maximum suppression
at the end to remove duplicate boxes, as
[YOLOv8 and YOLO11](../../07_lay-of-the-land/02_vision/03_architecture-overviews/16_yolov8-yolo11.md)
do. Some newer ones, such as
[YOLO26](../../07_lay-of-the-land/02_vision/03_architecture-overviews/05_yolo26.md),
are trained so that they output final boxes directly, with no clean-up step. The core
idea has stayed the same through all of them: one look at the picture, and a grid of
cells that each answer for their own area.

Before the next page, the last section of this page checks YOLO v1's numbers and
the clean-up step in NumPy.

## 8. Using it in Python

This page has two things worth checking by hand: how the 30 numbers of a cell are
laid out, and how non-maximum suppression picks one box per object. The program
below does both. Run it with `pixi run python <file>` from inside `code/`. Every
number in a comment is what the line really prints.

```python
import numpy as np

S, B, C = 7, 2, 20                       # grid, boxes per cell, classes
out = np.zeros((S, S, B * 5 + C))        # the 7 x 7 x 30 answer grid
print(out.shape, out.size)               # (7, 7, 30) 1470

row, col = 3, 2                          # one cell of the grid
cell = out[row, col]
box1, box2, classes = cell[0:5], cell[5:10], cell[10:30]
print(len(box1), len(box2), len(classes))         # 5 5 20
print(col * 448 // S, row * 448 // S, 448 // S)   # 128 192 64: where the cell sits, in pixels

def iou(a, b):
    """Overlap of two boxes given as (x1, y1, x2, y2), divided by their joint area."""
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = w * h
    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return inter / (area(a) + area(b) - inter)

# Four guesses: three for the dog, one for the car, each with its confidence.
boxes = [((40, 120, 200, 300), 0.92, 'dog'), ((50, 110, 210, 290), 0.75, 'dog'),
         ((30, 140, 180, 310), 0.40, 'dog'), ((260, 180, 420, 280), 0.88, 'car')]

def suppress(guesses, threshold=0.5):
    """Keep the best box, drop the ones that overlap it too much, repeat."""
    left = sorted(guesses, key=lambda g: -g[1])
    kept = []
    while left:
        best = left.pop(0)
        kept.append(best)
        left = [g for g in left if g[2] != best[2] or iou(g[0], best[0]) <= threshold]
    return kept

print(round(iou(boxes[0][0], boxes[1][0]), 2), round(iou(boxes[0][0], boxes[2][0]), 2))
# 0.79 0.7
print([(name, score) for _, score, name in suppress(boxes)])
# [('dog', 0.92), ('car', 0.88)]
```

The two weaker dog boxes overlap the best one by 0.79 and 0.70, which is more than
the threshold of 0.5, so both are removed. The car box names a different class, so
it is never compared with the dog boxes and it survives. The function `iou` is the
intersection over union from [what a box is, and how a guess is
scored](../09_models-that-see/02_detection-and-segmentation.md#2-what-a-box-is-and-how-a-guess-is-scored).
In practice you do not write this yourself. A library such as Ultralytics loads a
trained YOLO and returns the final boxes in one call.

YOLO answers *where* with a box, and a box is a rough answer: it holds the object
and some background too. The next page, [U-Net](04_u-net.md), asks how a network can
give the exact outline instead, by labelling every pixel as object or background.
