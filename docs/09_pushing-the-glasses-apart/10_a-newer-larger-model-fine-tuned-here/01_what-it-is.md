# What it is

This page explains the seventh solution. It is for a reader who has read the
chapter on [solution 6](../09_the-same-model-fine-tuned-here/01_what-it-is.md).
Solution 7 is solution 6 with one change: a newer and larger borrowed model.
It was fitted three times and **did not learn the task**. So its scoring run
was stopped, and it has no score. [The results](03_results.md) give the
numbers and say why this does not show the newer model is worse.

The code is in the project's
[`07-evo1-fine-tuned/`](https://github.com/RobinNagpal/robot-arm-projects/tree/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned)
folder. This repository has no copy of it.

## Contents

1. [The model, Evo-1](#1-the-model-evo-1)
2. [Why add it](#2-why-add-it)
3. [What is fitted](#3-what-is-fitted)
4. [Two differences the model forces](#4-two-differences-the-model-forces)
5. [What it reuses](#5-what-it-reuses)
6. [What it needs](#6-what-it-needs)
7. [The measured costs](#7-the-measured-costs)

## 1. The model, Evo-1

This section says what the new model is, before we ask why it is here.

[Evo-1](https://arxiv.org/abs/2511.04555) is a vision-language-action model.
It reads a picture and a sentence, and it answers with a run of jaw waypoints.
This is the same kind of model as SmolVLA, which solutions 5 and 6 use.
[Solution 5's chapter](../08_a-foundation-model-as-it-downloads/03_how-it-works.md#1-a-model-that-sees-is-told-and-acts)
explains this kind of model.

Evo-1 was published in November 2025. It has about 775 million numbers inside
it. SmolVLA has about 454 million. So Evo-1 is about 70% larger and about two
years newer. Its picture-and-text half is a general model called InternVL3-1B.

Like SmolVLA, Evo-1 draws its answer from random noise, by [flow
matching](../08_a-foundation-model-as-it-downloads/03_how-it-works.md#how-the-model-draws-its-answer-flow-matching).
So every score for this solution will need a spread.

The next section says why a second borrowed model is worth adding.

## 2. Why add it

The model is now known. This section says what question it answers.

Solutions 5 and 6 both racked about 50 glasses. Plain geometry racked 107. One
possible reason is that SmolVLA is too small or too old. Solution 7 tests that
reason.

It changes the model and **holds everything else still**. So the gap between
the scores of solutions 6 and 7 was meant to show what the model is worth,
and nothing else. Solution 6's chapter planned this test with a different large model, in
[a second way](../09_the-same-model-fine-tuned-here/03_how-it-works.md#7-a-second-way--the-same-fine-tune-on-a-larger-model).

The next section says which part of Evo-1 is trained here.

## 3. What is fitted

The test holds everything still except the model. This section says how the
model is trained here.

[Solution 6's chapter](../09_the-same-model-fine-tuned-here/03_how-it-works.md#1-fine-tuning--continuing-somebody-elses-training)
explains fine-tuning. Solution 6 trains a small low-rank correction. Evo-1
does not need that trick. Its authors define two training stages:

1. In the first stage, the picture-and-text half is **frozen**. Frozen means
   its numbers are not changed. Only the action half learns.
2. In the second stage, every number learns.

Solution 7 uses the first stage. So 122.0 million of the 775.2 million numbers
are fitted. This is the model's own cheap path. It was not invented to fit a
laptop.

The training effort is solution 6's effort: 1000 steps, batch 4, learning rate
0.0001. More training for the newer model would measure the training too.
[The results](03_results.md#1-what-is-being-measured) show that equal steps
were still not a fair match.

The next section names two ways the model is not the only difference.

## 4. Two differences the model forces

The fitting copies solution 6. This section lists two things that could not be
copied.

**The picture is larger.** The cell's top view is 384 pixels square. Evo-1
accepts only 448 pixels, because its checkpoint expects a fixed number of
picture pieces. So the view is scaled up. Scaling up adds no detail. It only
costs more work.

**The answer is wider.** Evo-1 always answers 24 numbers for each waypoint,
because it was built for many robots. This cell needs 6. The model's own
last step trims the other 18.

Both are recorded because they are real differences from solution 6. Neither
should help the score.

The next section lists what solution 7 shares with solutions 5 and 6.

## 5. What it reuses

The differences are short. This section lists what is shared, which is the
rest.

- **The demonstrations** are solution 6's own folder. They are read, not
  recorded again. So the two solutions share even the simulator's randomness.
- **The reading of an answer as jaw waypoints** is solution 5's own function.
  It is imported, not copied.
- **The loop over a table** is solution 5's own loop, also imported.
- **The test** was to be the same 50 held-out tables, with 251 glasses. That
  run was stopped.

The shared parts are loaded in
[`partners.py`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned/partners.py).
The next section lists what must exist before the model runs.

## 6. What it needs

The shared parts above are one need. This section lists the rest.

- **Solution 6's demonstrations.** Solution 7 trains on that folder. So it
  must be made first.
- **The Evo-1 weights.** They download once, the first time training runs.
- **About 100 minutes of training for each seed.** A seed is the number that
  starts the random parts of one training run. There are three seeds. The
  fitting is done by
  [`train.py`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned/train.py).

It does not need an NVIDIA graphics card. Evo-1's code names NVIDIA's CUDA
system in three places. None of them stops it running on this Mac. Three
settings were enough, and no code was changed. They are in
[`evo.py`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned/evo.py).

The table lists each setting and the reason for it.

| setting | why |
|---|---|
| flash attention off | an NVIDIA-only part; the model uses ordinary attention instead |
| mixed precision off | the model already turns it off without CUDA |
| 32-bit numbers, not bfloat16 | a result should not rest on Metal's bfloat16 |

The project does not state the licence of the Evo-1 weights. Read their terms
before anything trained from them leaves the project.

The next section gives the measured costs.

## 7. The measured costs

The parts are listed. This section says how much memory and time the model
takes.

The table has one row for each measurement. Most numbers come from the
project's
[README for this solution](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned/README.md).
The training rows come from each fit's
[`training.json`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/03-push-glasses-apart/07-evo1-fine-tuned/fitted-0/training.json).

| | |
|---|---|
| numbers in the model | 775.2 million |
| numbers fitted | 122.0 million |
| memory held while answering | 3.60 GiB |
| one forward pass | 1.7 s |
| one backward pass | 0.1 s |
| memory held while training | 4.26 to 4.36 GiB |
| one fit of 1,000 steps | 98 to 100 minutes |

A forward pass runs a picture through the model. A backward pass works out how
to change the fitted numbers. Solution 6 fits only 3.8 million numbers, so
solution 7 changes about 30 times as many.

The next page, [the results](03_results.md), says what the three fits reached.

← [The same model, fine-tuned here — questions and answers](../09_the-same-model-fine-tuned-here/07_questions-and-answers.md) · [Results](03_results.md) →
