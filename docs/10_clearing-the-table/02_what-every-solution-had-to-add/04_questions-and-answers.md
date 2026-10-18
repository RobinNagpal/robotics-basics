# Questions and answers

This page answers short questions about the parts every solution had to add in
this book. It is for a reader who has read the chapter, or who wants a quick
answer first. Each answer links to the section that explains it in full.

## Contents

1. [Why walk eight stands when one look covers the whole zone?](#1-why-walk-eight-stands-when-one-look-covers-the-whole-zone)
2. [How does a policy that only draws paths say it has finished?](#2-how-does-a-policy-that-only-draws-paths-say-it-has-finished)
3. [Why did so many glasses break while the arm was only travelling?](#3-why-did-so-many-glasses-break-while-the-arm-was-only-travelling)
4. [Why does a copying model learn to look and not to push?](#4-why-does-a-copying-model-learn-to-look-and-not-to-push)
5. [How can the push a model scores best be its worst mistake?](#5-how-can-the-push-a-model-scores-best-be-its-worst-mistake)
6. [Why is a safety check that refuses the teacher a broken check?](#6-why-is-a-safety-check-that-refuses-the-teacher-a-broken-check)

## 1. Why walk eight stands when one look covers the whole zone?

One look sees the whole floor of the zone, but not every glass on it. Glasses
hide each other, and a hidden glass is simply missing from the list. From
eight sides, no glass stays hidden. [The ring of eight
stands](01_looking-remembering-and-stopping.md#1-the-ring-of-eight-stands)
gives the measurement.

## 2. How does a policy that only draws paths say it has finished?

It cannot say "done", so the bench reads it from what the policy does. Sixteen
answers in a row that could not touch a glass count as "done". The number sits
above the teacher's longest quiet spells. [How a solution says it is
done](01_looking-remembering-and-stopping.md#4-how-a-solution-says-it-is-done)
explains the rule.

## 3. Why did so many glasses break while the arm was only travelling?

A waypoint names the middle of the hand, and the fingers hang about 70 mm
lower. A path that looked high dragged the fingers across the rims of the
glasses. [The hand hangs below the
waypoint](01_looking-remembering-and-stopping.md#5-the-hand-hangs-below-the-waypoint)
and [hands that swept the
rims](02_why-the-learned-ones-failed.md#4-hands-that-swept-the-rims) explain
it.

## 4. Why does a copying model learn to look and not to push?

Four of the teacher's answers in five are moves to look. Only one in 39 is a
push at the task. A model trained to be close to the teacher on average gives
the common answer, which is a look. [Four answers in five are
looks](02_why-the-learned-ones-failed.md#2-four-answers-in-five-are-looks)
gives the counts.

## 5. How can the push a model scores best be its worst mistake?

A search takes the best of thousands of predicted pushes. A guess that is too
hopeful looks like a good push, so the search picks the largest errors. [The
winner's curse](02_why-the-learned-ones-failed.md#3-the-winners-curse) shows
the measurement.

## 6. Why is a safety check that refuses the teacher a broken check?

The teacher is known to be safe, so a rule that refuses its answers is
refusing safe answers. Running the teacher through each new rule is a cheap
test. It once caught a rule that refused every push in the project. [The test
against the teacher](03_what-fixed-them-and-what-did-not.md#4-the-test-against-the-teacher)
tells the story.

← [What fixed them, and what did not](03_what-fixed-them-and-what-did-not.md) · [One fixed nudge: what is different](../03_one-fixed-nudge/01_what-is-different.md) →
