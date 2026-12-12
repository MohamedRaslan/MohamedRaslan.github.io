---
title: UR10 Pick and Place
summary: Robotics kinematics and trajectory simulation using MATLAB, V-REP, inverse kinematics, and Denavit-Hartenberg parameters.
tags: [Robotics, Kinematics, MATLAB]
category: robotics-systems
categoryLabel: Robotics & Systems
icon: /assets/icons/ur10-pick-and-place.svg
order: 5
---

## The problem

A six-axis arm can reach the same point in more than one configuration. Getting the gripper to a card is the easy part; getting there without hitting the table, and in an order the joints can actually follow, is the work.

## What it does

- Builds the kinematic model of a UR10 from its Denavit-Hartenberg parameters.
- Solves inverse kinematics for a target pose, then chooses between the valid solutions.
- Generates a trajectory from the pick pose to the place pose, with approach and retreat moves around each one.
- Runs the motion in a V-REP simulation, so the trajectory is watched rather than trusted.

## How it is wired

The model is a chain of homogeneous transforms, one per joint:

```matlab
for i = 1:6
    A{i} = [cos(q(i)) -sin(q(i))*cos(alpha(i))  sin(q(i))*sin(alpha(i))  a(i)*cos(q(i));
            sin(q(i))  cos(q(i))*cos(alpha(i)) -cos(q(i))*sin(alpha(i))  a(i)*sin(q(i));
            0          sin(alpha(i))             cos(alpha(i))            d(i);
            0          0                         0                        1];
end
T = A{1}*A{2}*A{3}*A{4}*A{5}*A{6};
```

## What to look at

- The choice of solution: a mathematically valid joint configuration is not always a reachable one.
- The trajectory timing, which is what makes the motion read as a machine rather than a jump.

## Stack

MATLAB, V-REP, inverse kinematics, Denavit-Hartenberg parameters.
