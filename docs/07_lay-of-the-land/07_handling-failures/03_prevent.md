# Prevent: make failures less likely

Preventing a failure usually costs less than fixing it afterwards. This page covers four ways to prevent failures. They are in the order in which you should try them, from the simplest to the most work.

## Contents

1. [Check before you start](#check-before-you-start)
2. [Make the job easier](#make-the-job-easier)
3. [Leave room for error](#leave-room-for-error)
4. [Practise where mistakes are cheap](#practise-where-mistakes-are-cheap)

## Check before you start

Many failures begin before the arm moves. Something was already wrong, and the robot started anyway. So the first kind of prevention is a short check before each step.

Pilots do this with a checklist before every flight. For one mug, the robot's list could be:

- Is there a mug where I think there is one?
- Is the slot in the tray empty?
- Is the path to both of them clear?
- Is the gripper open, and is every sensor sending fresh readings?

If any answer is no, the robot does not start that step. Nothing has gone wrong yet, so the robot can simply look again or choose another mug.

The check must happen just before the step, because the world changes. A picture from ten seconds ago shows where the mug was ten seconds ago.

There is one rule to follow when a reading is missing. Do not let the program fill in a default value, such as zero or the last known number. The robot would then act on a number that nobody measured. It is better to refuse to start, and the page on holding objects explains [why a default is worse than an error](../../03_frameworks/02_gripping/05_holding-on.md#9-never-fall-back-silently).

Checks catch a bad start. The next method makes a bad start less likely in the first place.

## Make the job easier

It is often easier to change the job than to make the robot cleverer. This surprises people who come from software, because the fix is a piece of plastic and not a piece of code.

Here are four changes to the mug job. Each one removes a cause of failure:

- A tray with sloped edges around each slot guides the mug in, even when the arm is slightly off.
- A mat with marked places keeps the mugs from standing too close together.
- A lamp above the table keeps the light the same all day.
- Soft finger pads hold a smooth mug with less force.

Factories have a name for this idea. They call it **mistake-proofing**, or *poka-yoke* in Japanese, and it became known through Toyota's factories. The aim is to build the process so that the mistake cannot happen, or so that it is obvious at once.

The alternative is to train a better model or write more code. That can work too, but it takes longer, and it has to be tested again after every change. A sloped edge keeps working without any of that. Its cost is that it fits only one kind of object, so it suits a job that stays the same.

Even with a good setup, the arm is never perfectly exact. The next method allows for that.

## Leave room for error

Every measurement is a little wrong, and every move ends a little off. So a plan must still work when the numbers are slightly wrong.

Take the gripper. The mug is 80 mm wide, and the fingers open to 100 mm. That leaves 10 mm on each side. Suppose the robot's aim is usually within 5 mm of the true centre, but sometimes it is further off. The curve in the picture shows how often each amount of error happens.

![A bell curve of how far off the aim is, with dashed lines at 10 mm and 15 mm showing the room that two finger openings leave](../../images/handling-failures/prevent/room-for-error.svg)

With the fingers open to 100 mm, the aim is off by more than the room about 4.6 % of the time, and a finger hits the mug. Opening the fingers to 110 mm brings that down to about 0.3 %. The camera and the arm did not get any better. The plan just left more room.

(This sum assumes that the errors follow a normal bell curve with a spread, or standard deviation, of 5 mm.)

There is a limit to this method. Wider fingers can touch the mug next to it. So the right amount of room is a choice, and you make it from measured errors and not from a guess.

Limits on speed and force work in the same way. A slow, soft touch does little harm when the position is wrong. A fast, hard one breaks the mug. These limits must be fixed numbers in the program, so that they hold even when a trained model asks for something else. Two pages explain how to build them: [force limits](../../06_programming-techniques/07_control-and-motion/03_also-used/01_impedance-and-force-control.md#force-limits-and-direct-force-control) and [checking a learned policy's commands](../../06_programming-techniques/07_control-and-motion/02_most-used/04_safety-monitoring.md#checking-a-learned-policys-commands).

You now have checks, an easier job and room for error. The last method finds out whether they are enough.

## Practise where mistakes are cheap

The first three methods come from thinking ahead. Practice shows you the failures that you did not think of.

Practise in an order where each stage costs more when it goes wrong:

1. **Simulation.** A computer model of the arm and the table. A broken mug costs nothing, and you can run thousands of tries.
2. **The real robot with safe objects.** Use plastic mugs first. This shows what the simulation got wrong, and that is often friction and touch.
3. **The real job, with a person watching.** Only the real job has the real light, the real objects and the real people.

Move to the next stage when the failures you still see are ones that you understand. The page on [running and evaluating a model](../../05_neural-networks/15_using-a-model-for-real/01_running-and-evaluating-a-model.md#6-judging-a-model-honestly-trials-not-loss) explains how to run such a test fairly, and [the last page of this chapter](08_before-you-deploy.md#how-many-test-runs-are-enough) says how many tries you need.

Prevention makes failures rare, but the steps still multiply, so some will get through. The next page is about noticing them.

← [What usually goes wrong](02_what-usually-goes-wrong.md) · [Notice](04_notice.md) →
