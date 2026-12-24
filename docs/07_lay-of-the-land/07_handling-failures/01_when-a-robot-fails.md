# When a robot fails

Every robot fails sometimes. The gripper closes on nothing, the camera misses an object, or a part ends up in the wrong place. This chapter explains what a robot project does about that, whatever the robot's job is.

The chapter is for a reader who is starting a robot arm project, or who has a robot that works in a demo and now has to work all day. You need no special knowledge. Every new word is explained where it first appears.

One example runs through all eight pages. A robot arm picks mugs up from a table and stands each one in a slot of a tray. It works an eight-hour shift and tries 1,000 mugs. This shift is made up, so that the numbers are easy to follow, and the script `docs/diagrams/handling_failures.py` works out every number from it. Numbers from real robots are marked as real and have a source. The facts here are as of December 2026.

## Contents

1. [What counts as a failure](#what-counts-as-a-failure)
2. [Why you cannot prevent every failure](#why-you-cannot-prevent-every-failure)
3. [The four parts: prevent, notice, respond, learn](#the-four-parts-prevent-notice-respond-learn)
4. [What this chapter does not cover](#what-this-chapter-does-not-cover)
5. [Notes and sources](#notes-and-sources)

## What counts as a failure

We need one clear meaning of the word first, because the rest of the chapter counts failures.

A **failure** is when the robot does not do its job. The mug is not standing in the right slot, so the job failed. It does not matter whether any part of the robot is broken.

Engineers use two more words for what happens before a failure. The table shows all three. Read it from top to bottom, because each row causes the next one.

| Word | What it means | In the mug job |
|---|---|---|
| **Fault** | The cause | Somebody bumped the camera |
| **Error** | Something inside the robot is now wrong | The robot believes the mug is 2 cm to the left of where it is |
| **Failure** | The job goes wrong | The gripper closes on nothing |

The three words help because each one can be stopped in a different place. You can fix the camera so that nobody can bump it. You can check the camera's position each morning. You can also notice that the gripper is empty and try again.

People often mix these words up in daily talk, and that is fine. What matters is to ask two questions about every problem: what went wrong with the job, and what caused it?

Now that a failure has a clear meaning, the next question is whether good engineering can remove failures completely.

## Why you cannot prevent every failure

A failure is a job that went wrong, and a job has many steps. That is why failures add up faster than people expect.

The mug job has about eight steps: look, move above the mug, lower, close, lift, carry, place and let go. Suppose each step works 99 times out of 100. That sounds very good. But all eight steps have to work, so the whole job works only 92.3 % of the time.

![The share of jobs with no failure against the number of steps, for steps that work 99.9, 99 and 95 percent of the time](../../images/handling-failures/when-a-robot-fails/steps-multiply.svg)

The picture shows the same sum for other cases. If each step works 95 % of the time, only 66.3 % of the eight-step jobs work. Even at 99.9 % for each step, about 1 job in 125 still fails.

Real robots show the same thing. Amazon published the results of a robot that puts items into storage shelves in a working warehouse. Over 100,000 tries, 85.86 % succeeded. In about two thirds of the other tries, the item stayed safely in the gripper, so the robot could try it again.

So a good robot is not one that never fails. It is one that fails rarely, notices when it does, and knows what to do next. The next section turns that into four parts.

## The four parts: prevent, notice, respond, learn

Since some failures will always happen, preventing them is only the first of four jobs.

1. **Prevent.** Make the failure less likely. The robot looks before it moves, and the gripper opens wide enough to allow for a small mistake.
2. **Notice.** Find out that something went wrong. The robot checks that a mug is really between its fingers.
3. **Respond.** Decide what to do. The robot tries again, skips this mug, or stops and calls a person.
4. **Learn.** Make it happen less often. The team counts the failures, finds the cause and fixes it.

The picture shows all four during one mug. The line is how far apart the fingers are. The mug is 80 mm wide. On the first try, the fingers close all the way to zero, so there is no mug between them. On the second try, they stop at 80 mm.

![The finger opening over time during one failed grasp and one good one, with the prevent, notice, respond and learn parts marked](../../images/handling-failures/when-a-robot-fails/one-failed-grasp.svg)

People often talk only about prevention and recovery. Noticing sits between the two, and it is the part that is forgotten most easily. A robot cannot recover from a failure that it does not know about. In the example, an arm with no check would carry nothing to the tray, open its fingers, and report that the mug was placed.

These four parts are about the robot's work. One important subject is left out on purpose, and the next section says which.

## What this chapter does not cover

The four parts protect the job, the objects and the robot. They do not protect people.

Keeping people safe is a separate job with its own rules, its own standards and its own certified equipment. An emergency stop button must work even when all of the robot's software has crashed. Nothing in this chapter can promise that. The page on [safety monitoring](../../06_programming-techniques/07_control-and-motion/02_most-used/04_safety-monitoring.md#7-this-is-not-a-certified-safety-function) explains where ordinary software ends and certified safety begins.

With the four parts in place, the next page looks at the failures themselves and sorts them into kinds.

## Notes and sources

- [Stow: Robotic Packing of Items into Fabric Pods](https://arxiv.org/abs/2505.04572) is Amazon's paper. The 100,000 tries are in its Table II.
- [Learned methods](../../03_frameworks/04_one-arm-training/03_learned-methods.md) says which parts of that robot are trained models and which are ordinary code.

← [Single-sensor tactile models](../06_touch-and-force-sensing/03_architecture-overviews/05_single-sensor-tactile-models.md) · [What usually goes wrong](02_what-usually-goes-wrong.md) →
