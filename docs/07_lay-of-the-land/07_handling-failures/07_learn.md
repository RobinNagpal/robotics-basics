# Learn: make it happen less often

A robot that recovers from the same failure every day is still wasting time every day. This page explains how a team uses its failures: what to save, how to find the cause, what to fix first, and how to check that the fix worked.

## Contents

1. [Save what happened](#save-what-happened)
2. [Find the real cause](#find-the-real-cause)
3. [Decide what to fix first](#decide-what-to-fix-first)
4. [Cause the failure on purpose](#cause-the-failure-on-purpose)
5. [Use failures as training data](#use-failures-as-training-data)
6. [Notes and sources](#notes-and-sources)

## Save what happened

You cannot study a failure that you did not record. By the time a person walks over, the mug has been moved and the moment has gone.

So the robot should record all the time and keep the last part whenever something goes wrong. For each failure, save:

- the camera pictures from a few seconds before to a few seconds after;
- the sensor readings, such as finger opening and force;
- what the program decided at each step, and why;
- what fixed it: a second try, or a person, and what that person did.

All of these need the same clock. Otherwise you cannot tell whether the mug slipped before or after the arm sped up.

Save the failures that the robot fixed by itself, too. They are easy to ignore because the job still worked. In our shift there were 40 of them, against 8 that needed a person, so they are most of what you can learn from.

With a good record, you can look for the cause.

## Find the real cause

The record shows what went wrong. The cause is often one or two steps earlier.

A simple method is to keep asking why. Here is one for a missed mug:

1. The gripper closed on nothing. Why?
2. It went to a place 2 cm away from the mug. Why?
3. The camera reported the wrong position. Why?
4. Somebody bumped the camera last night.

If you stop at the first line, you will tell the robot to try harder. If you reach the last line, you will fix the camera to the wall, and that problem will not come back.

One question helps to narrow it down quickly. Did the robot see wrongly, decide wrongly, or move wrongly? The page on running a model shows [how to tell these three apart](../../05_neural-networks/15_using-a-model-for-real/01_running-and-evaluating-a-model.md#7-reading-a-failure-and-the-safety-layer-that-is-not-learned) from the recorded signals.

After a week you will have many causes and little time. The next section is about choosing between them.

## Decide what to fix first

You cannot fix everything at once, so count first. The picture shows the 50 failures of our shift, sorted by kind.

![A bar chart of failure counts: 21 closed on nothing, 11 slipped, 8 not found, 5 path blocked, 3 leaning and 2 in the wrong slot](../../images/handling-failures/learn/failures-by-cause.svg)

The first two kinds make up 32 of the 50. This is common: a few causes give most of the failures. So fixing the biggest one is usually a good start.

But the count alone can mislead you. Closing on nothing costs a few seconds. A mug in the wrong slot happened only twice, but nobody noticed it either time.

Factories use a method for this called **FMEA**, or failure mode and effects analysis. The team gives each failure three scores from 1 to 10:

- **Severity:** how bad is it when it happens?
- **Occurrence:** how often does it happen?
- **Detection:** how hard is it to notice? A 10 means that almost nothing would notice it.

Multiplying the three gives the **risk priority number**, or RPN. The table shows it for four of our failures, with the highest first. The scores are our own judgement for this example, and your team would choose its own.

| Failure | Severity | Occurrence | Detection | RPN |
|---|---|---|---|---|
| Mug put in the wrong slot | 8 | 3 | 9 | 216 |
| Mug slipped while lifting | 5 | 6 | 3 | 90 |
| Mug left leaning in its slot | 6 | 3 | 4 | 72 |
| Gripper closed on nothing | 2 | 7 | 1 | 14 |

The order has turned round. The rarest failure is now first, because it is serious and nothing notices it. The most common one is the last of these four, because it is harmless and noticed at once.

Do not trust the number too much. Two very different failures can get the same RPN. The car industry's handbook therefore replaced it in 2019 with a table that gives each failure a high, medium or low priority and looks at severity first. For a small project, the talk your team has while choosing the scores is worth more than the exact result.

FMEA is also useful before the robot exists. You can do it on paper with the list from [what usually goes wrong](02_what-usually-goes-wrong.md), and then plan your checks from it.

Once you have chosen a failure and fixed it, you need to know that the fix works.

## Cause the failure on purpose

A rare failure makes a fix hard to test. If something happens twice in 1,000 mugs, you could wait for days to see it again.

So do not wait. Make the failure happen:

- Move the mug just before the fingers close.
- Put a wet mug on the table.
- Unplug the camera in the middle of a job.
- Place a mug in the wrong slot yourself, and see whether the check finds it.

Engineers call this **fault injection**. It tests two things at once: whether the robot notices, and whether it responds as you planned. Do it in simulation first, and on the real robot only with objects that you can afford to lose, and with nobody within reach.

Then keep the test. Run it again after every change to the program, because a fix for one failure can bring back an old one.

Normal jobs must be tested as well. A new check that finds every wet mug but also stops on ten good ones may not be an improvement.

If your robot uses a trained model, your failures have one more use.

## Use failures as training data

A model that has only seen good examples does not know what to do after a mistake. The moments around a failure are what it is missing.

There are three common ways to use them:

- **A person corrects the robot.** When it starts to go wrong, a person takes over and finishes the job. The correction becomes a new example. The page on teaching policies explains [these corrections](../04_action-and-policies/05_how-robot-policies-are-taught.md#human-corrections-dagger-style).
- **The robot practises recovering.** In simulation, it starts from a bad position, such as a mug that is half out of the fingers, and learns to continue from there.
- **A model learns to notice failures.** A 2024 project called AHA changed good simulated runs a little so that they failed. It then trained a vision-language model on them to say what went wrong.

There is a cost. After each new training, the model may behave differently in cases that used to work. So run all your tests again before the new model goes on the robot.

You now have all four parts and the numbers to follow them. The last page puts them together for the day the robot starts its real job.

## Notes and sources

- [Failure mode and effects analysis](https://www.ibm.com/think/topics/fmea) (IBM) explains the three scores, the RPN and the newer action priority.
- [AHA](https://arxiv.org/abs/2410.00371) (2024) trained a model to detect failures and explain them.

← [Measure](06_measure.md) · [Before you deploy](08_before-you-deploy.md) →
