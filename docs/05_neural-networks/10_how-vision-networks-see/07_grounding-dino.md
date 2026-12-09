# Grounding DINO: type a word, get boxes

The page before this one, [CLIP and SigLIP 2](06_clip-and-siglip-2.md), built a
model that turns a whole picture into one vector and compares it with the vector
of a caption. That tells you *whether* a picture shows a dog. It does not tell you
*where* the dog is, because one vector for the whole picture has no places in it.
This page joins that idea to the detectors from earlier in the chapter. The result
is **Grounding DINO**, a detector that draws a box round every object that matches
the words you type, even words it never saw boxes for during training.

The page answers four questions. How can a detector take its list of object names
as text, instead of having a fixed list built in? Where in the network do the
picture and the words meet, and why do they meet more than once? How does the
model decide where to start looking? And how does it turn its final guesses into
boxes with names, without the clean-up step that YOLO needed?

The word **grounding** means connecting a phrase to one particular region of one
particular picture. [Grounding a phrase to a
region](../09_models-that-see/03_open-vocabulary-vision.md#4-grounding-a-phrase-to-a-region)
explained why that matters on a robot and where it goes wrong. This page opens the
network that does the matching, one layer at a time.

## Contents

1. [A detector whose class list is text](#1-a-detector-whose-class-list-is-text)
2. [Two backbones: one for the picture, one for the words](#2-two-backbones-one-for-the-picture-one-for-the-words)
3. [The feature enhancer: the first meeting](#3-the-feature-enhancer-the-first-meeting)
4. [Language-guided query selection](#4-language-guided-query-selection)
5. [The decoder, the boxes and the word scores](#5-the-decoder-the-boxes-and-the-word-scores)
6. [The same model as nodes and arrows](#6-the-same-model-as-nodes-and-arrows)
7. [Using it in Python](#7-using-it-in-python)

---

## 1. A detector whose class list is text

The last page matched a whole picture with words, so this section starts by
showing what changes when the matching is done for every part of a picture.
A normal detector such as [YOLO](03_yolo.md) is trained with a fixed list of
names, for example 80 kinds of object. Its last layer gives one score per name on
that list, so it can never find a thing whose name is not there. Grounding DINO
replaces that last layer with a comparison against the words you type. So the list
of names is chosen when you use the model, not when it is trained.

The diagram below runs the whole idea in five steps on a small park scene. Choose
one of the prompts at the top, then press **Next** to go through the steps, or
**Play** to run them.

[Grounding DINO in five steps. Choose a prompt, then press "Next" to go through the steps.](../../images/how-vision-networks-see/grounding-dino/type-a-word-get-boxes.html "diagram")

The five steps are these. In step 1, the picture is cut into patches, and an image
network turns each patch into a list of numbers. A text network does the same for
each word you typed. In step 2, the words and the patches look at each other, so
the patch features learn what was asked for. In step 3, the patches that match the
words best are picked as starting points for boxes. In step 4, each starting point
is refined, layer after layer, from a rough dashed box into a tight one. In step 5,
each box is scored against each word, and only boxes whose score passes a
threshold are kept and named.

Try the prompt "red umbrella". There is no umbrella in the scene, so no box scores
above the threshold and nothing is drawn. The model does not force a guess. Try
"person . bench" as well. Several names are typed in one prompt, separated by full
stops, and the model finds both kinds of object in one pass.

The diagram showed the steps from the outside. The next section starts opening the
network, beginning with the two parts that read the picture and the words.

## 2. Two backbones: one for the picture, one for the words

The last section said that the picture and the words are each turned into lists
of numbers. This section shows the two networks that do that, because everything
after them works on their output.

The diagram below is the whole architecture. Press **Next** to light up one part at
a time. Each step has a short explanation under the drawing. This section covers
the first three steps, and the next three sections cover the rest.

[Grounding DINO architecture, layer by layer. Press "Next" to light up one part at a time.](../../images/how-vision-networks-see/grounding-dino/architecture-layer-by-layer.html "diagram")

Step 1 is the two inputs: an image of any size, and a text prompt such as
"dog . person .". The prompt may be up to 256 tokens long. The list of names is
only text, so it can be different every time you run the model.

Step 2 is the **image backbone**, a **Swin transformer**. A Swin transformer works
like a CNN that shrinks the picture step by step, but inside small windows it uses
[attention](../06_the-transformer/02_the-transformer-step-by-step.md) instead of fixed filters. It gives feature maps at
four sizes. The fine maps help with small objects, and the coarse maps help with
big ones, which is the idea of [features at several
sizes](../09_models-that-see/01_vision-backbones.md#5-features-at-several-sizes).
Every spot on every map becomes one **image token**, a list of 256 numbers. A
normal picture gives more than 10,000 of them.

Step 3 is the **text backbone**, **BERT**. BERT is a text transformer that was
trained on a very large amount of text. It turns each token of the prompt into a
list of numbers that also knows about the words next to it, and a projection makes
each list 256 numbers long, the same as the image tokens. This is where the
model's knowledge of words comes from. The word "dog" already carries meaning
learned from text, which is how the model can handle names it never had boxes for.

So the model now holds two separate piles of 256-number tokens, one for the
picture and one for the words. The next section is about the first place where the
two piles are mixed.

## 3. The feature enhancer: the first meeting

The last section ended with image tokens and text tokens that know nothing about
each other. In CLIP, the two only met once, at the very end, in a single dot
product. Grounding DINO mixes them much earlier, and this section, step 4 of the
architecture diagram, shows how.

The **feature enhancer** is a stack of six layers. Each layer does four things, in
this order:

- Each image token looks at a few other image tokens. This is **deformable
  self-attention**, which means each token looks only at a few sampled spots
  instead of all 10,000, so it stays cheap.
- Each text token looks at the other text tokens, with normal self-attention.
- The image tokens look at the text tokens, and the text tokens look at the image
  tokens. This is **cross-attention**, attention in which the queries come from one
  kind of token and the keys and values from the other. It runs in both
  directions.
- A small MLP processes each token on its own.

The shapes do not change. The image tokens and the text tokens go in and come out
with 256 numbers each. What changes is what the numbers say. After the enhancer, an
image token on the dog "knows" that the word "dog" was typed, and the word "dog"
"knows" what is in this particular picture.

The fused tokens are richer, but there are still more than 10,000 image tokens.
The next section shows how the model picks a few hundred of them as places to
start looking.

## 4. Language-guided query selection

The last section left every image token aware of the prompt. This section,
step 5 of the architecture diagram, uses that awareness to decide where boxes
should start.

Like [RF-DETR](05_rf-detr.md), Grounding DINO finds objects with **queries**. A
query is a slot that will end up describing at most one object, with a box. A plain
detector of this kind starts its queries from learned guesses that are the same for
every picture. Grounding DINO starts them from the picture and the words instead.
It compares every image token with every text token, using a dot product. Each
image token keeps its best match. Then the 900 image tokens with the highest scores
are kept. Their positions become the 900 starting boxes, called **anchors**. The
content part of each query starts as a learned vector.

This is called **language-guided query selection**, because the words decide where
the model looks first. Patches that match nothing you typed are mostly ignored. So
the decoder does not have to search the whole picture. It starts where the words
already fit. The text features are kept as well, because the next steps use them
again.

So the model now has 900 rough boxes, placed where the words seem to fit. The next
section turns those rough boxes into tight boxes with names.

## 5. The decoder, the boxes and the word scores

The last section gave the model 900 starting points. This section covers steps 6
to 9 of the architecture diagram, which refine those points and decide which ones
to keep.

The **cross-modality decoder** is the second place where the picture and the words
meet. It is another stack of six layers. In each layer, the 900 queries do four
things, in this order:

- They look at each other, with self-attention. This lets two queries notice that
  they are chasing the same object, so that only one of them keeps it.
- They look into the image tokens near their box, with deformable cross-attention.
- They look at the text tokens, with cross-attention.
- They pass through an MLP.

After every decoder layer, the **box head**, a small MLP, turns each query into a
correction for its box. A box is 4 numbers: the centre's x and y, the width and the
height. Because the box is corrected after each of the six layers, a rough starting
box becomes a tight box step by step.

At the end, the model scores each query against each text token with a dot product.
So the output is a score per word, not a score per fixed class. This is the key
change from a normal detector, because the "classifier" is now the text you typed.
The table below lists the shapes as they flow through the parts this page has
covered. Read it from top to bottom, in the order the data flows.

| Part | What comes out |
|---|---|
| Image backbone | more than 10,000 image tokens, 256 numbers each |
| Text backbone | one 256-number token per text token, at most 256 |
| Feature enhancer, 6 layers | the same shapes, now fused |
| Query selection | 900 queries |
| Decoder, 6 layers | 900 queries, 256 numbers each |
| Box head | 4 numbers per query |
| Word scores | 900 × the number of text tokens |

Two thresholds decide the output. A query is kept if its best word score is above
the **box threshold**. Then the words whose score with that query is above the
**text threshold** become its name. The official demo uses a box threshold of 0.35
and a text threshold of 0.25. There is no clean-up step for duplicate boxes, unlike
the [non-maximum suppression](03_yolo.md#3-the-same-steps-one-at-a-time) YOLO needs. During training, each real
object is matched to exactly one query, so the model learns not to box the same
thing twice.

The method works well in practice. The large version, with a Swin-L backbone,
scores 52.5 AP on COCO without ever being trained on COCO pictures. AP, average
precision, is the usual detector score explained in [measuring a detector
honestly](../09_models-that-see/02_detection-and-segmentation.md#4-measuring-a-detector-honestly).

That finishes the architecture as a set of blocks. The next section draws a tiny
version of it as nodes and arrows, so you can see which arrows carry the words
into the picture.

## 6. The same model as nodes and arrows

The last four sections described the parts of Grounding DINO in words. This section
shows the whole flow in one tiny network, so that each kind of connection can be
seen.

The diagram below has six image tokens and two words, "dog" and "person". The
columns, from left to right, are the input tokens, the enhancer, the queries, the
decoder, the boxes and the best match. Click any node to see which arrows feed it
and what they mean. The legend says what each colour of arrow is. The scores are
made up for teaching.

[A tiny Grounding DINO drawn as nodes and arrows. Click any node to see what feeds it.](../../images/how-vision-networks-see/grounding-dino/toy-grounding-dino-click-a-node.html "diagram")

Follow the flow from left to right. In the enhancer, each image token gets grey
arrows from its neighbours and purple arrows from both words, and each word gets
arrows from all six image tokens. The six image tokens show grass, a dog's head, a
dog's body, grass again, a person and the sky. Query selection keeps the three
spots that match a word best: the dog's head, the dog's body and the person. In the
decoder, each query looks at the other queries, at the image tokens near its box
and at both words. Each query then gives a box and a score against each word.

The table below gives the final scores in the diagram. Read each row as one query,
and compare its best score with the box threshold of 0.35.

| Query | Started from | Score for "dog" | Score for "person" | Result |
|---|---|---|---|---|
| 1 | dog head | 0.82 | 0.05 | kept as "dog" |
| 2 | dog body | 0.12 | 0.03 | dropped |
| 3 | person | 0.06 | 0.77 | kept as "person" |

Queries 1 and 2 both started on the dog. However, they looked at each other in the
decoder, and query 1 took the dog, so query 2's scores fell below the threshold.
That is the self-attention among queries doing the job of the clean-up step.

The last section of this page checks the selection and the threshold in a few
lines of NumPy.

## 7. Using it in Python

This page's two decisions, which spots become queries and which queries are kept,
are each a few lines of arithmetic. The program below scores six toy image tokens
against two words, keeps the best three as queries, and then applies the box
threshold to the toy diagram's final scores. Run it with `pixi run python <file>`
from inside `code/`. Every number in a comment is what the line really prints.

```python
import numpy as np

# Six image tokens and two words, each a list of 3 numbers:
# how much it looks like a dog, like a person, like background.
patches = ['grass', 'dog head', 'dog body', 'grass', 'person', 'sky']
image = np.array([[0.1, 0.0, 0.9],
                  [0.9, 0.1, 0.2],
                  [0.8, 0.0, 0.3],
                  [0.0, 0.1, 0.9],
                  [0.1, 0.9, 0.2],
                  [0.0, 0.0, 1.0]])
words = ['dog', 'person']
text = np.array([[1.0, 0.0, 0.0],
                 [0.0, 1.0, 0.0]])

scores = image @ text.T                 # every image token against every word
best = scores.max(axis=1)               # each token keeps its best match
print(best)                             # [0.1 0.9 0.8 0.1 0.9 0. ]

keep = np.sort(np.argsort(-best)[:3])   # the 3 best tokens become queries
print([patches[i] for i in keep])       # ['dog head', 'dog body', 'person']

# After the decoder, each query is scored against each word again.
# These are the toy diagram's numbers, made up for teaching.
query_scores = np.array([[0.82, 0.05],
                         [0.12, 0.03],
                         [0.06, 0.77]])
box_threshold = 0.35
for q, row in enumerate(query_scores, start=1):
    word = words[row.argmax()]
    verdict = 'keep' if row.max() > box_threshold else 'drop'
    print(q, word, row.max(), verdict)
# 1 dog 0.82 keep
# 2 dog 0.12 drop
# 3 person 0.77 keep
```

The selection picks the same three spots as the diagram, and the threshold keeps
the same two boxes. The real model does the same with 256 numbers per token, more
than 10,000 image tokens and 900 queries. It is available in the Hugging Face
`transformers` library as `AutoModelForZeroShotObjectDetection`, which takes a
picture and a prompt such as "a dog. a person." and returns boxes, scores and
words.

Grounding DINO gives you a box for anything you can name. A robot that has to pick
something up needs more than a box, though: it needs the exact outline. The next
page, [SAM 3](08_sam-3.md), keeps the idea of finding objects from words and adds a
mask for every object it finds.
