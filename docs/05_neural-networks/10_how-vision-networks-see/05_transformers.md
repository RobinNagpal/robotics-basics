# Transformers: every word looks at every word

The page before this one, [U-Net](04_u-net.md), finished the four networks built
from convolutions. All four have one thing in common. A convolution looks only at a
small patch, so a CNN builds up the big picture slowly, one layer at a time. The
rest of this chapter is about models built on a different part, the
**transformer**, which lets every piece of the input look at every other piece in a
single step. The transformer was first made for text, so this page explains it with
words. The next pages then use the same part on pictures.

The page answers four questions. What problem did the transformer solve for the
networks that read text before it? What happens to a sentence, step by step, on its
way to a guess for the next word? What does **attention**, the transformer's main
idea, actually compute? And how do the pieces fit together into one block that is
repeated many times?

The book already has a whole chapter on [the
transformer](../06_the-transformer/01_attention.md), with every piece worked out in
detail. This page does not replace it. Instead it walks through the same ideas with
diagrams you can step through and click, and it links to the deeper page for each
piece.

## Contents

1. [The problem: reading one word at a time](#1-the-problem-reading-one-word-at-a-time)
2. [A transformer in seven steps](#2-a-transformer-in-seven-steps)
3. [Attention: what one word looks at](#3-attention-what-one-word-looks-at)
4. [Inside one block, layer by layer](#4-inside-one-block-layer-by-layer)
5. [One tiny block drawn as nodes and arrows](#5-one-tiny-block-drawn-as-nodes-and-arrows)
6. [Using it in Python](#6-using-it-in-python)

---

## 1. The problem: reading one word at a time

A new kind of network is easiest to understand through the problem it fixed, so
this section starts with the networks that read text before 2017. Those networks
were **recurrent neural networks**, usually shortened to RNNs. An RNN reads a
sentence one word at a time, from left to right. After each word it updates a small
list of numbers, its **memory**, and passes that memory on to the next word. So
everything the network knows about the early words has to travel through that one
memory, word after word.

The diagram below shows both ways of reading the sentence "The cat that I saw
yesterday was hungry". Press **Play**. In the top half, the RNN moves under each
word in turn, and the label counts how much of its memory of "cat" is left. In the
bottom half, the transformer handles all the words in one step, and arcs connect
"hungry" directly to every other word, with the strongest arc going to "cat".

[The problem: RNN reading vs transformer reading. Press "Play" to run both.](../../images/how-vision-networks-see/transformer/rnn-vs-transformer.html "diagram")

The table below lists what the RNN's memory of "cat" falls to as it reads. Read it
from left to right, one word at a time.

| Word reached | cat | that | I | saw | yesterday | was | hungry |
|---|---|---|---|---|---|---|---|
| Memory of "cat" left | 100% | 70% | 49% | 34% | 24% | 17% | 12% |

So by the time the RNN reaches "hungry", only 12 percent of "cat" is left, although
"cat" is exactly the word that "hungry" describes. This is the same fading as the
[vanishing gradient](02_resnet.md#1-why-a-deep-plain-network-stops-learning) on the
ResNet page, here running forwards along the sentence. The RNN has two more
problems. It is slow, because word 8 cannot start until word 7 is finished, so a
graphics card cannot work on all the words at once. And it is hard to train deep,
for the same reason the memory fades.

The transformer fixes all three at once. Any word reaches any other word in one
step, so nothing fades with distance. All the words are processed together, so a
graphics card runs them in parallel. The next section follows a sentence through a
transformer to see how it does this.

## 2. A transformer in seven steps

The last section showed what the transformer gives up and what it gains. This
section walks through the whole machine once, from a sentence in to a guessed next
word out, before the later sections look at the pieces more closely.

The diagram below predicts the word that comes after "The cat sat on the". Press
**Next** to add one step at a time, **Back** to go back, or **Play** to run through
them all. Under the picture, three rows explain each step: what happens, a tiny
example, and why it matters.

[A transformer in seven steps, with details for each. Press "Next" to add one step at a time.](../../images/how-vision-networks-see/transformer/transformer-in-seven-steps.html "diagram")

The seven steps happen in this order.

In step 1, the sentence is cut into **tokens**, which are whole words or pieces of
words, and each token gets an ID number from a fixed vocabulary. A network can only
multiply numbers, not letters, so this step does the job of the input layer.
[Tokens and embeddings](../05_turning-the-world-into-numbers/01_tokens-and-embeddings.md)
explains how text is cut up.

In step 2, each ID looks up its own row in a big table. That row is a list of
numbers called an **embedding**. The diagram draws 4 numbers per word, while real
models use 768 or more. The table is just weights learned by backpropagation, so
words with similar meanings end up with similar numbers, such as "cat" and "dog".

In step 3, a **position** signal is added to each word's numbers, so every word now
carries "what I am" and also "where I am". The RNN got word order for free by
reading from left to right. The transformer sees all the words at once, so without
this step "dog bites man" and "man bites dog" would look the same.

In step 4, the words look at each other. This is **attention**, and the next
section is about it. In step 5, each word goes on its own through the same small
MLP, the normal network from [the CNN page](01_cnn.md#1-a-normal-hidden-layer-sees-every-pixel).
The split of jobs is that attention gathers information from other words, and the
MLP processes it.

In step 6, each of those sub-steps adds its change on top of its input instead of
replacing it, which is the same F(x) + x shortcut as in
[ResNet](02_resnet.md#2-one-residual-block). Attention, the MLP and the shortcuts
together make one **block**, and the model stacks many blocks: 12 in GPT-2 small and
96 in GPT-3. In step 7, the last word's final numbers are turned into one score per
token in the vocabulary, and softmax turns the scores into probabilities. In the
diagram the model gives "mat" 62 percent, adds it to the sentence, and runs again.

Of the seven steps, only step 4 lets one word use another word's information. The
next section opens that step.

## 3. Attention: what one word looks at

The last section named attention as the step where words look at each other. This
section shows what that means for one word, using a sentence where the answer is
easy to check.

Each word makes three lists of numbers, each with its own weights. The **query**
says "what am I looking for?". The **key** says "what do I contain?". The **value**
says "what I will share". The query of one word is compared with the key of every
word, by multiplying matching numbers and adding them up, which is the same
weighted sum a single node computes. A function called **softmax** then turns those
scores into percentages that add up to 100. Finally the word becomes a mix of all
the words' values, in those percentages.

The diagram below uses the sentence "The cat drank milk because it was hungry".
Click any word in the bottom row. Lines go from it to every word in the top row, and
a thicker line means more attention. The line under the picture names the three
words it looks at most. The numbers were picked by hand to show the idea, not taken
from a trained model.

[Attention: click a word to see what it looks at. Thicker lines mean more attention.](../../images/how-vision-networks-see/transformer/attention-click-a-word.html "diagram")

The diagram starts with "it" selected, and "it" looks most at "cat", 63 percent,
then at "milk" and "hungry", 10 percent each. That is the right answer: "it" means
the cat. So after attention, the numbers for "it" are mostly the numbers for "cat",
and every later layer knows what "it" refers to. Nobody wrote a rule for this.
The query, key and value weights are learned, and the percentages are worked out
fresh for every sentence.

A real model runs many attention **heads** side by side, each with its own query,
key and value weights. One head might learn grammar, another which noun "it" points
to. This is like a CNN layer having several filters, each finding a different
pattern. [Attention](../06_the-transformer/01_attention.md#2-query-key-and-value-three-learned-projections)
works through the query, key and value numbers in detail.

Attention is one layer of a block. The next section puts it back among the other
layers and follows the shape of the numbers through a whole block.

## 4. Inside one block, layer by layer

The last section looked at attention alone. This section shows where it sits in a
real block, and what shape the numbers have after each layer, using the sizes of
GPT-2 small.

The diagram below has the main column on the left, from input tokens to next-word
probabilities, and the inside of multi-head attention on the right. Press **Next**
to light up one layer at a time. The rows under the picture say what happens, the
shape and numbers, and why it matters.

[Inside a transformer block, layer by layer. Press "Next" to step through the twelve layers.](../../images/how-vision-networks-see/transformer/transformer-block-layer-by-layer.html "diagram")

Two layers appear here that the seven steps did not show. The first is
**LayerNorm**, short for layer normalisation. For each token on its own, it shifts
and scales the token's numbers so that their average is 0 and their spread is 1.
This keeps the numbers in a steady range, so training stays stable even with dozens
of blocks. [Layer normalisation](../04_making-training-work/02_normalisation-and-stability.md#2-layer-normalisation-and-root-mean-square-normalisation)
explains it. The second is the **causal mask**. When a token compares its query
with the keys, the words to its right are blocked, so a token cannot peek at the
words it is meant to predict.

The table below follows the numbers through one block for the 5 tokens of "The cat
sat on the". Read it from top to bottom, in the order the data flows.

| Layer | Shape of the numbers |
|---|---|
| Embedding and position | 5 tokens × 768 |
| Query, key and value, per head | 5 × 64 each, for 12 heads |
| Scores, per head | 5 × 5, upper-right half masked |
| Heads joined, then a linear layer | 12 × 64 = 768, so back to 5 × 768 |
| MLP | 768 → 3,072 → 768, for each token |
| After both shortcuts | 5 × 768 |

The most important row is the last one. The shape at the end of the block is the
same as at the start, so the output of one block can go straight into the next
block. This running 5 × 768 grid is called the **residual stream**, because each
layer reads from it and adds its change back into it. After the last block, a final
LayerNorm and one linear layer turn each token's 768 numbers into a score for each
of the 50,257 tokens in GPT-2's vocabulary. [A transformer
block](../06_the-transformer/02_a-transformer-block.md#1-the-six-steps-of-one-block)
covers each layer in more depth.

The block is now a column of layers with shapes. The next section shrinks it so far
that every single number and arrow can be drawn, to show which arrows are ordinary
weights and which are not.

## 5. One tiny block drawn as nodes and arrows

The last section described a block by its layers and shapes. This section draws a
tiny block as a normal network of nodes and arrows, in the same way the CNN page
drew a CNN, so you can see exactly which nodes feed which.

The diagram below has three tokens, "The", "cat" and "sat", each with only 2
numbers. The columns from left to right are the embeddings, the attention mix, the
shortcut add, the MLP hidden layer, the MLP output and the block output. Click any
node to light up the arrows that feed it, or press **Step through the layers**. The
colour of an arrow says what kind it is: amber for attention, grey for a learned
weight, and dashed green for a shortcut copy.

[A tiny transformer block as nodes and arrows. Click any node, or press "Step through the layers".](../../images/how-vision-networks-see/transformer/toy-transformer-click-a-node.html "diagram")

The drawing shows three facts that are hard to see in a column of boxes.

First, the attention mix is the only column where arrows cross from one token to
another. "sat" takes 20 percent from "The", 50 percent from "cat" and 30 percent
from itself, and no arrow comes from a later token, because of the mask. These
attention weights are not learned weights. They are worked out fresh for every
sentence from the queries and keys.

Second, the shortcut arrows carry a straight copy, with no weight at all, and the
add node simply adds the copy to the attention result. This is ResNet's F(x) + x
again.

Third, the MLP arrows never cross between tokens. Each token is expanded from 2 to 4
numbers and shrunk back to 2, and every token uses the same weights. That is the
same weight sharing as one CNN filter reused at every position, here reused at
every token.

So a transformer block is two kinds of layer taking turns. Attention mixes tokens
with weights that depend on the sentence, and the MLP processes each token alone
with fixed shared weights. Before the next page uses this block on pictures, the
last section checks the numbers above in NumPy.

## 6. Using it in Python

This page has three kinds of number: the attention percentages for "it", the
softmax and mix inside attention, and the shapes of GPT-2 small. Each takes a few
lines to work out. Run the program with `pixi run python <file>` from inside
`code/`. Every number in a comment is what the line really prints.

```python
import numpy as np

words = ['The', 'cat', 'drank', 'milk', 'because', 'it', 'was', 'hungry']
raw = np.full(8, 0.02)                # every word gets a little attention
raw[[1, 3, 7, 5]] = [0.6, 0.1, 0.1, 0.08]   # what "it" looks at, by hand
weights = raw / raw.sum()             # make the row add up to 1
for i in np.argsort(-weights)[:3]:
    print(words[i], int(weights[i] * 100 + 0.5))   # rounded the way the diagram rounds
# cat 63
# milk 10
# hungry 10

scores = np.array([2.0, 1.0, 0.1])    # one query compared with three keys
soft = np.exp(scores) / np.exp(scores).sum()
print(soft.round(2), soft.sum().round(2))
# [0.66 0.24 0.1 ] 1.0

values = np.array([[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]])  # what each word shares
print((soft @ values).round(2))      # the mix the query takes home
# [0.71 0.29]

print(12 * 64, 768 * 4, np.sqrt(64))  # heads x size, MLP width, score divisor
# 768 3072 8.0
```

The first part gives the same three words and percentages as the attention diagram.
The second part shows softmax turning any three scores into percentages that add
up to 1. The third part is the mix: the query takes 66 percent of the first value,
24 percent of the second and 10 percent of the third. The last line gives the sizes
in the block table, and the 8 that the scores are divided by. In PyTorch, one
attention layer is `torch.nn.MultiheadAttention(768, 12)`, and a whole block is
`torch.nn.TransformerEncoderLayer`.

A transformer lets every piece of the input look at every other piece from the very
first block. The next page, [RF-DETR](06_rf-detr.md), cuts a picture into patches,
treats each patch like a word, and uses this block to find objects without the
clean-up step that YOLO needs.
