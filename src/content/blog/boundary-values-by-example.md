---
title: Boundary values, by example
description: A short walk through equivalence partitioning and boundary analysis, with the cases people forget.
date: 2026-10-30
tags: [Testing, Test Design]
sample: true
---

*Sample draft. Replace this with your own post, or delete it.*

## The idea in one line

If a field accepts 1 to 100, the interesting values are not 50. They are 0, 1, 2, 99, 100 and 101.

## Why the edges

Most defects live at the transition between two behaviours: the last valid value, the first invalid one, the empty case, the maximum length. The middle of a range behaves the same way for every value in it, so one test covers it.

## The six cases

For a range with a minimum `min` and a maximum `max`:

1. `min - 1` — just below the range
2. `min` — the lower boundary itself
3. `min + 1` — just inside
4. `max - 1` — just inside, from the top
5. `max` — the upper boundary
6. `max + 1` — just above the range

Add the degenerate cases the range does not mention: empty input, a value of the wrong type, a number with more precision than the field accepts.

## Where it goes wrong

- **Off-by-one in the validation, not the test.** If the field accepts 100 and the code checks `>= 100`, the boundary test finds it immediately.
- **Only the happy boundary.** Testing 1 and 100 passes on a broken implementation that also accepts 0 and 101.
- **The upper bound nobody wrote.** Maximum length is usually enforced in the UI and forgotten in the API.

```python
@pytest.mark.parametrize(
    "value, valid",
    [(0, False), (1, True), (2, True), (99, True), (100, True), (101, False)],
)
def test_quantity_range(value, valid):
    assert is_valid_quantity(value) is valid
```

## Try it

The [QA Lab](/lab) has a boundary value explorer: move the slider past the edges and watch the verdict flip. It is the same table, made movable.
