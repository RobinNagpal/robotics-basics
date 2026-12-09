# CLIP and SigLIP 2: pictures and words in one space

The page before this one, [RF-DETR](05_rf-detr.md), built a detector out of a
transformer. Its object queries each report one object or "nothing", so it gives
clean boxes with no clean-up step. That detector still has the limit every
detector in this chapter has had so far. Its last layer has one output for each
class it was trained on, so it can only ever name one of those classes. If you
want it to find a hex key and "hex key" was not on the list, you have to collect
labelled pictures and train it again.

This page is about the models that remove that limit. **CLIP**, short for
Contrastive Language–Image Pre-training, was published by OpenAI in 2021.
**SigLIP 2** is a newer model from Google built on the same idea, and SigLIP
stands for Sigmoid Loss for Language–Image Pre-training. Both turn a picture into
a list of numbers and a piece of text into a list of numbers of the same length,
and both are trained so that the two lists land close together when the words
describe the picture. After that, the list of classes is just text that you type,
and you can change it at any time.

The page answers four questions. How does a grid of photos and captions train
such a model, and how do CLIP and SigLIP train it differently? How do you then
use the model to label a photo with words it was never trained on? What happens
inside the two networks, layer by layer, from pixels and letters to one score?
And how do all of those steps fit together in a model small enough to follow every
number?

The idea of one shared space for pictures and words was introduced in [one space
for pictures and for
words](../09_models-that-see/03_open-vocabulary-vision.md#2-one-space-for-pictures-and-for-words).
That page explained what the space is for on a robot. This page opens the model
that makes the space and steps through it with the diagrams. The scores in the
demos are made up for teaching, and each diagram says so too.

## Contents

1. [Training with a grid of photos and captions](#1-training-with-a-grid-of-photos-and-captions)
2. [Using it: label a photo with any words](#2-using-it-label-a-photo-with-any-words)
3. [The two towers, layer by layer](#3-the-two-towers-layer-by-layer)
4. [The loss, and what SigLIP 2 adds](#4-the-loss-and-what-siglip-2-adds)
5. [A tiny two-tower model as nodes and arrows](#5-a-tiny-two-tower-model-as-nodes-and-arrows)
6. [Using it in Python](#6-using-it-in-python)

---

## 1. Training with a grid of photos and captions

A model that names things from text has to learn which words go with which
pictures, so this section starts with the data it learns from. The data is not
labelled by hand. It is pairs of a photo and the caption that was written next to
it, collected from the internet. CLIP was trained on about 400 million such
pairs. Nobody marks where the dog is. The only thing the model is told is that
this caption belongs to this photo.

Training takes a **batch** of pairs at a time. The model scores every photo in the
batch against every caption in the batch, which gives a grid. The rows are photos
and the columns are captions. Only the cells on the diagonal are true pairs,
because only there does a photo meet its own caption. Every other cell is a photo
with somebody else's caption.

The diagram below shows a batch of four pairs. Before training, the scores are
random. Press **Train** and watch the diagonal cells, which are drawn with a
dashed border, grow while the others fade. Then switch between the two buttons
**CLIP: pick one per row** and **SigLIP: yes or no per cell**, and press Train
again.

[CLIP and SigLIP 2: match photos with captions. Press "Train", switch between CLIP and SigLIP, then pick a set of labels in the bottom half.](../../images/how-vision-networks-see/clip-and-siglip-2/match-photos-and-captions.html "diagram")

The two buttons are the one real difference between the two models. CLIP treats
each row as a **multiple-choice test**. The photo of the dog must pick its caption
out of the four in its row, so the four scores in a row are turned into
percentages that add up to 100. This step is called **softmax**, and it was used
for the same job of choosing one answer in [the score of being
wrong](../03_how-training-works/01_the-score-of-being-wrong.md). SigLIP treats
every cell as its own **yes-or-no question**: do these two match? Each cell goes
through a **sigmoid**, the S-shaped curve that turns any number into a value
between 0 and 1, so a row does not have to add up to 100.

The table below gives the first row, the dog photo, after training in each mode.
Read across a row to see how the model spreads its belief over the four captions.

| Mode | "a dog" | "a red car" | "a cup of tea" | "a sunny beach" |
|---|---|---|---|---|
| CLIP | 100% | 0% | 0% | 0% |
| SigLIP | 98% | 1% | 1% | 5% |

The SigLIP row adds up to about 104 percent rather than 100, and that is allowed,
because each cell answers its own question. This is also why SigLIP needs less
memory. CLIP has to see the whole row before it can turn any cell into a
percentage, so every score in a big batch has to be compared with every other.
SigLIP can work out each cell alone, so it trains well with smaller batches.

So training pulls matching photos and captions together and pushes the rest
apart. The next section shows what that buys you once training is over.

## 2. Using it: label a photo with any words

The last section trained the model on a grid of pairs. This section uses the
trained model on a new photo, and it shows why the training is worth doing.

Look at the bottom half of the diagram above. It shows one photo, a golden dog
lying on grass, and four buttons. Each button is a different set of labels.
Press them in turn. The model has never been trained on any of these label sets.
It simply scores the photo against each label and turns the scores into
percentages.

The table below lists what the diagram shows for each set. Read each row as one
question you could ask about the same photo.

| Label set | What the model answers |
|---|---|
| dog / cat / car | "a dog" 92%, "a cat" 6%, "a car" 2% |
| Dog breeds | "a golden retriever" 81%, "a poodle" 11%, "a husky" 8% |
| Mood | "a relaxed animal" 77%, "an angry animal" 23% |
| Places | "on grass" 85%, "on a sofa" 10%, "in snow" 5% |

Nothing was retrained between the rows. The same image vector was compared with
four different lists of text vectors. A normal classifier would need a new output
layer and new labelled pictures for each row. This is what **zero-shot**
classification means: the model labels a picture with classes it was given no
examples of. The list of classes is **open**, because you choose it at the moment
you ask.

Labels usually work best when they are written as a short sentence, such as "a
photo of a dog" rather than "dog", because the captions the model was trained on
were sentences. The same vectors also give you image search: turn a million photos
into vectors once, and then any typed sentence finds the closest ones.

The diagram so far has treated the model as a box that gives scores. The next
section opens the box and follows a photo and a caption through it, one layer at a
time.

## 3. The two towers, layer by layer

The last section used the model without looking inside it. This section shows the
inside, and the most important thing about it is that there are two separate
networks, one for pictures and one for text. People call them the two
**towers**, because in the diagram each is a tall stack of layers.

The diagram below draws the image tower on the left in teal and the text tower on
the right in purple. They meet only at the bottom, at the similarity score. Press
**Next** to go through the eleven steps. Each step lights up its blocks and
explains what happens, gives a tiny example and says why it matters.

[CLIP and SigLIP 2 architecture, layer by layer. Press "Next" to go through the eleven steps.](../../images/how-vision-networks-see/clip-and-siglip-2/architecture-layer-by-layer.html "diagram")

Steps 1 to 6 follow the photo. The photo is resized to 224 by 224 pixels and cut
into squares of 16 by 16 pixels, which gives a 14 by 14 grid of 196 **patches**.
Each patch is treated like one word of the picture. One linear layer turns each
patch's 768 pixel numbers into a feature list, and a position signal says where
the patch was. This is exactly the [vision
transformer](../09_models-that-see/01_vision-backbones.md#2-the-vision-transformer-patch-by-patch)
described earlier. The patches then pass through a stack of transformer blocks,
the same block as in [the transformer, step by
step](../06_the-transformer/02_the-transformer-step-by-step.md), with one difference:
there is no mask, so every patch may look at every other patch, left or right.

The table below lists the shape of the data after each step of the image tower for
a base-size model. Read it from top to bottom, in the order the photo flows.

| Step | Shape |
|---|---|
| Image | 224 × 224 pixels × 3 colours |
| Cut into patches | 196 patches of 16 × 16 × 3 = 768 numbers |
| Patch embedding and position | 196 × 768 (197 with CLIP's extra token) |
| Vision transformer, 12 blocks | 196 × 768 |
| Pool to one vector | 1 × 768 |
| Project into the shared space | for example 512 numbers |

The **pool** step is where many patch outputs become one list for the whole
photo, because a caption has to be compared with the whole photo and not with
each patch. CLIP adds one extra token at the start, called the **CLS token**, short
for classification token, and takes its output as the summary. SigLIP and SigLIP
2 use a **MAP head** instead, short for multihead attention pooling: one learned
query looks at all the patches through attention and returns their weighted mix.

The last step of each tower divides the vector by its own length, so its length
becomes 1. This is called **normalising**. After it, the dot product of an image
vector and a text vector is the cosine of the angle between them. A value of 1
means they point the same way, and 0 means they are unrelated.

Step 7 runs the caption through the text tower in the same way. The caption is
split into tokens, embedded, passed through a text transformer, pooled into one
vector, projected and normalised. CLIP pools by taking the output at the
end-of-text token, and SigLIP 2 uses a MAP head here too. Keeping the towers
separate is useful in practice, because each side can be computed alone. Millions
of photos can be turned into vectors once and searched later with text nobody
had thought of when they were stored.

Step 8 is the only place the two towers meet. The **similarity score** is the dot
product of the two vectors, multiplied by a learned number t called the
**temperature**, plus a learned bias b in SigLIP. So the score is t × cos + b, one
number for each photo and caption pair.

The score is what training works on. The next section shows how training turns
the grid of scores into an error, and what SigLIP 2 adds while it trains.

## 4. The loss, and what SigLIP 2 adds

The last section ended with one score per photo and caption pair. This section
turns a grid of those scores into the error that
[backpropagation](../03_how-training-works/03_backpropagation.md) uses, which is
step 9 of the diagram above.

Take a batch of N photo and caption pairs and score all N × N combinations. CLIP
applies a softmax along each row, so each photo must pick its own caption, and
then applies a softmax along each column, so each caption must pick its own
photo. SigLIP applies a separate sigmoid to every cell instead. Its target is +1
on the true pairs and −1 everywhere else. That is the same choice the grid demo
showed with its two buttons, now written as the rule that trains the weights.

SigLIP's bias b starts at −10. A score of −10 goes through the sigmoid to almost
0, so at the start the model assumes that a pair does not match. That is a good
starting guess, because in a batch of N pairs only N cells out of N × N are true
pairs, and the rest are all mismatches.

Step 10 is what makes SigLIP 2 more than SigLIP. During training only, SigLIP 2
adds a small text decoder that reads the image features before they are pooled.
It learns to write captions and to describe regions of the photo, a method called
LocCa. In the last 20 percent of training it also adds two more tasks, called
self-distillation and masked prediction. All of these are removed after
training, so the finished model has the same shape as SigLIP. What they leave
behind is better image features. The extra tasks teach the patch features where
things are, not just what is in the picture, and that helps dense tasks such as
labelling every pixel.

Step 11 is the use you saw in [label a photo with any
words](#2-using-it-label-a-photo-with-any-words). There is one more use worth
knowing. The chat models that read pictures feed the patch features from an image
tower like this one into their language model. [Vision-language
models](../11_language-and-multimodal-models/03_vision-language-models.md) come
back to that.

The architecture diagram used blocks and shapes. The next section draws a tiny
version of the same model as single nodes and arrows, so you can follow every
number from the input to the score.

## 5. A tiny two-tower model as nodes and arrows

The last two sections described each step in words. This section shrinks the
whole model until each number is one node, the same way the [CNN drawn as a
network](01_cnn.md#4-the-same-cnn-drawn-as-a-normal-network) shrank a CNN layer.

In the diagram below, the image tower runs along the top with 4 patches, and the
text tower runs along the bottom with 3 tokens. Each tower has a transformer
layer, a pool node, three projection nodes and three normalised nodes. The two
towers meet at the **dot** node and then the **score** node on the right. Click any
node to see the arrows that feed it and the sum it computes. Use the two buttons
at the top to switch the caption between "a dog" and "a car".

[A tiny CLIP or SigLIP 2 as nodes and arrows. Switch the caption, then click any node.](../../images/how-vision-networks-see/clip-and-siglip-2/toy-clip-click-a-node.html "diagram")

Start with the normalise nodes. The image projection is the three numbers 1.24,
1.42 and 0.66. Their length is about 2.0, so dividing each by 2.0 gives 0.62, 0.71
and 0.33, a vector of length 1. The normalise node has three arrows, not one,
because the length depends on all three numbers. The pool node shows the MAP head
at work: its four arrows carry attention weights of 10, 40, 40 and 10 percent, so
the two middle patches count most.

Now click the dot node, first with "a dog" and then with "a car". The table below
lists what the diagram shows. Read each row as one caption tested against the same
photo.

| Caption | Text vector after normalising | Dot product | Score |
|---|---|---|---|
| "a dog" | 0.58, 0.74, 0.34 | 1.00 | match, 99.96% |
| "a car" | 0.15, −0.30, 0.94 | 0.19 | no match, 0.03% |

The dot product for "a dog" is 1.00, because the two vectors point almost the same
way. For "a car" it is 0.19, because they point in quite different directions.
The score node then applies SigLIP's rule, sigmoid(t × dot + b), here with t = 20
and b = −12. Those two values are made up for the toy. A real SigLIP learns both,
and its b starts at −10. A CLIP model would instead compare this caption with all
the other captions through a softmax.

Two things in this diagram matter more than the numbers. The towers never send an
arrow to each other until the dot node, which is why each side can be computed
alone. And the dot node is the weighted sum from [one
neuron](../02_inside-a-network/03_one-neuron.md), with the image numbers as inputs
and the text numbers as the weights.

Every number in that table can be worked out in a few lines, and the last section
of this page does that.

## 6. Using it in Python

This page has two sets of numbers: the toy model's vectors and scores, and the
match grid after training. Both take a few lines of NumPy. Run the program with
`pixi run python <file>` from inside `code/`. Every number in a comment is what the
line really prints.

```python
import numpy as np

image = np.array([1.24, 1.42, 0.66])        # the image tower's projected vector
dog = np.array([0.87, 1.11, 0.51])          # the text tower's vector for "a dog"
car = np.array([0.30, -0.60, 1.88])         # and for "a car"

def unit(v):
    # Divide by the length, so the length becomes 1. Rounded to 2 places,
    # as the diagram shows them.
    return np.round(v / np.linalg.norm(v), 2)

print(np.round(np.linalg.norm(image), 2))   # 2.0
print(unit(image))                          # [0.62 0.71 0.33]

for name, text in (('dog', dog), ('car', car)):
    cos = unit(image) @ unit(text)          # the dot product of two unit vectors
    score = 1 / (1 + np.exp(-(20 * cos - 12)))   # SigLIP: sigmoid(t * cos + b)
    print(name, round(cos, 3), round(score * 100, 2))
# dog 0.997 99.96
# car 0.19 0.03

# The match grid after training: rows are photos, columns are captions.
s = np.array([[5, -4, -4, -2],
              [-4, 5, -4, -3],
              [-4, -4, 5, -3],
              [-2, -3, -3, 5]])
clip = np.exp(s) / np.exp(s).sum(axis=1, keepdims=True)   # softmax along each row
siglip = 1 / (1 + np.exp(-(s - 1)))                       # sigmoid in each cell
print(np.round(clip[0] * 100))      # [100.   0.   0.   0.]
print(np.round(siglip[0] * 100))    # [98.  1.  1.  5.]
print(clip.sum(axis=1), np.round(siglip.sum(axis=1), 2))
# [1. 1. 1. 1.] [1.04 1.01 1.01 1.07]
```

The dot product for "a dog" is 0.997, which the diagram rounds to 1.00. The last
line shows the difference between the two losses in one place: every CLIP row adds
up to exactly 1, and the SigLIP rows do not. A real model is a few lines in a
library. In Hugging Face Transformers, for example, `AutoModel.from_pretrained`
with a SigLIP 2 checkpoint gives both towers, and its output holds one score for
every image and text pair you pass in.

CLIP and SigLIP 2 can say how well a whole photo fits some words, but they do not
say where in the photo the thing is. The next page, [Grounding
DINO](07_grounding-dino.md), asks how a model can take the words you type and draw
a box round each matching object.
