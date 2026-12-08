# ResNet: adding the input back

The page before this one, [CNNs](01_cnn.md), ended with a promise and a problem. A
CNN gets better as it gets deeper, because each layer up sees a wider area and
combines simpler patterns into bigger ones. However, when people stacked more and
more layers, training stopped working. This page explains why, and it explains the
fix. The fix is called **ResNet**, short for residual network, and it is one of the
most used ideas in all of deep learning. It is a single addition in each block.

The page answers four questions. Why does a deep plain network stop learning? What
does a residual block do, and why does adding the input back help? How much of the
training signal reaches the first layers, with and without that addition? And what
does a whole ResNet look like, from the picture to the answer?

The idea of a residual connection already appeared in [layers and
depth](../02_inside-a-network/08_layers-and-depth.md#5-residual-connections), and the
shrinking training signal appeared in [when the chain of multiplications goes
wrong](../03_how-training-works/03_backpropagation.md#5-when-the-chain-of-multiplications-goes-wrong).
This page puts the two together inside a CNN, with diagrams you can step through.

## Contents

1. [Why a deep plain network stops learning](#1-why-a-deep-plain-network-stops-learning)
2. [One residual block](#2-one-residual-block)
3. [How much training signal survives](#3-how-much-training-signal-survives)
4. [A normal CNN and a ResNet, step by step](#4-a-normal-cnn-and-a-resnet-step-by-step)
5. [The whole network: a stem and four stages](#5-the-whole-network-a-stem-and-four-stages)
6. [Using it in Python](#6-using-it-in-python)

---

## 1. Why a deep plain network stops learning

The last page said that deeper CNNs see more, so this section starts with why
simply adding layers does not work. A network learns through
[backpropagation](../03_how-training-works/03_backpropagation.md). After each guess,
an error signal starts at the output and travels backwards through the layers. Each
layer uses the part of the signal that reaches it to correct its own weights.

On its way back, the signal is multiplied by something at every layer. If that
multiplier is a little less than 1 at each layer, the signal shrinks a little at
each layer. Over many layers, a little shrinkage repeated many times becomes almost
nothing. This is called a **vanishing gradient**, and it is the same thing as
compound interest running backwards. So in a deep plain network the last layers,
near the output, learn well, and the first layers, near the picture, receive almost
no signal and barely change.

The effect is easy to see in practice. In the 2015 paper that introduced ResNet, a
plain CNN of 56 layers made more mistakes than a plain CNN of 20 layers, even on the
pictures it was trained on. The extra layers did not overfit. They simply could not
be trained.

So the problem is a signal that fades on its way back. The next section shows the
block that gives the signal a path along which it does not fade.

## 2. One residual block

The last section found that the training signal fades as it passes back through
many layers. A **residual block** gives the signal a second path that skips those
layers.

The diagram below animates one block. The input, called x, splits in two. One copy
goes through the block's layers: a convolution, then **batch normalisation**
(written BN, a step that rescales the numbers to keep them in a steady range; see
[why batch normalisation is used less
today](../04_making-training-work/02_normalisation-and-stability.md#3-why-batch-normalisation-is-used-less-today)),
then a ReLU activation, then a second convolution and BN. The output of those layers
is called F(x). The other copy of x goes along the **shortcut**, the curved path,
and it passes through unchanged, with no weights at all. At the plus sign the two
are added, giving F(x) + x, and a final ReLU follows. Watch the dots flow along both
paths, and press **Pause** to stop them.

[A residual block, and how much training signal survives. The top half animates one block; drag the "Number of layers" slider in the bottom half.](../../images/how-vision-networks-see/resnet/residual-block.html "diagram")

The addition changes what the layers have to learn. Without the shortcut, the
layers must produce the whole output from scratch. With it, the input is already
there, so the layers only have to learn the **change** to make to it. That change is
the **residual**, which is where the name comes from. If a block has nothing useful
to add, its layers can learn to output almost zero, and then the block passes its
input through untouched. So adding a block can never make the network worse at what
it already does, which is not true of a plain layer.

The addition also helps on the way back, which is the problem from the last
section. The error signal that reaches the plus sign is copied down both paths. The
shortcut has no weights, so the copy that goes down it arrives at the block's input
at full strength. The next section measures how much difference that makes over
many blocks.

## 3. How much training signal survives

The last section said that the shortcut carries the training signal back without
shrinking it. The bottom half of the diagram above turns that into numbers you can
change.

Each bar is one layer, with layer 1, the first one, on the left. The height of a bar
is how much of the error signal reaches that layer. The orange chart is a plain
network and the green chart is a ResNet. The numbers are chosen to show the idea,
not measured: a plain layer multiplies the signal by 0.8, and a residual block keeps
about 99 percent of it. Drag the **Number of layers** slider and watch the left end
of each chart.

The table below gives what the line under the charts reports for layer 1 at three
depths. Read each row as one network depth, and compare the two right-hand columns.

| Layers | Signal reaching layer 1, plain | Signal reaching layer 1, ResNet |
|---|---|---|
| 5 | 41% | 96.1% |
| 30 | 0.2% | 74.7% |
| 60 | about 2 millionths (1.9e-6) | 55.3% |

At 5 layers the plain network still works, because 41 percent of the signal is
plenty. At 30 layers the first layer of the plain network gets two thousandths of
the signal, which is about 480 times less than the ResNet's first layer receives.
At 60 layers the plain network's first layer gets nothing that matters, while the
ResNet's still gets more than half. That is why ResNets are built 50, 101 or 152
layers deep, and some are deeper still.

The charts show the size of the signal at the end of training. The next section
animates the signal moving, forwards and then backwards, through both kinds of
network.

## 4. A normal CNN and a ResNet, step by step

The last section measured how much signal survives. This section shows the same
story as a sequence of events, so you can see the order in which things happen
during one training step.

The diagram below has two stacks of four layers side by side, a normal CNN on the
left and a ResNet on the right. In the ResNet, a green shortcut arc skips every two
layers and adds its input back at a "+ x" sign. Press **Next** to go through the
four steps, and **Replay** to start again.

[Normal CNN vs ResNet, step by step. Press "Next" to go through the four steps.](../../images/how-vision-networks-see/resnet/normal-cnn-vs-resnet.html "diagram")

The four steps are these. In step 1, the forward pass, an image goes up through
the layers to make a guess. In the ResNet, a copy of each block's input also
travels along the shortcut and is added back in. In step 2, the normal CNN learns.
The error signal travels back down, and it shrinks at every layer, so layer 1 gets
almost nothing and barely learns. In step 3, the ResNet learns. Its signal also
travels back along the shortcuts, which do not shrink it, so every layer gets a
strong signal. The last step states the result: in the normal CNN only the top
layers learn well, while in the ResNet all layers learn, so you can stack many more
of them.

So far the page has looked at one block, or a small stack of them. The next section
puts the blocks together into a whole ResNet, from the picture in to the answer
out.

## 5. The whole network: a stem and four stages

The last section stacked a few residual blocks. A real ResNet arranges many blocks
into a fixed shape, and this section shows that shape.

In the diagram below, each slab is the data at one point in the network. The height
of a slab is the size of the picture, its width times its height. The thickness of
a slab is the number of **channels**, which means the number of feature maps
stacked together, one per filter.

[Full ResNet: stem plus four stages. The height of each slab is the picture size and its thickness is the number of channels.](../../images/how-vision-networks-see/resnet/resnet-stages.html "diagram")

The input is a colour picture of 224 by 224 pixels with 3 channels, one each for
red, green and blue. The **stem** is a few plain layers at the start that shrink the
picture quickly to 56 by 56 while making 64 channels, because running many layers
on the full-size picture would cost too much. Then come four **stages**. Each stage
is a group of residual blocks, and each new stage halves the picture's width and
height and doubles the number of channels. The table below lists the shape at the
end of each part. Read it from top to bottom, in the order the data flows.

| Part | Picture size | Channels |
|---|---|---|
| Input | 224 × 224 | 3 |
| Stem | 56 × 56 | 64 |
| Stage 1 | 56 × 56 | 64 |
| Stage 2 | 28 × 28 | 128 |
| Stage 3 | 14 × 14 | 256 |
| Stage 4 | 7 × 7 | 512 |

The halving and doubling is a trade between *where* and *what*. Each stage gives up
detail about exactly where things are, because the grid gets coarser. In return it
gets more channels to describe what is there, because deeper layers recognise more
kinds of pattern. After stage 4, the network averages each of the 512 feature maps
down to a single number and passes those 512 numbers to a final layer that gives the
answer, such as which of a thousand kinds of object the picture shows.

The numbers in a ResNet's name, such as ResNet-18 or ResNet-50, count its layers.
The versions differ in how many blocks each stage holds, but all of them share this
stem-and-four-stages shape. That shape is also why ResNet is so often used as a
**backbone**, the shared part described in [vision
backbones](../09_models-that-see/01_vision-backbones.md#3-convolutional-backbones-and-what-they-still-do-better).
Its four stages give feature maps at four sizes, which is exactly what [features at
several sizes](../09_models-that-see/01_vision-backbones.md#5-features-at-several-sizes)
asks for. The next two pages use a backbone of this kind, first to find objects and
then to label pixels.

Before that, the last section of this page checks the numbers above in NumPy.

## 6. Using it in Python

This page has two sets of numbers: the surviving signal and the stage shapes. Both
take a few lines to work out. Run the program with `pixi run python <file>` from
inside `code/`. Every number in a comment is what the line really prints, rounded to
the same places as the table.

```python
plain, residual = 0.8, 0.99           # what each layer keeps of the signal

for layers in (5, 30, 60):
    hops = layers - 1                  # layer 1 is this many layers below the top
    print(layers, round(plain ** hops * 100, 4), round(residual ** hops * 100, 1))
# 5 40.96 96.1
# 30 0.1547 74.7
# 60 0.0002 55.3

size, channels = 56, 64                # after the stem
for stage in range(1, 5):
    print(f'stage {stage}: {size} x {size} x {channels}')
    size, channels = size // 2, channels * 2
# stage 1: 56 x 56 x 64
# stage 2: 28 x 28 x 128
# stage 3: 14 x 14 x 256
# stage 4: 7 x 7 x 512
```

The diagram rounds the plain values to 41 percent and 0.2 percent. At 60 layers the
plain value is 0.0002 percent, which is the 1.9e-6 the diagram shows as a fraction.
A real ResNet is one line in a library. In torchvision, for example,
`torchvision.models.resnet18()` builds the 18-layer version with exactly the stage
shapes in the table.

A ResNet gives a deep, trainable stack that turns a picture into rich feature maps.
The next page, [YOLO](03_yolo.md), asks how such a stack can find every object in a
picture and draw a box round each one, in a single pass.
