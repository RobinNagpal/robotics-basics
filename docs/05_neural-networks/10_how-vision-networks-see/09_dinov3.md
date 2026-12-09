# DINOv3: learning to see without labels

The page before this one, [SAM 3](08_sam-3.md), cut out every object that matched a
phrase. SAM 3, like every model in the second half of this chapter, starts from a
**backbone**: a large network that turns a picture into feature maps before any
head does a job with them. The question left open is where a good backbone comes
from. CLIP and SigLIP 2 learned theirs from pictures paired with captions, and
somebody had to collect those captions. This page shows a backbone that learned
from the pictures alone, with no labels and no captions at all. It is called
**DINOv3**, and Meta released it in 2025.

The page answers four questions. How can a network learn anything from a picture
when nobody says what is in it? What happens, step by step, in one round of
DINOv3's training? What does each node of a tiny DINOv3 compute, and how does the
training signal get from the losses back to the network? And how do you use the
finished model, which is far too large for a robot's computer?

The idea of learning without labels already appeared in [self-supervised
pretraining](../07_pretraining-and-adapting/01_self-supervised-pretraining.md), and
the trick DINOv3 uses was introduced there in [self-distillation: agreeing with a
slower copy of
yourself](../07_pretraining-and-adapting/01_self-supervised-pretraining.md#5-self-distillation-agreeing-with-a-slower-copy-of-yourself).
This page opens that trick up, with the diagrams you can step through. It uses the
[vision transformer](../09_models-that-see/01_vision-backbones.md#2-the-vision-transformer-patch-by-patch), the transformer
from [the transformer, step by step](../06_the-transformer/02_the-transformer-step-by-step.md)
applied to pictures, so a picture is cut into patches and every patch looks at every other patch.

## Contents

1. [Why learn without labels](#1-why-learn-without-labels)
2. [A teacher, a student and two views of one photo](#2-a-teacher-a-student-and-two-views-of-one-photo)
3. [One round of training, step by step](#3-one-round-of-training-step-by-step)
4. [Scores over prototypes, and the three losses](#4-scores-over-prototypes-and-the-three-losses)
5. [Gram anchoring: keeping the patch features sharp](#5-gram-anchoring-keeping-the-patch-features-sharp)
6. [A tiny DINOv3 as nodes and arrows](#6-a-tiny-dinov3-as-nodes-and-arrows)
7. [From a 7-billion-weight model to one you can run](#7-from-a-7-billion-weight-model-to-one-you-can-run)
8. [Using it in Python](#8-using-it-in-python)

---

## 1. Why learn without labels

Every earlier model in this chapter needed somebody to say what was right, so this
section starts with why DINOv3 avoids that. YOLO learned from boxes that people
drew by hand. CLIP and SigLIP 2 learned from captions that people wrote under
photos on the web. Both kinds of label are slow and costly to make, and there are
only so many of them.

A network that needs no labels can learn from far more pictures, because almost
every picture ever taken has no label. DINOv3 was trained on a curated set of about
1.7 billion images, 1,689 million to be exact. The images were chosen so that all
kinds of things appear in a balanced way, but nobody wrote down what any of them
show.

There is a second reason. A caption describes a whole picture in a few words, such
as "a dog on the grass". It says nothing about which pixels are the dog. So a model
trained on captions learns *what* is in a picture well, and *where* each thing is
less well. A robot arm needs the where as much as the what, because it has to move
to an exact spot. DINOv3 is designed to learn both from the pixels themselves.

So the goal is a network that learns from pictures alone. The next section shows
the game that gives it a training signal without any label.

## 2. A teacher, a student and two views of one photo

The last section asked for training without labels, so this section shows where
the "right answer" comes from instead. The answer is that the network checks itself
against a second copy of itself.

The diagram below animates the idea. On the left is one photo with no label. Two
different crops are cut from it. The **teacher** network sees a big view, which
shows most of the photo. The **student** network sees a small crop, and some of its
patches are hidden, drawn as grey squares. Each network gives an answer, drawn as a
row of bars. The only goal of training is for the student's bars to match the
teacher's bars. Press **Train** and watch the student's bars move towards the
teacher's, and the "difference" number fall. Press **Reset** to start again.

[DINOv3: teacher and student, and what the features learn. Press "Train" in the top half; click a patch in the bottom half.](../../images/how-vision-networks-see/dinov3/teacher-and-student.html "diagram")

The game works because both crops come from the same photo. A small crop of the
dog's ear and a big view of the whole dog show the same thing, so their answers
should agree. The only way the student can match the teacher from a small crop is
to recognise what the crop is part of. Nobody ever says "dog", and the network
learns what a dog looks like anyway.

The teacher is not trained in the usual way. After each step,
[backpropagation](../03_how-training-works/03_backpropagation.md) nudges only the
student's weights. The teacher then moves its own weights a tiny step towards the
student's, so it is a slow, running average of many past students. That is drawn as
the dashed purple "slow copy" arrow. An average of many students changes slowly and
steadily, so it makes a steadier target than the student itself would.

The bottom half of the diagram shows what the training produces. The scene is cut
into patches. Click any patch, and the patches with similar features light up.
Click a dog patch, and the other dog patches light up, although the model never saw
a label. Press **Feature colours** to see every patch coloured by its features,
squeezed down to one colour. Patches of the same object share a colour. This is the
property that makes DINOv3 useful: its patch features already group the picture
into things, so a small head on top only has to name them.

The diagram shows the idea with two boxes and some bars. The next section opens
those boxes and walks through one round of real training, step by step.

## 3. One round of training, step by step

The last section showed the teacher-and-student game in outline. This section
follows one round of it through the real model, so you can see what each part
does and in what order.

The diagram below has ten steps. Press **Next** to go through them, and **Back** to
return. The student side is teal and the teacher side is purple. Each step names
what happens, gives a small example, and says why it matters.

[DINOv3 architecture and training, layer by layer. Press "Next" to go through the ten steps.](../../images/how-vision-networks-see/dinov3/architecture-and-training-layer-by-layer.html "diagram")

The first three steps prepare the input. Step 1 takes one picture with no label.
Step 2 cuts **views** from it: 2 big crops that show most of the picture, and 8
small crops that show little parts. In the paper, the big crops are 256 by 256
pixels and the small ones are 112 by 112. Each crop also gets random changes of
colour, some blur and a random flip, so that the network cannot match two views by
copying their exact pixels. The big crops go to both networks. The small crops go
only to the student. Step 3 turns each crop into **tokens**, which is the
transformer's word for the pieces of its input. Each crop is cut into patches of 16
by 16 pixels, and three kinds of token are made from it, which the table below
lists.

The table below names each kind of token and says what it is for. Read it as the
list of rows that go into the transformer for one crop.

| Token | How many | What it is for |
|---|---|---|
| Patch | one per 16 × 16 patch | the pixels of that patch, turned into a list of numbers |
| CLS | 1 | a summary slot with no pixels of its own; it collects the whole crop |
| Register | 4 | spare slots with no pixels; they soak up noise that would otherwise spoil patch features |

For the 224 by 224 example in the diagram, that is 196 patches, 1 CLS token and 4
registers, so 201 tokens. The student also has some of its patches hidden. A hidden
patch is replaced by a blank "mask" token, and the student has to work out what
belongs there from the patches around it.

Steps 4 and 5 are the two networks. The student and the teacher are the same
[vision transformer](../09_models-that-see/01_vision-backbones.md#2-the-vision-transformer-patch-by-patch)
design, with the same blocks of attention and MLP as in
[the transformer, step by step](../06_the-transformer/02_the-transformer-step-by-step.md). The position of each patch is given by
**RoPE**, short for rotary position encoding, which builds the position into the
attention step itself. RoPE lets the finished model read pictures of other sizes
than the ones it was trained on. The largest DINOv3 model is called ViT-7B. It has
about 6.7 billion weights, 40 blocks, 32 attention heads, and 4,096 numbers for
every token.

Step 5 is the slow copy from the last section. The teacher's weights are updated
with an **exponential moving average**, usually shortened to EMA: after each step,
the new teacher is 0.999 times the old teacher plus 0.001 times the student. The
diagram rounds this to 0.99 and 0.01 to keep the numbers readable, and the paper
keeps the rate fixed at 0.999 for the whole of training. The teacher is never
trained by backpropagation.

Steps 6 to 10 turn the two networks' outputs into a training signal and then into
a finished model. The next section explains the first two of those steps, which are
the heads and the losses.

## 4. Scores over prototypes, and the three losses

The last section ended with two networks reading two views. This section explains
how their outputs are compared, which is steps 6 and 7 of the diagram above.

Comparing two long lists of 4,096 numbers directly does not work well, because the
student could match the teacher by making both lists the same for every picture.
So each output first goes through a small MLP called a **head**, which turns it into
scores over a large set of learned **prototypes**, 256,000 of them for the DINO
head of ViT-7B. A prototype is like a learned
cluster: one prototype might end up meaning "furry animal" and another "sky".
Softmax turns the scores into a probability list, which says how much the crop
belongs to each prototype.

There are two heads. The **DINO head** reads the CLS token and gives one probability
list for the whole crop. The **iBOT head** reads each patch and gives one
probability list per patch. The teacher's probability lists are balanced with a
step called **Sinkhorn-Knopp centering**, which makes sure that all the prototypes
get used across a batch of pictures. Without it, training finds a useless shortcut
in which every picture gets the same scores. That failure is called **collapse**.

Three losses then tell the student how wrong it is, and the table below lists them.
Read each row as one question the student is asked.

| Loss | What it compares | What it teaches |
|---|---|---|
| DINO | the student's CLS scores for any crop, against the teacher's CLS scores for a different big crop | what is in the picture |
| iBOT | the student's scores at a hidden patch, against the teacher's scores at that patch, which the teacher could see | what is where |
| KoLeo | the CLS features of different pictures in a batch, pushed apart | spreads pictures out, so that different pictures get different features |

The DINO and iBOT losses are both a **cross-entropy**, the score of being wrong
for probability lists that [the score of being
wrong](../03_how-training-works/01_the-score-of-being-wrong.md) introduced. It is
smallest when the student's list matches the teacher's. Matching across views
teaches what is in the image. Matching at hidden patches teaches what is where,
because the student can only fill in a hidden patch if it understands the parts
and the layout around it.

These three losses were already used in DINOv2, the version before. The next
section explains the one new loss that DINOv3 added, and the problem it fixes.

## 5. Gram anchoring: keeping the patch features sharp

The last section listed the losses that DINOv3 shares with DINOv2. This section
explains step 8 of the diagram, Gram anchoring, which is DINOv3's main new idea.

The problem appeared only when the model was made very large and trained for very
long. The CLS features kept getting better, but the patch features slowly got
worse. Patches of the same object stopped looking alike, and the feature colours
from the bottom half of the first diagram turned noisy. The paper calls this a
collapse of the dense features. "Dense" means one answer per patch rather than one
per picture, and dense features are exactly what detection and segmentation need.

The fix uses a **Gram matrix**. A Gram matrix is a grid that holds the similarity
of every patch with every other patch: the cell in row *i* and column *j* is the
dot product of patch *i*'s features with patch *j*'s features. For 196 patches it is
a 196 by 196 grid. It records which patches look alike, without fixing the features
themselves.

Gram anchoring keeps an earlier copy of the teacher, from a point in training when
its patch features were still clean. This copy is called the **Gram teacher**. A
new loss compares the student's Gram matrix with the Gram teacher's and penalises
the difference. The features may still change and improve, but the pattern of which
patches look alike must stay as clean as it was. The paper switches this loss on
after 1 million training steps, and reports that even that late it repairs patch
features that had already gone bad.

That completes the training. The next section shrinks the whole thing down to a
handful of nodes, so that you can click each one and see the numbers that the
losses compare.

## 6. A tiny DINOv3 as nodes and arrows

The last three sections described training in words and with one diagram per idea.
This section draws a complete, tiny DINOv3 as a network of nodes and arrows, so you
can follow exactly which numbers feed which.

In the diagram below, the student is on top and the teacher is below. Each has five
tokens: a CLS token and four patches. The student's patch 2 is hidden, and the
teacher's patch 2 is visible, because the teacher sees a big crop with nothing
hidden. Each network has one transformer layer, in which every token attends to
every other token (amber arrows). On the right are three prototype scores from each
head, and two loss nodes. The dashed purple arrows are the slow copy from student
to teacher. Click any node to see what feeds it, and switch between **Before
training** and **After training**.

[DINOv3 student and teacher as nodes and arrows. Click any node, and switch between "Before training" and "After training".](../../images/how-vision-networks-see/dinov3/toy-dinov3-click-a-node.html "diagram")

The two loss nodes are where the student is checked. The DINO loss compares the
teacher's CLS scores, 10, 80 and 10 percent over three prototypes, with the
student's. The iBOT loss compares the teacher's scores at patch 2 with the
student's guess for the hidden patch. The table below gives the two losses the
diagram shows. Read each row as one loss, and compare the two right-hand columns.

| Loss | Before training | After training |
|---|---|---|
| DINO, at the CLS token | 0.84 | 0.64 |
| iBOT, at the hidden patch | 1.18 | 0.65 |

The DINO loss cannot go below 0.64 in this example, because a cross-entropy is
never smaller than the uncertainty already in the teacher's own list. After
training, the student's list is close enough to the teacher's that the loss reaches
that floor, to two places. The iBOT loss falls even further, from 1.18 to 0.65,
because the student has learned to fill in the hidden patch the way the teacher
sees it. Backpropagation lowers both losses by changing only the student. The
teacher then takes its small step towards the student, and the round repeats over
billions of crops. KoLeo and Gram anchoring are extra losses that the diagram does
not draw.

The diagram shows one small network being trained. The last section before the
program asks what you do with the very large network that real training produces.

## 7. From a 7-billion-weight model to one you can run

The last section followed one round of training through a tiny network. The real
result is the ViT-7B, and this section covers steps 9 and 10 of the architecture
diagram, which turn it into something you can use.

ViT-7B is far too big for most uses, and certainly for the computer on a robot. So
Meta trained smaller models to copy it, using the same teacher-and-student recipe
with the frozen 7B model as the teacher. This is
[distillation](../07_pretraining-and-adapting/04_making-a-model-smaller-and-faster.md#4-distillation-learning-from-the-teachers-whole-answer).
The table below lists the family that came out of it, with the number of weights
in each, as the paper gives them. Read it from the smallest to the largest.

| Model | Weights |
|---|---|
| ConvNeXt Tiny | 29 million |
| ViT-S | 21 million |
| ViT-S+ | 29 million |
| ConvNeXt Small | 50 million |
| ViT-B | 86 million |
| ConvNeXt Base | 89 million |
| ConvNeXt Large | 198 million |
| ViT-L | 300 million |
| ViT-H+ | 840 million |
| ViT-7B | 6,716 million |

ConvNeXt is a modern CNN, so the family includes students that are not
transformers at all. The paper reports that ViT-L comes close to the 7B teacher on
many tasks, at about one twentieth of its size.

Step 10 is how you use any of these models. You keep the backbone **frozen**, which
means its weights are not trained any further, and you train only a small head on
top: a linear layer to classify pictures, or a light decoder for detection,
segmentation or depth. Only that small head needs labelled pictures, and it needs
few of them, because the features already group the picture into things. Meta
reports that a frozen DINOv3 beats specialised models on several dense tasks. That
is why it suits a robot project with little labelled data, and it is the same
pattern as [what a pretrained backbone gives
you](../09_models-that-see/01_vision-backbones.md#6-what-a-pretrained-backbone-gives-you).
A shorter overview of the model is in the [DINOv3 architecture
overview](../../07_lay-of-the-land/02_vision/03_architecture-overviews/03_dinov3.md).

Before the chapter ends, the last section checks the numbers on this page in a few
lines of NumPy.

## 8. Using it in Python

This page has four sets of numbers: the token counts, the two losses, the slow copy
and the Gram matrix. All of them take only a few lines to work out. Run the program
with `pixi run python <file>` from inside `code/`. Every number in a comment is what
the line really prints.

```python
import numpy as np

# 1. Tokens for one crop: patches of 16 by 16 pixels, plus 1 CLS and 4 registers
for side in (224, 256, 112):
    patches = (side // 16) ** 2
    print(side, patches, patches + 1 + 4)
# 224 196 201
# 256 256 261
# 112 49 54

# 2. Cross-entropy between the teacher's and the student's prototype scores
def ce(teacher, student):
    return -np.sum(np.array(teacher) * np.log(student))

teacher_cls = [0.1, 0.8, 0.1]
print(round(ce(teacher_cls, [0.2, 0.5, 0.3]), 2))     # 0.84: student before training
print(round(ce(teacher_cls, [0.12, 0.76, 0.12]), 2))  # 0.64: student after training
print(round(ce(teacher_cls, teacher_cls), 2))         # 0.64: the lowest it can go

teacher_patch = [0.1, 0.1, 0.8]                       # iBOT: the hidden patch
print(round(ce(teacher_patch, [0.4, 0.3, 0.3]), 2))   # 1.18
print(round(ce(teacher_patch, [0.12, 0.13, 0.75]), 2))  # 0.65

# 3. The teacher is a slow copy of the student: one weight, student held at 1.0
teacher, student, rate = 0.0, 1.0, 0.999
for step in range(1, 3001):
    teacher = rate * teacher + (1 - rate) * student
    if step in (1, 1000, 3000):
        print(step, round(teacher, 4))
# 1 0.001
# 1000 0.6323
# 3000 0.9503

# 4. A Gram matrix: every patch's similarity with every other patch
patches = np.array([[1.0, 0.0], [0.9, 0.1], [0.0, 1.0], [0.1, 0.9]])  # two dog, two sky
patches /= np.linalg.norm(patches, axis=1, keepdims=True)
print(np.round(patches @ patches.T, 2))
# [[1.   0.99 0.   0.11]
#  [0.99 1.   0.11 0.22]
#  [0.   0.11 1.   0.99]
#  [0.11 0.22 0.99 1.  ]]
```

The slow copy shows why the teacher is steady. With a rate of 0.999, the teacher has
moved only 63 percent of the way to a student that stays still after 1,000 steps,
and 95 percent after 3,000. The Gram matrix shows the pattern that Gram anchoring
protects: the two dog patches are 0.99 alike, the two sky patches are 0.99 alike,
and a dog patch and a sky patch are 0.22 alike or less. In practice, the trained
models are on Hugging Face. With the `transformers` library,
`AutoModel.from_pretrained("facebook/dinov3-vits16-pretrain-lvd1689m")` loads the
small ViT-S, and its output holds one feature list per patch, ready for a small head.

This page ends the chapter. It began with a CNN layer, made it deep with ResNet,
and used it to find boxes with YOLO and to label pixels with U-Net. Then it
replaced small windows with attention: transformers, RF-DETR for boxes, CLIP and
SigLIP 2 to join pictures with words, Grounding DINO and SAM 3 to find and cut out
whatever you type, and DINOv3 to learn the features themselves from pictures alone.
The next chapter, starting with [large language
models](../11_language-and-multimodal-models/01_large-language-models.md), turns
from networks that see to networks that read and write, and then to models that do
both.
