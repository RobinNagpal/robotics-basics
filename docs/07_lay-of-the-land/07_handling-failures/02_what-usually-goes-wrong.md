# What usually goes wrong

You cannot plan for a failure that you have not thought of. This page gives you a list to start from, and two questions to ask about every failure on it.

## Contents

1. [Six places where failures start](#six-places-where-failures-start)
2. [Does the robot notice it?](#does-the-robot-notice-it)
3. [Can it be undone?](#can-it-be-undone)
4. [Notes and sources](#notes-and-sources)

## Six places where failures start

The last page said that every failure has a cause. Most causes on a robot arm come from one of six places. The table gives one row to each, with an example from the mug job.

| Where it starts | What goes wrong | In the mug job |
|---|---|---|
| Seeing | The robot misses an object, or gets its position wrong | A shiny mug gives a bad depth reading |
| Gripping | The object is not held, or it moves in the fingers | The mug slips while the arm lifts it |
| Moving | The arm cannot get there, or it touches something | Another mug blocks the path |
| Deciding | The robot chooses the wrong thing to do | It picks a mug that was already placed |
| The robot's own parts | A cable, motor, sensor or program stops working | The camera stops sending pictures |
| The world around it | Something changes that nobody told the robot about | A person moves the tray |

The last row deserves more attention than it usually gets. New teams often worry most about the robot breaking. A robot vendor's article quotes a survey of 400 factory owners in which 80 % of failures had nothing to do with the robot itself. That is one survey quoted by a company that sells robots, so do not rely on the exact number. The advice still holds: look at the parts, the lights, the table and the people around the robot as well as the robot.

A list of causes tells you where to look. To decide how worried to be, you need to know two more things about each failure. The first is whether the robot can tell that it happened.

## Does the robot notice it?

Two failures from the table can look very different to the robot, even when both ruin the job.

Some failures are easy to notice. When the gripper closes on nothing, the fingers meet, and the finger sensor shows it at once.

Other failures are **silent**. Every sensor reading looks normal, and the robot reports success. If the robot puts a mug in slot 5 instead of slot 4, the grip was good, the move was good and the mug is standing up. Nothing inside the robot is unusual. Only the result is wrong.

Silent failures are the more dangerous kind, because nobody goes to fix them. They are found later, by the next machine or by a customer. For each failure on your list, ask which sensor would show it. If the answer is "none", then that failure is silent, and you need to add a check for it.

Noticing a failure is only useful if something can still be done. That is the second question.

## Can it be undone?

Once the robot knows about a failure, the next step depends on whether it can go back.

Some failures can be undone. The gripper closed on nothing, so it opens and tries again. All that is lost is a few seconds. Other failures cannot be undone. A broken mug stays broken, and spilled water stays spilled.

The picture puts the two questions together. Each box holds one example.

![Four boxes: failures the robot notices or not, against failures that can be undone or not, with one mug example in each](../../images/handling-failures/what-usually-goes-wrong/noticed-and-undone.svg)

The place of a failure in this picture tells you where to put your effort:

- If the robot notices it and it can be undone, let the robot try again by itself.
- If the robot notices it but it cannot be undone, put the effort into prevention, and stop when it happens.
- If it is silent but could be undone, add a check, so that it is noticed in time.
- If it is silent and cannot be undone, deal with it first. Prevent it, and also check just before the point where there is no way back.

A failure can also move from one box to another. A mug in the wrong slot is easy to fix while the tray is still in front of the robot. It cannot be fixed once the tray has been shipped. This is why checking early is worth so much.

Now you have a list of failures, sorted by how serious they are. The next page starts with the first of the four parts, which is making them less likely.

## Notes and sources

- [When Automation Fails, is the Robot to Blame?](https://formic.co/resources/articles/when-automation-fails-is-the-robot-to-blame) (Formic, 2022) is the vendor article that quotes the survey.
- [Handling hard cases](../02_vision/04_vision-techniques-and-pipelines-for-robot-arms.md#4--handling-hard-cases) covers the most common seeing problems, such as shiny and transparent objects.

← [When a robot fails](01_when-a-robot-fails.md) · [Prevent](03_prevent.md) →
