# Before you deploy: putting it together

To **deploy** a robot means to let it do its real job, without its makers standing beside it. This page puts the whole chapter into one plan for the mug job, says how much testing is enough, and gives you a checklist for your own project.

## Contents

1. [The whole job on one page](#the-whole-job-on-one-page)
2. [How many test runs are enough](#how-many-test-runs-are-enough)
3. [The checklist](#the-checklist)
4. [What is standard today, and what is still new](#what-is-standard-today-and-what-is-still-new)
5. [Notes and sources](#notes-and-sources)

## The whole job on one page

Before you write any code, make a table like this one for your job. Each row is one step. Read across to see how the robot prevents a failure in that step, how it would notice one, and what it does then.

| Step | Prevent | Notice | Respond |
|---|---|---|---|
| Find a mug | Steady light | No mug found, or the picture is old | Take a new picture, then try another view |
| Move above it | Check the path first | The arm is not where it should be, or the step takes too long | Hold still, plan a new path |
| Close the gripper | Open wide enough, close gently | The fingers met | Go up, look again, at most 3 tries |
| Lift and carry | Move smoothly, limit the speed | The finger opening gets smaller | Put the mug down and grip again |
| Place in the slot | Check that the slot is empty | The push is too strong, or too early | Go up, look at the slot again |
| Let go | Wait until the mug stands on the tray | The camera sees no upright mug in that slot | Pick it up again, or call a person |
| Any step | Watch every sensor's signal | A signal stops | Hold still, call a person |

The fourth part, learning, is the same for every row: save what happened and count it.

An empty cell in your own table is useful, because it shows you a gap. If the "notice" cell is empty, a failure in that step is silent.

A plan on paper still has to be tested. The next section says for how long.

## How many test runs are enough

A robot that works ten times in a row looks ready. Ten good runs prove less than most people think.

There is a simple rule for this, called the **rule of three**. If you see no failure in *n* tries, the true failure rate could still be as high as about 3 ÷ *n*. You can be 95 % sure that it is not higher than that.

![A falling curve of the failure rate that is still possible against the number of trials in a row with no failure](../../images/handling-failures/before-you-deploy/trials-needed.svg)

The picture shows the exact values. After 30 perfect runs, the robot could still fail almost 1 time in 10. It takes about 300 perfect runs to be confident that it fails less than 1 time in 100.

The rule works only if the test is like the real job. 300 runs with the same mug in the same place count as one test done many times. Change the mugs, their places, the light and the time of day.

If you do see failures during the test, use the counts to work out a range. The page on running a model explains [how sure you can be of a success rate](../../05_neural-networks/15_using-a-model-for-real/01_running-and-evaluating-a-model.md#6-judging-a-model-honestly-trials-not-loss).

Choose the number you need before you start testing. If you choose it afterwards, it is tempting to accept whatever you got.

Testing covers the robot. The checklist in the next section also covers everything around it.

## The checklist

Go through this list before the robot works alone. Each question comes from one page of the chapter.

**Know your failures**

- Have you listed what can go wrong, including the parts, the light and the people around the robot?
- For each failure, do you know whether it is silent, and whether it can be undone?

**Prevent**

- Does the robot check that it can start, just before each step?
- Are the limits on speed and force fixed numbers that no model can change?

**Notice**

- Is there a check on the result of every step?
- Does the robot stop when a sensor or a program goes quiet?
- Do you know the detection rate and the false alarm rate of your checks?

**Respond**

- Is there a safe position for every step?
- Is there a limit on the number of tries?
- Is there a last rule that stops the robot when nothing else fits?
- Does somebody get a clear message, and does a second person get it if the first does not answer?

**Measure and learn**

- Is every failure recorded, including the ones the robot fixed itself?
- Does somebody look at the counts every week?
- Have you caused each important failure on purpose at least once?

**People**

- Has the safety of people been checked separately, with a written risk assessment and certified equipment?

If an answer is no, that does not always mean that you must wait. It means that somebody should decide to accept that gap, and write down why.

The list mixes methods that are old and proven with some that are new. The last section says which are which.

## What is standard today, and what is still new

This book marks how far each method is used. "Standard practice" is expected in most real projects, "Common" is widely used but not everywhere, and "Emerging" is mostly research or early trials. The labels in this table are our own judgement as of December 2026.

| Method | Part | How far it is used |
|---|---|---|
| Checks before a step, limits on speed and force | Prevent | Standard practice |
| Holders and guides that make the job easier | Prevent | Standard practice |
| Checking the result, timers, watchdogs | Notice | Standard practice |
| A model that learned what normal looks like | Notice | Common for inspecting parts, emerging for watching a robot's own moves |
| A vision-language model that checks each step | Notice | Emerging |
| A limited number of tries, then calling a person | Respond | Standard practice |
| Recovery moves learned by a model | Respond | Emerging |
| FMEA | Learn | Standard practice in factories |
| Using a person's corrections as training data | Learn | Common for robots that run on trained models |

So a new project can start with proven methods in all four parts. The newer ones are worth adding when a simple rule cannot see or fix a failure that costs you a lot.

## Notes and sources

- [Rule of three](https://en.wikipedia.org/wiki/Rule_of_three_(statistics)) explains where the 3 comes from.
- [Checking an implementation](../../03_frameworks/02_gripping/08_checking-an-implementation.md) is a similar checklist for the gripping part of a project only.

← [Learn](07_learn.md)
