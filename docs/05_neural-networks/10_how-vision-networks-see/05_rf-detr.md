# RF-DETR: a detector with no clean-up step

The page before this one, [U-Net](04_u-net.md), closed the four networks built
from convolutions, which all see through small windows. This page turns to the
transformer, which [the transformer, step by
step](../06_the-transformer/02_the-transformer-step-by-step.md) explained with words:
every token looks at every other token and takes a mix of what they share. This
page brings that idea to pictures. It looks at **RF-DETR**, a detector built
from transformers that finds objects and draws a box round each one, the same job
as [YOLO](03_yolo.md). The difference is in how it ends. YOLO makes many guesses
for each object and then deletes the extras. RF-DETR is trained so that it never
makes the extras in the first place.

The page answers three questions. How does attention look at a picture differently
from a CNN filter? What happens inside RF-DETR, from the picture to the final
boxes? And why does it need no clean-up step, when YOLO does?

RF-DETR was made by Roboflow. Its name comes from **DETR**, short for detection
transformer, the family of detectors it belongs to. The idea of one answer per slot
already appeared in [set prediction: slots matched one to
one](../09_models-that-see/02_detection-and-segmentation.md#5-set-prediction-slots-matched-one-to-one).
This page shows the same idea inside one real model, with diagrams.

## Contents

1. [A CNN window and transformer attention](#1-a-cnn-window-and-transformer-attention)
2. [The RF-DETR pipeline, step by step](#2-the-rf-detr-pipeline-step-by-step)
3. [Why there are no duplicate boxes](#3-why-there-are-no-duplicate-boxes)
4. [What RF-DETR costs, compared with YOLO](#4-what-rf-detr-costs-compared-with-yolo)
5. [Using it in Python](#5-using-it-in-python)

---

## 1. A CNN window and transformer attention

The last page applied attention to words. This section applies it to the patches of
a picture, and puts it beside the CNN filter from [CNNs](01_cnn.md), so that you can
see what changes.

The diagram below shows the same picture twice, cut into a grid of 6 by 6 patches.
On the left, a CNN filter covers a 3 by 3 window, so the patch in its middle sees
only its 8 neighbours. On the right, one patch of the dog has a line to every other
patch in the picture. A thicker line means that the patch pays more attention to
that patch. The thickest lines go to the other patches of the same dog.

[CNN window vs transformer attention. Left: a CNN filter sees only a 3 by 3 window. Right: one patch has a line to every other patch, thicker to patches of the same dog.](../../images/how-vision-networks-see/rf-detr/cnn-window-vs-attention.html "diagram")

The two sides build the big picture in different ways. A CNN filter sees only what
is nearby. So it builds the big picture slowly, layer by layer, because each layer
up sees a slightly wider area. Attention lets each patch see all the others from
the very first layer. So a patch of the dog's head can find the patch of the dog's
tail straight away, even though they are far apart in the picture.

The patches are made the same way as in [the vision transformer, patch by
patch](../09_models-that-see/01_vision-backbones.md#2-the-vision-transformer-patch-by-patch).
The picture is cut into small squares, and each square becomes a list of numbers,
just as each word became a list of numbers on the last page.

So attention gives every patch a view of the whole picture. The next section
follows a picture through the whole of RF-DETR, to show how that view becomes a
set of boxes.

## 2. The RF-DETR pipeline, step by step

The last section showed what one attention layer sees. This section puts many such
layers into a full detector and follows a picture from start to finish.

The diagram below shows the pipeline in five steps, from left to right. Read it in
that order, because that is the order in which the data flows.

[The RF-DETR pipeline: image, patches, a pre-trained backbone, a decoder with 300 object queries, and the final boxes.](../../images/how-vision-networks-see/rf-detr/rf-detr-pipeline.html "diagram")

In step 1, the image comes in. In step 2, it is cut into patches. In step 3, the
patches go through the **backbone**, the shared part that turns the picture into
features. In RF-DETR the backbone is **DINOv2**, a vision transformer, so the
patches attend to each other as in the last section. DINOv2 was pre-trained on a
huge number of pictures before RF-DETR was ever built. So its features already
describe what is in a picture well, and the detector needs less training of its
own. The last page of this chapter, on DINOv3, shows how a backbone of this kind
learns without labels.

Step 4 is the **decoder**, and it is the part that makes RF-DETR different from
YOLO. The decoder holds 300 **object queries**. An object query is a learned list of
numbers that acts as one slot for one answer. Each query looks into the backbone's
features through attention and asks, in effect, "is there an object for me here?".
At the end, each query reports exactly one thing: an object's class and its box,
or "no object". In the diagram, query 1 reports the dog and its box, query 2
reports the car and its box, and queries 3 to 300 report "no object".

In step 5, the queries that found something are the final boxes. Nothing else
happens after the decoder.

So a picture goes in and a short list of boxes comes out, with no step in between
that deletes guesses. The next section explains why RF-DETR can stop there while
YOLO cannot.

## 3. Why there are no duplicate boxes

The last section ended the pipeline at the decoder's output. This section explains
why that output already has one box per object.

Recall how YOLO works, from [the same steps, one at a
time](03_yolo.md#3-the-same-steps-one-at-a-time). Each grid cell guesses boxes on its
own, so several cells near the dog all guess a box for the dog. Then a separate
step, **non-maximum suppression** (NMS), keeps the most confident box and deletes
the others that overlap it too much. NMS needs an overlap threshold chosen by hand.
If two real objects stand close together, NMS can delete one of them by mistake.

RF-DETR removes the cause instead. During training, each real object in a picture
is paired with exactly one query, the query whose answer fits it best. Every query
that was not paired with an object is trained to say "no object". So if two queries
both find the dog, only the better one keeps the dog, and the other is told that
the right answer was "nothing". After many pictures, the queries learn never to
answer twice for the same object. In the words of the diagram, each query claims at
most one object, so there are no duplicate boxes to clean up.

The queries can also avoid each other at run time, because in the decoder they
attend to each other as well as to the picture. So a query can see that another
query has already taken the dog.

The table below puts the two endings side by side. Read each row as one question
about how the final boxes are chosen.

| Question | YOLO | RF-DETR |
|---|---|---|
| Who makes a guess? | Every grid cell, for the objects near it | Every object query, anywhere in the picture |
| How many answers per object? | Several, from nearby cells | One |
| How are the extras removed? | NMS with a hand-chosen threshold | They are never made |
| Most answers say | A box with low confidence | "No object" |

So the one-to-one pairing during training is what lets RF-DETR skip the clean-up.
The next section asks what that design costs.

## 4. What RF-DETR costs, compared with YOLO

The last section showed what RF-DETR gains by its design. This section names what
it gives up, so that you can choose between the two kinds of detector.

The first cost is a fixed limit. A model with 300 queries can never report more
than 300 objects in one picture. For a robot looking at a table, that limit is
never reached, but it is still a limit that YOLO does not have.

The second cost is training. Early in training, the pairing of queries with objects
keeps changing, because no query is good at anything yet. That is why detectors of
the DETR family were long known to train slowly. RF-DETR reduces this cost by
starting from the pre-trained DINOv2 backbone, so the features are good from the
first step and only the decoder has to learn from scratch.

The gain is that the output is already the answer. There is no threshold to tune
when the camera or the scene changes, and no real object is deleted for standing
too close to another one. RF-DETR also aims to run in real time, at speeds
comparable with YOLO, which is why it is a practical choice and not only a research
idea. The real speed depends on the model size and the hardware, so measure it on
your own machine before you rely on it.

Before moving on, the last section of this page checks the counts and the pairing
in a few lines of NumPy.

## 5. Using it in Python

This page has two ideas that take a few lines to check: how many patches one patch
can see, and how the one-to-one pairing chooses which query keeps each object. Run
the program with `pixi run python <file>` from inside `code/`. Every number in a
comment is what the line really prints.

```python
import itertools
import numpy as np

# 1. How many patches one patch can see on the 6 by 6 grid.
patches = 6 * 6
print(3 * 3, patches - 1)            # 9 35: a 3 by 3 window, and attention to every other patch

# 2. One-to-one matching: 3 queries, 2 real objects (a dog and a car).
# cost[q, o] is how badly query q's box fits object o (0 = perfect).
cost = np.array([[0.10, 0.90],      # query 1 sits on the dog
                 [0.20, 0.80],      # query 2 also sits on the dog
                 [0.95, 0.15]])     # query 3 sits on the car
best = min(itertools.permutations(range(3), 2),
           key=lambda qs: cost[qs[0], 0] + cost[qs[1], 1])
print('dog ->', best[0] + 1, ' car ->', best[1] + 1)   # dog -> 1  car -> 3
total = cost[best[0], 0] + cost[best[1], 1]
print(round(total, 2))                                 # 0.25
left = [q + 1 for q in range(3) if q not in best]
print('trained to say "no object":', left)             # trained to say "no object": [2]
```

Query 2 sits on the dog too, and its box is good. However, query 1 fits the dog
better, so query 1 keeps the dog and query 2 is trained to say "no object". That is
the duplicate removed during training instead of by NMS. A real trainer finds the
cheapest pairing with the Hungarian algorithm, which gives the same answer as this
search over every pairing but stays fast with 300 queries. To run the real model,
Roboflow publishes it as the `rfdetr` Python package.

RF-DETR finds objects by name, but only by the names it was trained on. The next
page, [CLIP and SigLIP 2](06_clip-and-siglip-2.md), asks how a model can link a
picture with any words you type, which is the first step towards a detector whose
list of names is open.
