---
title: A failing test should tell you what broke
description: Assertions that report the smallest useful fact, and why a vague failure message costs more than the bug it caught.
date: 2026-11-19
tags: [Testing, Debugging]
sample: true
---

*Sample draft. Replace this with your own post, or delete it.*

## The cost is in the reading

A test failure has two audiences: the person who wrote it, and the person woken up by it. The second one has none of the context. If the message says `expected true, received false`, they have to reconstruct the test to learn what was being checked.

The fix is not longer messages. It is assertions that carry the fact that failed.

## Assert the thing, not the wrapper

```javascript
// Reports: expected true, received false
expect(await page.locator('.task-count').isVisible()).toBe(true);

// Reports: task count showed "3", expected "4"
await expect(page.locator('.task-count')).toHaveText('4');
```

The second version fails with the actual value in the message, because the assertion knows what it was comparing. Most modern runners do this well; the work is choosing an assertion that has something to say.

## One reason per test

A test that checks the count, the ordering and the timestamp in one function tells you which one broke only after you read the code. Splitting it costs a few milliseconds and saves the reconstruction.

There is a limit: a test that walks a whole user journey is legitimately one test, and it should fail with the step it reached. The point is not to split everything, it is to make the failure message name a single fact.

## Fail with the state

When the assertion is about a derived value, print the inputs:

```python
assert total == expected_total, (
    f"cart total {total} != {expected_total} "
    f"for items={items} discount={discount}"
)
```

This is the cheapest debugging tool there is. It turns a reproduction session into a glance.

## The test you keep

The best failure message is the one that makes the bug obvious without opening the repository. That is a design decision you make when you write the test, not when it fails.
