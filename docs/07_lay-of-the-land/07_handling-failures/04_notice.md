# Notice: know that something went wrong

A robot can only deal with a failure that it knows about. This page covers the ways a robot can notice a failure, from a simple check to a trained model. It ends with the numbers that tell you how good your checks are.

## Contents

1. [Check the result after every step](#check-the-result-after-every-step)
2. [Watch while the step is running](#watch-while-the-step-is-running)
3. [Treat silence as a problem](#treat-silence-as-a-problem)
4. [Use a model that watches](#use-a-model-that-watches)
5. [Missed failures and false alarms](#missed-failures-and-false-alarms)
6. [Notes and sources](#notes-and-sources)

## Check the result after every step

The simplest way to notice a failure is to look at the result. After each step, the robot asks one question with a yes or no answer.

| After this step | The question | What can answer it |
|---|---|---|
| Close the gripper | Is something between the fingers? | The finger opening |
| Lift | Is the mug still there? | The weight at the wrist, or the finger opening |
| Let go | Is the mug standing in the right slot? | A camera picture of the tray |

This method has one big advantage. The robot does not need to know why the step failed. The mug may have been wet, too heavy or in a different place. In every case the fingers are empty, and one check finds it. So a few checks on results can catch failures that nobody thought of.

Choose a sensor that really shows the thing you ask about. The finger opening shows whether something is between the fingers. It cannot show whether the mug has turned. The page on holding objects has a list of [what each signal can and cannot tell you](../../03_frameworks/02_gripping/05_holding-on.md#51-every-signal-you-can-get-and-what-each-one-settles).

A check after the step finds the failure once it has happened. Sometimes that is too late, so the next method looks earlier.

## Watch while the step is running

Checking the result works when the step can be repeated. When it cannot, the robot has to notice the problem while there is still time to stop.

Think of carrying a full cup. You do not wait until you reach the table to see whether it spilled. You watch it on the way and slow down when it tips.

A robot does this with a few readings that it compares with a limit many times a second:

- The force at the wrist is too high, so the arm is pushing against something.
- The finger opening is getting smaller, so the mug is slipping.
- The arm is not where it was told to be, so something is in its way.
- The step is taking much longer than usual, so something is stuck.

The last one is a simple timer, and it is easy to forget. It catches many problems that no other check covers, because a robot that is stuck nearly always takes too long.

Sensor readings jump about, so one strange reading should not stop the robot. The usual answer is to wait until several readings in a row are past the limit. The page on sensor streams shows [how to do that without reacting too late](../../06_programming-techniques/04_fitting-and-estimation/02_most-used/04_sensor-streams.md#thresholds-that-do-not-flicker-hysteresis-and-debouncing).

All of these checks need readings to arrive. The next section is about what to do when they stop.

## Treat silence as a problem

A check can only raise an alarm while it is running. If the camera cable falls out, the camera check does not say "failure". It says nothing at all.

So the robot must not read silence as good news. Every sensor and every program should send a regular signal that says it is still working. When the signal stops for too long, the robot treats that as a failure and stops safely.

The part that waits for this signal is called a **watchdog**. It is a timer that starts again each time a signal arrives. If the timer runs out, it stops the arm. The page on safety monitoring shows [a watchdog with real timings](../../06_programming-techniques/07_control-and-motion/02_most-used/04_safety-monitoring.md#a-watchdog-for-commands-that-stop-arriving).

The methods so far are all simple rules. Some failures are hard to describe with a rule, and the next section covers those.

## Use a model that watches

It is easy to write a rule for "the fingers are empty". It is hard to write one for "this does not look right". A trained model can help there, and two kinds are used.

The first kind learns what normal looks like. It sees many good runs, and it gives each new moment a score for how strange it is. A high score raises the alarm. The model does not need examples of failures, which is useful because you may have very few. A 2025 research method called FAIL-Detect works like this. Factories already use the same idea to [check parts for defects](../02_vision/04_vision-techniques-and-pipelines-for-robot-arms.md#visual-inspection).

The second kind is a **vision-language model**, which is a model that can look at a picture and answer a question about it in words. The robot sends it a picture and asks, "Is the mug standing in slot 4?" It needs no training for your job. But it is slow, and it can be wrong while sounding sure. So use it between steps and not during a fast move. The page on [reasoning and planning models](../04_action-and-policies/02_reasoning-and-planning-models.md) lists the models that teams use for this.

The two kinds notice different things. In a 2024 study called Sentinel, using both kinds together found 18 % more failures than using either one alone.

Start with simple rules and add a model only for failures that the rules miss. A rule is faster, it costs nothing to run, and anybody can read why it raised an alarm. A model reaches further, but you have to test it, and test it again when the scene changes.

Whether you use rules or models, every check needs a limit. The next section shows how to choose it.

## Missed failures and false alarms

Every check makes two kinds of mistake, and moving the limit trades one for the other.

A **missed failure** is a real failure that raised no alarm. A **false alarm** is an alarm when nothing was wrong. A smoke detector has the same problem. If it is too sensitive, it goes off when you make toast. If it is not sensitive enough, it stays quiet in a fire.

The picture shows a watching model that gives each grasp a strangeness score. Good grasps mostly score low, and failed grasps mostly score high. The two groups overlap a little, so no limit is perfect.

![Two bell curves of strangeness scores for good and failed grasps, with a limit between them and the missed failures and false alarms shaded](../../images/handling-failures/notice/choosing-the-limit.svg)

The table shows three possible limits for our shift, which has 950 good mugs and 50 failed ones. Read each row as one choice.

| Limit | False alarms, out of 950 good mugs | Missed failures, out of 50 failed mugs |
|---|---|---|
| 30 (sensitive) | About 100 | About 1 |
| 35 | About 29 | About 2 |
| 45 (relaxed) | About 1 | About 8 |

The right limit depends on what each mistake costs. If a missed failure breaks something, choose the sensitive limit and accept more false alarms. If each alarm calls a person across the building, too many false alarms will make people ignore them, and then the real ones are missed too.

Teams use three numbers to describe a check:

- The **detection rate** is the share of real failures that were noticed. Research papers call it the *true positive rate* or *recall*.
- The **false alarm rate** is the share of good runs that raised an alarm. Papers call it the *false positive rate*.
- The **time to notice** is how long the robot needed to raise the alarm. An alarm that comes after the mug has fallen has little value.

Always give the first two together. A check that raises an alarm every single time has a detection rate of 100 %, and it is useless.

You can also choose the limit from the false alarm rate that you accept. Record many good runs, and set the limit so that only, say, 5 % of them would cross it. FAIL-Detect sets its limit in this way, with a method called *conformal prediction*.

The robot now knows that something is wrong. The next page is about what it should do.

## Notes and sources

- [FAIL-Detect](https://arxiv.org/abs/2503.08558) (2025) learns from successful runs only.
- [Sentinel](https://arxiv.org/abs/2410.04640) (2024) combines a fast check for erratic movement with a vision-language model that checks progress.

← [Prevent](03_prevent.md) · [Respond](05_respond.md) →
