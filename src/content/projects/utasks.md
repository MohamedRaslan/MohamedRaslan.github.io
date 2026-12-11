---
title: UTasks
summary: A deliberately buggy Todoist-inspired application built for practising exploratory testing and test automation.
tags: [Web, API, Test Practice]
category: test-automation
categoryLabel: Test Automation
icon: /assets/icons/utasks.svg
order: 2
---

## The problem

Practice targets are either too clean or too vague. A to-do app tutorial has nothing to find in it, and a real product is the wrong place to learn. UTasks sits in the middle: a working task manager with defects planted on purpose, in the places testers actually look.

## What it does

- Tasks, projects, due dates and priorities, with the rough edges of a real product.
- Defects that reward a real test design: duplicate identifiers, off-by-one counting, a priority counter that overflows, state that leaks between sessions.
- The same behaviour over a UI and an API, so the two can be compared.

## How it is used

Two ways, and both are the point:

1. **Exploratory testing.** Read the behaviour, form a model, then try to break it. The defects are not random: each one is a class of bug that survives a shallow test suite.
2. **Automation practice.** Write the suite that would have caught them. Every planted defect can be pinned by a deterministic test, and several are easy to miss if the assertion is too loose.

## What to look at

- A defect that only appears after a specific sequence of actions, not on a single request.
- An API response that is technically valid but contradicts what the UI shows.

## Stack

Web application, REST API, test automation practice target.
