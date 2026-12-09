# Recurrent neural networks

The page before this one, [pictures, sound and robot
states](../05_turning-the-world-into-numbers/02_pictures-sound-and-robot-states.md),
ended with a row of vectors, one for each token, ready to be read by a network. This
chapter is about the network that reads them today, the **transformer**. The
transformer was invented to replace an older design, so this page starts with that
older design. It is called a **recurrent neural network**, usually shortened to
RNN, and for years it was the standard way to read a sentence, a sound or any other
sequence.

The page answers four questions. What does a recurrent network do at each word?
How does one small cell read a sentence of any length? Why do the early words of a
long sentence barely affect what it learns? And why does reading one word at a time
waste most of a modern processor? The last section then shows what the transformer
does instead, which is the question the rest of this chapter answers.

The chapter is for a reader who has read [one
neuron](../02_inside-a-network/03_one-neuron.md) and [tokens and
embeddings](../05_turning-the-world-into-numbers/01_tokens-and-embeddings.md), so
that a weighted sum, an activation and a token's vector are familiar. The diagrams
on this page and the next are live. Press **Next** and **Back** to move through
their steps, and on GitHub, where nothing runs, open each one from its link. The
numbers in the first two diagrams come from one tiny network, and the NumPy program
at the end of the page prints every one of them.

## Contents

1. [One step of a recurrent network](#1-one-step-of-a-recurrent-network)
2. [One cell, unrolled over a sentence](#2-one-cell-unrolled-over-a-sentence)
3. [Training: the signal fades on its way back](#3-training-the-signal-fades-on-its-way-back)
4. [One word at a time leaves the processor idle](#4-one-word-at-a-time-leaves-the-processor-idle)
5. [What the transformer does instead](#5-what-the-transformer-does-instead)
6. [Using it in Python](#6-using-it-in-python)

---

## 1. One step of a recurrent network

A recurrent network is easiest to understand one word at a time, so this section
looks at a single step. The network is a **cell**, a small layer that reads one word
and keeps a short list of numbers called the **hidden state**. The hidden state is
the cell's memory of everything it has read so far.

The diagram below shows the cell at the moment it reads the word "cat", the second
word of "The cat sat". Press **Next** to go through its five steps. Each word in
this example is a vector of 2 numbers, and the memory is 2 numbers too, so that
every number fits on the screen.

[One step of a recurrent network, reading the word "cat". Press "Next" to go through the five steps.](../../images/the-transformer/recurrent-neural-networks/one-step-of-a-recurrent-network.html "diagram")

The five steps happen in this order. First, two things arrive: the word "cat" and
the memory the cell wrote after "The". Second, the word is multiplied by a weight
matrix called Wx. Third, the memory is multiplied by a second weight matrix called
Wh. Fourth, the two results and a bias are added. Fifth, the activation function
**tanh** squeezes each number into the range −1 to 1, and the result is the new
memory. The table below lists the numbers at each step. Read it from top to bottom.

| Step | Numbers |
|---|---|
| Word "cat" | x = [0.00, 1.00] |
| Memory from "The" | h = [0.46, 0.29] |
| Wx × x | [−0.30, 0.80] |
| Wh × h | [0.31, 0.02] |
| Sum with bias [0.00, 0.10] | z = [0.01, 0.92] |
| New memory, tanh(z) | h = [0.01, 0.73] |

Steps two, four and five are exactly what one neuron does: a weighted sum, a bias
and an activation. Step three is the only new part. One of the cell's inputs is its
own output from one step earlier, and that loop is what the word "recurrent" means.
The squeeze in step five matters too, because the memory is fed back in at every
word, and without a limit its numbers could grow larger and larger.

So one step turns a word and an old memory into a new memory. The next section asks
how the same cell reads a whole sentence.

## 2. One cell, unrolled over a sentence

The last section looked at one step. This section follows the cell through every
word of the sentence, to show how a single small cell can read a sentence of any
length.

The diagram below starts with the cell drawn with its loop. Press **Next** and it is
**unrolled**, which means it is drawn once for each word, side by side, so that the
loop becomes an arrow from one copy to the next. Then it reads "The", "cat" and
"sat", one word per step.

[A recurrent network unrolled over a sentence. Press "Next" to read one word at a time.](../../images/the-transformer/recurrent-neural-networks/unrolled-over-a-sentence.html "diagram")

The memory starts as zeros, because before the first word there is nothing to
remember. The table below lists the memory after each word. Read it from left to
right, in the order the words are read.

| Memory | h0 | h1, after "The" | h2, after "cat" | h3, after "sat" |
|---|---|---|---|---|
| Numbers | [0.00, 0.00] | [0.46, 0.29] | [0.01, 0.73] | [0.27, 0.92] |

Two facts follow from the picture. First, h3 depends on all three words, even though
the cell only ever saw one word at a time, because each word's effect is carried
forward inside the memory. So h3 is the network's summary of the whole sentence, and
an output layer can turn it into a guess, such as scores for the next word. Second,
the three copies are not three layers. They are the same cell with the same 10
weights, used three times, in the same way that one convolution filter is used at
every position of a picture in [what a network can
learn](../02_inside-a-network/11_what-a-network-can-learn.md#5-the-convolution-worked-out-number-by-number).
So a sentence of a thousand words needs no more weights than a sentence of three.

The cost of this design is that everything the network knows about the early words
has to travel through the memory, one step at a time. The next section shows what
that costs when the network learns.

## 3. Training: the signal fades on its way back

The last section showed the memory carrying each word forward. This section looks at
training, where an error signal has to travel the same path backwards, and it
explains why that is the recurrent network's biggest weakness.

A network learns through
[backpropagation](../03_how-training-works/03_backpropagation.md). After a guess,
an error signal starts at the output and travels backwards, and each weight changes
according to the share of the signal that reaches it. In an unrolled recurrent
network, the signal travels back through the copies, one word at a time. This is
called **backpropagation through time**. At each step back, the signal is multiplied
by the cell's weights and by the slope of tanh, so in most networks it shrinks a
little at every step.

The diagram below uses the sentence "The cat that I saw yesterday was hungry". The
network has read all eight words and made its guess at "hungry". Press **Next** to
send the error signal back one word at a time. The height of each bar is the share
of the signal that reaches that word. In this example every step keeps 70 percent,
a value chosen to show the idea rather than measured from a trained network.

[The training signal fading back through time. Press "Next" to send the signal back one word at a time.](../../images/the-transformer/recurrent-neural-networks/training-signal-through-time.html "diagram")

The table below lists the share that reaches each word. Read it from right to left,
in the order the signal travels.

| Word | The | cat | that | I | saw | yesterday | was | hungry |
|---|---|---|---|---|---|---|---|---|
| Signal reaching it | 8% | 12% | 17% | 24% | 34% | 49% | 70% | 100% |

The word that matters most here is "cat", because it says who was hungry, and it
receives only 12 percent of the signal. So the network gets only a weak push towards
linking "hungry" with "cat". Over a hundred words, the first words would get
almost nothing at all. This is the **vanishing gradient**, the same problem that
[backpropagation](../03_how-training-works/03_backpropagation.md#5-when-the-chain-of-multiplications-goes-wrong)
described for very deep networks. An unrolled recurrent network is a very deep
network, one layer deep for every word.

People built repairs for this. The best known are the **LSTM**, short for long
short-term memory, and the **GRU**, short for gated recurrent unit. Both add
**gates**, small layers that decide at each step how much of the memory to keep and
how much to overwrite, so that an important value can pass through many steps
almost unchanged. The gates helped a great deal, and LSTMs ran most speech and
translation systems in the 2010s. However, they did not remove the walk from word to
word, and the walk causes a second problem, which the next section shows.

## 4. One word at a time leaves the processor idle

The last section was about what reaches the early words during training. This
section is about speed, and it follows from the same chain: each step needs the
memory from the step before.

The diagram below has two grids. Each column is one of eight words, and each row is
one **time slot**, a moment in which the processor does some work. A filled cell
means that word is being worked on in that slot. Press **Next** to move forward one
slot at a time.

[One word at a time against all words at once. Press "Next" to move forward one time slot.](../../images/the-transformer/recurrent-neural-networks/one-word-at-a-time.html "diagram")

The recurrent network fills one cell per slot, along the diagonal, and needs 8 slots
in a row. It cannot start word 2 early, because word 2 needs the memory that word 1
produces. The transformer has no such chain, so it fills all eight cells in slot 1.

This matters because of the hardware. A graphics processing unit, or GPU, does
thousands of multiplications at the same moment. One large step fills it, while a
long chain of small steps leaves most of it with nothing to do. When the amount of
text used for training grew into the billions of words, a design that kept most of
the processor idle became too slow and too expensive. [Why the transformer
won](06_why-the-transformer-won.md#2-what-a-recurrent-network-could-not-do) measures
both of these costs at real sizes.

So the recurrent network has two problems, and both come from passing a memory from
word to word. The next section shows the design that removes the passing
altogether.

## 5. What the transformer does instead

The last two sections found that the walk from word to word fades the signal and
wastes the processor. This section shows the transformer's answer side by side with
the recurrent network, before the next page explains how the transformer works.

The diagram below shows both ways of reading "The cat that I saw yesterday was
hungry". Press **Play**. In the top half, the recurrent network's memory moves under
each word in turn, and its label counts how much of its memory of "cat" is left. In
the bottom half, the transformer handles all the words in one step, and arcs connect
"hungry" directly to every other word, with the strongest arc going to "cat".

[Recurrent network reading against transformer reading. Press "Play" to run both.](../../images/the-transformer/recurrent-neural-networks/rnn-vs-transformer.html "diagram")

The table below lists what the recurrent network's memory of "cat" falls to as it
reads. Read it from left to right, one word at a time.

| Word reached | cat | that | I | saw | yesterday | was | hungry |
|---|---|---|---|---|---|---|---|
| Memory of "cat" left | 100% | 70% | 49% | 34% | 24% | 17% | 12% |

This is the fading from [the section on training](#3-training-the-signal-fades-on-its-way-back),
running forwards instead of backwards, with the same 70 percent per step. By
"hungry", only 12 percent of "cat" is left, although "cat" is exactly the word that
"hungry" describes.

The transformer fixes both problems at once. Any word reaches any other word in one
step, so nothing fades with distance, in the forward pass or in training. All the
words are handled together, so the GPU works on them in parallel. The price is that
every word has to be compared with every other word, and [why the transformer
won](06_why-the-transformer-won.md#3-what-the-transformer-costs) counts what that
costs.

Before the next page shows how the transformer does this, the last section checks
the numbers on this page in NumPy.

## 6. Using it in Python

This page has two kinds of number: the memory of the tiny network after each word,
and the share of the signal that survives each step. Both take a few lines to work
out. Run the program with `pixi run python <file>` from inside `code/`. Every number
in a comment is what the line really prints.

```python
import numpy as np

Wx = np.array([[0.5, -0.3], [0.2, 0.8]])   # weights for the word
Wh = np.array([[0.6, 0.1], [-0.4, 0.7]])   # weights for the memory
b = np.array([0.0, 0.1])                   # bias
words = {'The': [1.0, 0.0], 'cat': [0.0, 1.0], 'sat': [1.0, 1.0]}

h = np.zeros(2)                            # the memory starts empty
for word, x in words.items():
    h = np.tanh(Wx @ np.array(x) + Wh @ h + b)   # one step: the same cell every time
    print(word, h.round(2))
# The [0.46 0.29]
# cat [0.01 0.73]
# sat [0.27 0.92]

print(Wx.size + Wh.size + b.size)          # weights, however long the sentence
# 10

keep = 0.7                                 # share of the signal kept per step
print([round(100 * keep ** k) for k in range(8)])
# [100, 70, 49, 34, 24, 17, 12, 8]
```

The loop is the whole recurrent network: one line, run once per word, with the same
weights every time. The three memories are the ones in the unrolled diagram. The
last line gives the shares in the training table, read from "hungry" back to "The".
In PyTorch, this cell is `torch.nn.RNN(input_size=2, hidden_size=2)`, and the gated
versions are `torch.nn.LSTM` and `torch.nn.GRU`.

A recurrent network reads a sequence by passing a memory from word to word, and both
of its problems come from that passing. The next page, [the transformer, step by
step](02_the-transformer-step-by-step.md), shows the design that lets every word
look at every other word directly.
