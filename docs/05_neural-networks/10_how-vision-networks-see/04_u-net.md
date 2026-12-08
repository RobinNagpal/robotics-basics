# U-Net: shrink, grow back, copy details across

The page before this one, [YOLO](03_yolo.md), found objects and drew a box round
each one. A box is a rough answer, because it holds the object and a strip of
background around it. A robot arm that wants to grip the edge of a cup needs the
exact outline instead. This page shows a network that gives it, by labelling every
single pixel as object or background. The network is called **U-Net**, and its name
comes from the shape of its diagram, which is a letter U.

Labelling every pixel is called **segmentation**, and the picture of labels it
produces is called a **mask**. [Detection and
segmentation](../09_models-that-see/02_detection-and-segmentation.md#1-four-jobs-that-are-easy-to-confuse)
placed segmentation next to detection and the other jobs. U-Net was published in
2015 for medical images, where the exact outline of a cell matters. It became the
standard shape for any job that needs one answer per pixel, and the same shape is
inside many later models.

The page answers four questions. Why can a network that shrinks a picture not
simply grow it back? What is a **skip connection**, and why does it put the detail
back? How do the numbers move through a small U-Net, one row at a time? And what
does each node of that network actually compute? The last three questions are
answered with toy U-Nets that are small enough to follow every number. The numbers
in the toys are made up for teaching. A real U-Net works on two-dimensional
pictures, and each of its boxes holds many numbers, one per filter.

## Contents

1. [Why a mask needs both "what" and "where"](#1-why-a-mask-needs-both-what-and-where)
2. [The U shape](#2-the-u-shape)
3. [A toy U-Net as nodes, 8 pixels](#3-a-toy-u-net-as-nodes-8-pixels)
4. [Following the numbers, 16 pixels](#4-following-the-numbers-16-pixels)
5. [The same toy with realistic numbers](#5-the-same-toy-with-realistic-numbers)
6. [Every node and every arrow](#6-every-node-and-every-arrow)
7. [Using it in Python](#7-using-it-in-python)

---

## 1. Why a mask needs both "what" and "where"

The networks on the last two pages both shrank the picture as it went deeper. This
section explains why that is a problem for a mask, and so why U-Net needs a new
part.

A CNN shrinks the picture for a good reason. As [the ResNet
page](02_resnet.md#5-the-whole-network-a-stem-and-four-stages) showed, each stage
halves the size and doubles the channels, trading detail about *where* for
knowledge of *what*. After four stages, a 224 by 224 picture is a 7 by 7 grid. Each
cell of that grid knows a lot about what is in its area, such as "there is a dog
here". However, each cell covers 32 by 32 of the original pixels, so it cannot say
exactly which of those pixels are dog.

A mask needs both answers at once. It must say *what* each pixel is, which needs the
deep, shrunken layers. And it must say it for *each pixel*, which needs the full
size. So the network has to grow the picture back. But growing back cannot invent
detail that the shrinking threw away, in the same way that enlarging a small photo
gives a blurry photo, not a sharp one.

So the question is where the lost detail can come from. The next section shows the
U shape, and the part of it that answers that question.

## 2. The U shape

The last section found that a network which shrinks a picture cannot put the lost
detail back by itself. U-Net solves this by keeping a copy of the detail before it
is lost.

The diagram below shows the whole shape. Follow it from the input image at the top
left, down the left side, along the bottom, and up the right side to the output
mask.

[U-Net: shrink, grow back, copy details across. Follow the U from the top left to the top right.](../../images/how-vision-networks-see/u-net/u-net-shape.html "diagram")

The left side is the **encoder**. It is an ordinary CNN: at each level,
convolutions find patterns, and then pooling halves the size. So, going down, the
encoder learns *what* is in the picture. The bottom is the **bottleneck**, the
smallest and deepest level. The right side is the **decoder**. At each level an
**up-convolution** doubles the size, and convolutions follow. So, going up, the
decoder works out *where* everything is.

The dashed arrows across the middle are the **skip connections**. At each level,
the encoder's feature maps are saved and copied straight across to the decoder level
of the same size. The decoder then has two inputs at every level: the grown-back
features from below, which know *what* but are blurry, and the copied features from
across, which are sharp and know *where*. Its convolutions learn to combine them.

The shape is easy to describe but harder to feel. The next section shrinks it to a
row of 8 pixels, so you can watch each step happen.

## 3. A toy U-Net as nodes, 8 pixels

The last section described the U shape in words. This section draws a tiny U-Net as
nodes and arrows, small enough to follow step by step.

The toy works on one row of 8 pixels instead of a whole picture. Some pixels are
the dog and the rest are background. Press **Next** to go through the steps. At the
end, untick **Skip connections** to see what the output looks like without them.

[Toy U-Net as nodes, 8 pixels. Press "Next" to step through; at the end, untick "Skip connections".](../../images/how-vision-networks-see/u-net/toy-u-net-8-pixels.html "diagram")

The steps go down the left side and then up the right side. The input is one row of
8 pixels, where orange pixels are the dog and grey ones are background. The first
convolution gives each node a view of only 3 neighbouring pixels. That is a filter 3
pixels wide, the same small-window idea as [a normal CNN](01_cnn.md). Pooling then
makes each node keep the stronger of the 2 nodes below it, so the row halves from 8
to 4, with less detail but a wider view. Another convolution runs on the smaller
row, so each node now sees a bigger stretch of the original pixels. The bottleneck
has just 2 nodes. They know *what* is there, a dog, but they are blurry about
exactly *where*.

Going up, **up-sampling** copies each bottleneck node out to 2 nodes, so the row
doubles from 2 to 4. At the same time the skip connection copies the sharp encoder
row of 4 straight across. A convolution in the decoder then mixes both: the blurry
"what" from below and the sharp "where" from the skip copy. The same happens again
from 4 to 8, with a second skip copying the detailed row of 8 from the top of the
encoder. The output is one label per pixel. Thanks to the skips, the dog's edges are
sharp. Without them, the edges come out blurred.

This toy shows the flow but not the numbers. The next section adds numbers to every
box, so you can see exactly where the stretch goes wrong and how the skip fixes it.

## 4. Following the numbers, 16 pixels

The last section showed the skip connections fixing the dog's edges. This section
follows the numbers, so you can see the exact pixel that goes wrong and the exact
number that puts it right.

The toy now has 16 pixels, and each box shows its number. A dark orange 1 means
"dog here" and a grey 0 means "no dog". Press **Next** to follow the numbers. The two
switches at the top change between clean numbers and the fuzzy numbers a real
network produces. Leave it on clean numbers for now, because the next section looks
at the realistic ones.

[Toy U-Net with numbers, 16 pixels. Press "Next"; the switch at the top changes between clean and realistic numbers.](../../images/how-vision-networks-see/u-net/toy-u-net-16-pixels.html "diagram")

The dog covers pixels 6 to 10, and that is the answer the network must reproduce at
the end. Going down, each new box sums up the 2 boxes under it and says 1 if there
was dog in either of them. So the row of 8 is 0, 0, 1, 1, 1, 0, 0, 0, and each box
covers 2 pixels. The bottleneck pools again to 4 boxes, each covering 4 pixels: 0,
1, 1, 0. The bottleneck does know roughly where the dog is, in the middle and not at
the ends. However, it knows this only to the nearest 4 pixels, so it cannot tell
whether the dog starts at pixel 5, 6, 7 or 8. That lost detail is what "blurry about
where" means.

Going up, the first step is the **stretch**: each bottleneck box is copied into 2
smaller boxes, so 0, 1, 1, 0 becomes 0, 0, 1, 1, 1, 1, 0, 0. Nothing new is learned,
so the result is blocky. Box 6, outlined in red, says "dog", but the true answer
there is "no dog". The stretch cannot know better, because that detail was lost in
the bottleneck. The second step is the **skip copy**: the row of 8 saved on the way
down is copied across. It was made before the last shrink, so it still knows the
edges to the nearest 2 pixels, and at box 6 it correctly says 0. The third step is
the **mix**: a convolution looks at the stretched row and the skip copy at each
position. Where they disagree, it has learned that the skip copy is better at
*where*, so box 6 is fixed.

The same three steps repeat at full size. The stretch from 8 to 16 is blocky again,
and this time pixel 5 says "dog" one pixel too early. The skip copy of the original
16-pixel row has the sharpest detail of all, and the mix uses it. The final output
has the dog at exactly pixels 6 to 10.

Real networks never produce clean 0s and 1s, so the next section runs the same toy
with the kind of numbers a real U-Net works with.

## 5. The same toy with realistic numbers

The last section used clean numbers, so that the logic was easy to see. This
section uses messier numbers, like those a real network sees and produces, to show
that the logic survives them.

The diagram below starts from brightness values instead of 0s and 1s, and it ends
with a probability for each pixel and a final mask. Press **Next** to follow the
numbers one row at a time.

[Toy U-Net with realistic numbers. Press "Next" to follow the numbers one row at a time.](../../images/how-vision-networks-see/u-net/toy-u-net-realistic-numbers.html "diagram")

The input is 16 brightness values, where 0 is black and 100 is white. The dog is the
bright part, pixels 6 to 10, with values from 73 to 82. The background is dark,
around 20, but not perfectly even, because pixels 5 and 11 are a little brighter, at
27 and 29, like a shadow or a patch of grass. The first convolution, with a ReLU
activation, gives each pixel a **feature strength**: how strongly a small filter
sees a dog-like pattern there. Dog pixels score from 2.9 to 3.8, background scores
near 0, and the slightly bright pixels 5 and 11 get small scores of 0.6 and 0.7,
which is a little noise.

Pooling keeps the stronger of each pair, so 16 boxes become 8. Pooling again gives
the 4-box bottleneck: 0.3, 3.8, 3.5 and 0.1. Two boxes are strong, because the dog
is in the middle. Two are weak but not exactly zero, because a little noise
survives.

Going up, the same three steps as before happen with these numbers. The table below
follows the two places where the stretch goes wrong. Read each row from left to
right, in the order the steps happen.

| Place | After the stretch | Skip copy | After the mix |
|---|---|---|---|
| Box 6 of 8 (pixels 11 and 12) | 3.5, strong dog | 0.7, weak | 0.5 |
| Pixel 5 of 16 | 3.0, strong dog | 0.6, weak | 0.12, as a probability |

In both rows the stretch says "strong dog" at a place that is really background,
and the skip copy says "weak". The mix has learned to trust the skip copy for edges,
so the value drops. The mixed numbers are not exact copies of either row, because
the convolution blends them with its learned weights. At the end a **sigmoid**, a
function that squashes any number into the range 0 to 1, turns each pixel's value
into a probability of dog. Dog pixels come out between 0.88 and 0.98, and background
pixels at 0.12 or lower. Any pixel above 0.5 is labelled dog, which gives exactly
pixels 6 to 10, even though the picture was messy and the bottleneck was blurry.

The diagrams so far showed rows of boxes. The last diagram draws the same
realistic toy as nodes and arrows, so you can ask any node how it got its number.

## 6. Every node and every arrow

The last section followed the numbers row by row. This section lets you pick any
single node and see exactly which arrows feed it and what it does with them.

The diagram below is the 16-pixel realistic toy drawn as a network. The encoder's
rows of 16, 8 and 4 nodes run down the left and along the bottom, and the decoder's
rows run up the right. Click any node. Its incoming arrows light up, and the text
under the diagram explains how its value is computed.

[Toy U-Net as nodes and arrows. Click any node to see its incoming arrows and how its value is computed.](../../images/how-vision-networks-see/u-net/toy-u-net-click-a-node.html "diagram")

There are only five kinds of node, and the table below lists them. Read each row as
one kind of node: where its arrows come from, and what it does with them.

| Kind of node | Its arrows come from | What it computes |
|---|---|---|
| Convolution | 3 neighbouring nodes in the row below | A weighted sum plus a bias, then ReLU, which turns negatives into 0 |
| Pooling | 2 nodes in the row below | The larger of the two, with no weights at all |
| Stretch | 1 node in the smaller row below | A copy of that node's value, so no new detail is added |
| Skip copy | The encoder node at the same position | A copy, carried across the U |
| Mix and output | The stretched row and the skip copy | A learned blend of both; at the top, a sigmoid turns it into a probability |

Only two kinds of node have weights to learn: the convolutions and the mix. Pooling,
stretching and skip copies are fixed rules. So a U-Net's whole skill lies in a few
filters that find patterns on the way down and a few filters that learn, on the way
up, when to trust the blurry "what" and when to trust the sharp "where".

The last section of this page checks the pooling and stretching numbers in NumPy.

## 7. Using it in Python

The pooling and stretching steps on this page are fixed rules, so they can be
checked exactly. The mix uses learned weights, and the toy's mixed values are made
up, so the program below takes those from the diagrams rather than computing them.
Run it with `pixi run python <file>` from inside `code/`. Every number in a comment
is what the line really prints.

```python
import numpy as np

pool = lambda row: row.reshape(-1, 2).max(axis=1)      # keep the stronger of each pair
stretch = lambda row: row.repeat(2)                    # copy each box into 2

# The clean toy: 16 pixels, dog at pixels 6 to 10 (counting from 1)
x = np.zeros(16, dtype=int)
x[5:10] = 1
down8 = pool(x)
bottleneck = pool(down8)
up8 = stretch(bottleneck)
print(down8, bottleneck, up8)
# [0 0 1 1 1 0 0 0] [0 1 1 0] [0 0 1 1 1 1 0 0]
print(np.flatnonzero(up8 != down8) + 1)              # [6]: the stretch is wrong at box 6
mixed8 = np.minimum(up8, down8)                        # in the clean toy, the mix trusts the skip
up16 = stretch(mixed8)
print(np.flatnonzero(up16 != x) + 1)                   # [5]: wrong at pixel 5 after the second stretch
print(np.flatnonzero(np.minimum(up16, x)) + 1)         # [ 6  7  8  9 10]: the dog, exactly

# The realistic toy: the feature strengths the diagram shows after the first conv
e16 = np.array([0.1, 0, 0.2, 0.3, 0.6, 3.1, 3.6, 3.8, 3.5, 2.9, 0.7, 0.2, 0.1, 0, 0.1, 0])
e8 = pool(e16)
b = pool(e8)
print(e8, b)
# [0.1 0.3 3.1 3.8 3.5 0.7 0.1 0.1] [0.3 3.8 3.5 0.1]
print(stretch(b)[5], e8[5])                            # 3.5 0.7: box 6, stretch against skip
```

In the clean toy, taking the smaller of the stretched value and the skip copy is
enough to fix every edge, which is why the program can stand in for the mix there.
A real mix is a convolution whose weights are learned, and it has to handle fuzzy
numbers. In PyTorch, a U-Net is built from `torch.nn.Conv2d` for the convolutions,
`torch.nn.MaxPool2d(2)` for pooling, `torch.nn.ConvTranspose2d` for the
up-convolution, and `torch.cat` to join each skip copy to the grown-back features.

This page closes the chapter on how vision networks see. You have followed a CNN
layer, made it deep with ResNet, used it to find boxes with YOLO, and used it to
label pixels with U-Net. The next chapter, which starts with [large language
models](../11_language-and-multimodal-models/01_large-language-models.md), changes
the input from pictures to words, and asks what the transformer from [the
transformer chapter](../06_the-transformer/01_attention.md) does when it is trained
on more text than any person could read.
