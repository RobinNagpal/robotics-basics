# CNNs: a normal layer with two rules

The page before this one, [depth and the third
dimension](../09_models-that-see/04_depth-and-3d.md), closed the chapter on models
that see. That chapter worked at the level of whole models: a backbone, a head, a
detector, a depth model. This chapter slows down and opens the networks inside
those models, one step at a time, and each page builds on the one before it.

The first four pages are about convolutional networks. A **CNN** is the basic part.
**ResNet** is a way to stack many CNN layers without training breaking down.
**YOLO** uses such a stack to find objects and draw a box round each one. **U-Net**
uses one to give a label to every single pixel. The last five pages use the
**transformer** instead, the other building block, in which every piece of the
input can look at every other piece at once. [The transformer, step by
step](../06_the-transformer/02_the-transformer-step-by-step.md) explained it with
words, and these pages use it on pictures. **RF-DETR** is a
transformer detector. **CLIP and SigLIP 2** link pictures with words. **Grounding
DINO** draws boxes round whatever words you type. **SAM 3** cuts out the exact
outline of everything that matches a phrase. **DINOv3** learns to see from
pictures alone, without any labels.

This page is about the first of these networks. A **CNN**, short for convolutional
neural network, is the network that almost every picture model of the last fifteen
years was built from. The page answers three questions. What is a CNN hidden layer,
compared with the normal hidden layer you already know? Why do two simple rules cut
the number of weights to learn from 450 to 18 in the example? And what does the
layer's output, the **feature map**, tell you?

The chapter is for a reader who has read [one
neuron](../02_inside-a-network/03_one-neuron.md), so that a node's weighted sum,
bias and activation are familiar. [What a network can
learn](../02_inside-a-network/11_what-a-network-can-learn.md#5-the-convolution-worked-out-number-by-number)
already worked out a convolution number by number. This page does not repeat that
arithmetic. Instead it draws the same idea as a network of nodes and arrows, so you
can see exactly which arrows a CNN keeps and which it throws away.

Two things are true of every page in this chapter. First, the diagrams are live.
You press **Next** or **Play**, drag sliders and click nodes, and the numbers change
in front of you. On GitHub, where nothing runs, each diagram is a link that opens
it on its own. Second, each page ends with a short NumPy program that works out the
numbers its diagrams show, so that you can check them yourself.

## Contents

1. [A normal hidden layer sees every pixel](#1-a-normal-hidden-layer-sees-every-pixel)
2. [Rule one: each node sees one small patch](#2-rule-one-each-node-sees-one-small-patch)
3. [Rule two: a group of nodes shares one filter](#3-rule-two-a-group-of-nodes-shares-one-filter)
4. [The same CNN drawn as a normal network](#4-the-same-cnn-drawn-as-a-normal-network)
5. [Why these two rules suit pictures](#5-why-these-two-rules-suit-pictures)
6. [Using it in Python](#6-using-it-in-python)

---

## 1. A normal hidden layer sees every pixel

A CNN is easiest to understand as a change to something you already know, so this
section starts with the normal layer. A **normal hidden layer** is the kind that
[one neuron](../02_inside-a-network/03_one-neuron.md) built up. Every node in it
takes every input, multiplies each one by its own weight, adds a bias, and passes
the total through an activation function. A network made only of such layers is
called a **multi-layer perceptron**, usually shortened to MLP. It is also called a
**fully connected** network, because every input is connected to every node.

The diagram below shows one such node with two inputs, so that you can see each
part of that sentence move. Drag the sliders for the inputs, the two weights and the
bias, and switch between the ReLU, sigmoid and "none" activations. The line under
the node writes out the weighted sum z and the output for the values you chose. A
green line is a positive weight and an orange line is a negative one, and a thicker
line is a bigger weight.

[One node: weighted sum, bias, activation. Drag the sliders and switch the activation.](../../images/how-vision-networks-see/cnn/one-neuron.html "diagram")

With its starting values, the node computes z = (0.5 × 1) + (−0.3 × 2) + 0.1 = 0.00,
so ReLU and "none" both give 0.00, while the sigmoid gives 0.50, because the
sigmoid of 0 is one half. Change any slider and the output follows. A CNN
does not change this node at all. It changes only which inputs each node is
connected to and which weights the nodes share, and the rest of this page is about
those two changes.

The example in this page uses a very small picture: 5 by 5 pixels, so 25 numbers.
The bright pixels form a plus sign, a vertical line and a horizontal line crossing
in the middle. Both networks below have 18 hidden nodes, so the only difference
between them is which arrows they keep.

The diagram below shows both networks, one above the other. Look at the top half
first. Click any hidden node, and its 25 arrows light up. Every node has all 25,
because in an MLP every node sees the whole picture.

[Normal network vs CNN, both with 18 hidden nodes. Click a hidden node in the top half; press "Slide the filter" in the bottom half.](../../images/how-vision-networks-see/cnn/normal-network-vs-cnn.html "diagram")

So the MLP learns 25 × 18 = 450 weights. That number alone is not the problem.
The problem is what those weights cannot know. To an MLP, the 25 pixels are just
25 numbers in a list. If you shuffled the pixels in the same way in every picture,
the MLP would learn exactly as well, because it has no idea that pixel 7 sits next
to pixel 8. A picture is not a list, though. What matters in a picture is which
pixels are near which, because an edge, a corner or a line is a pattern among
neighbours.

So the question is how to give a layer the idea of "nearby", and the first rule of
a CNN does exactly that.

## 2. Rule one: each node sees one small patch

The MLP in the last section wasted most of its arrows on pixels far away from each
other. The first rule of a CNN removes those arrows. **Each hidden node sees only a
small square patch of the picture**, here 3 by 3 pixels, so it has 9 arrows
instead of 25.

Now look at the bottom half of the diagram above and press **Slide the filter**.
The orange square is the patch that one hidden node sees. As the animation runs,
the square moves one pixel at a time, left to right and then down a row. A 3 by 3
patch fits in a 5 by 5 picture in 3 places across and 3 places down, so there are
9 positions. Each position belongs to one hidden node.

This sliding is where the name comes from. Moving a small window over a picture and
computing a weighted sum at every position is called a **convolution**. The small
grid of weights the window carries is called a **filter**, or sometimes a
**kernel**. The label under the buttons shows the sum the filter gives at each
position.

So one filter, slid over the picture, gives a 3 by 3 grid of answers, one per
position. That grid is called a **feature map**, because it maps where in the
picture the filter found its pattern. In the diagram, a darker cell in a feature
map means a bigger sum, so it means the pattern is strongly there.

Rule one gives each node a small view, but it does not yet say what weights the 9
nodes use. The second rule answers that, and it is the rule that cuts the weights
the most.

## 3. Rule two: a group of nodes shares one filter

The last section gave the CNN 9 nodes that each look at one patch. If each of those
nodes had its own 9 weights, the layer would still need 81 weights for one feature
map. The second rule removes that cost. **All the nodes in one feature map use the
same 9 weights.** That means they all share one filter, and the filter is simply
moved from patch to patch.

The diagram has two filters, and they are printed beside their feature maps. Filter
A has a column of 1s down the middle, so it gives a big sum where a vertical line
passes through the middle of the patch. Filter B has a row of 1s across the middle,
so it looks for a horizontal line. The table below shows the two feature maps the
diagram computes for the plus sign. Read each as a 3 by 3 grid, one number per
patch position.

| | Feature map A, vertical filter | Feature map B, horizontal filter |
|---|---|---|
| Top row | 1, 3, 1 | 1, 1, 1 |
| Middle row | 1, 3, 1 | 3, 3, 3 |
| Bottom row | 1, 3, 1 | 1, 1, 1 |

Feature map A is 3 all down its middle column, because every patch in that column
has the vertical line running exactly through its centre. Feature map B is 3 all
along its middle row, for the same reason with the horizontal line. The other cells
are 1, because those patches contain only one pixel of the line that runs the other
way. So each map has found its own line, and it has also kept *where* the line is.

Now count the weights. Two filters of 9 weights each make 2 × 9 = 18 weights to
learn, against 450 for the MLP. The two layers have the same 25 inputs and the same
18 hidden nodes, but the CNN learns 25 times fewer weights. The three boxes under
each half of the diagram put the two side by side.

Sharing weights has a second effect that matters as much as the saving. A filter
that has learned to find a vertical line finds it anywhere in the picture, because
the same filter is used at every position. An MLP that learned to find a line in
the top left would have to learn it again, with different weights, for the bottom
right.

The diagram so far drew the CNN as a grid of patches. The next section draws the
very same CNN as a normal network of nodes and arrows, to show that nothing new was
added.

## 4. The same CNN drawn as a normal network

The last two sections described a CNN in its own words: patches, filters, feature
maps. This section shows that the same layer is just an ordinary layer of nodes
with most of its arrows deleted and the remaining ones tied together.

In the diagram below, the 25 pixels are a column of input nodes on the left and the
18 hidden nodes are a column on the right. The top 9 hidden nodes are filter A's
feature map, and the bottom 9 are filter B's. Use the three buttons to switch views.
"One node's arrows" shows the 9 arrows into a single node. "All CNN arrows" shows
every arrow the CNN keeps. "Normal MLP arrows" shows all 450 arrows for comparison.
Press **Step through** to walk the selected node down the column.

[The two-filter CNN drawn as a normal network. Switch between the three views and press "Step through".](../../images/how-vision-networks-see/cnn/cnn-drawn-as-a-network.html "diagram")

The CNN keeps 18 × 9 = 162 arrows, against the MLP's 450. Purple arrows share
filter A's weights and teal arrows share filter B's. So although there are 162
arrows, only 18 different weights are written on them. Each weight appears on 9
arrows, one per patch position.

This is the clearest way to say what a CNN is. It is a normal network with two
restrictions. A node may only connect to the pixels in its own small patch. And
the nodes of one feature map must all use the same weights. Training is exactly the
same as for any network, through [backpropagation](../03_how-training-works/03_backpropagation.md).
The only difference is that the blame for a shared weight is added up over every
arrow that carries it.

Now that you can see what the two rules do, the next section asks why they are the
right rules for pictures in particular.

## 5. Why these two rules suit pictures

The last section showed that a CNN is a normal network with fewer, shared arrows.
That would be a bad trade for some kinds of data, so this section explains why it is
a good trade for pictures.

The first rule works because the patterns in a picture are local. An edge, a corner
or a line is decided by a few neighbouring pixels, and a pixel on the far side of
the picture tells you nothing about whether there is an edge here. So the arrows the
first rule deletes were mostly carrying noise.

The second rule works because a pattern means the same thing wherever it appears. A
vertical edge on the left of the picture looks the same as one on the right. So one
filter can serve every position, and the network only has to learn each pattern
once. Fewer weights to learn also means fewer pictures are needed to learn them.

A real CNN stacks many such layers, and this is where its power comes from. The
first layer finds simple patterns such as edges, because a 3 by 3 patch is too small
to see more. The second layer takes the first layer's feature maps as its input, so
each of its nodes sees a 3 by 3 patch of feature maps, which covers a 5 by 5 area of
the original picture. Each layer up sees a wider area and combines simpler patterns
into bigger ones: edges into corners, corners into shapes, shapes into parts of
objects. Between some layers, a **pooling** step shrinks each feature map, often by
keeping the largest value in each 2 by 2 block, so the next layer sees an even wider
area for the same cost. A real layer also has many filters, not two, often 64 or
more, so it produces that many feature maps.

So a CNN is built for pictures, and it gets better as it gets deeper. However,
stacking many layers brings its own training problem, and the next page, on
ResNet, is about solving it. Before that, the last section of this page checks the
numbers above in a few lines of NumPy.

## 6. Using it in Python

This page's numbers come from one small picture and two filters, so they take only
a few lines to check. The program below builds the 5 by 5 plus sign, slides both
filters over it, and counts the weights. Run it with
`pixi run python <file>` from inside `code/`. Every number in a comment is what
the line really prints.

```python
import numpy as np

img = np.zeros((5, 5))
img[2, :] = 1                      # the horizontal line of the plus sign
img[:, 2] = 1                      # the vertical line

filter_a = np.array([[0, 1, 0]] * 3)   # a column of 1s: finds vertical lines
filter_b = filter_a.T                  # a row of 1s: finds horizontal lines

def slide(picture, f):
    """Put the 3 by 3 filter at each of the 9 positions and take the weighted sum."""
    return np.array([[np.sum(picture[i:i + 3, j:j + 3] * f) for j in range(3)]
                     for i in range(3)])

print(slide(img, filter_a))   # [[1. 3. 1.] [1. 3. 1.] [1. 3. 1.]]
print(slide(img, filter_b))   # [[1. 1. 1.] [3. 3. 3.] [1. 1. 1.]]

print(25 * 18)                # 450: weights in the normal layer
print(2 * 9)                  # 18: weights in the CNN layer, shared
print(18 * 9)                 # 162: arrows in the CNN layer
```

The two feature maps are the ones in the table in [rule
two](#3-rule-two-a-group-of-nodes-shares-one-filter). A real library does the same
work much faster. In PyTorch, for example, `torch.nn.Conv2d(1, 2, kernel_size=3)` is
this layer: 1 input channel, 2 filters, each 3 by 3, and its weight tensor holds
exactly the 18 shared weights plus one bias per filter.

A CNN layer is now clear: small patches, shared filters, feature maps. The next
page, [ResNet](02_resnet.md), asks what happens when you stack dozens of these
layers, and why a single addition in each block is what makes that possible.
