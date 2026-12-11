---
title: Designing deterministic end-to-end pipelines
description: Why reliable automation starts with explicit readiness checks, isolated test data, and treating flaky tests as architecture signals rather than noise.
date: 2026-12-04
tags: [Playwright, CI/CD, pytest]
sample: true
---

*Sample draft. Replace this with your own post, or delete it.*

## The suite is not the pipeline

A test suite that passes locally and fails in CI is usually not a test problem. It is a pipeline problem: the tests were written against a world that exists on a developer machine and does not exist in a clean container. Different clock, different network, empty database, no cached build.

The work of making it deterministic is mostly the work of naming what the tests assume.

## Name the readiness condition

Every dependency has a state where it exists but is not usable. The process is up, the port is not open. The container is running, the migration has not finished. The API answers, the cache is cold and the first response is slow.

```python
def wait_until_ready(url: str, timeout: float = 60.0) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            if requests.get(url, timeout=2).status_code == 200:
                return
        except requests.RequestException:
            pass
        time.sleep(0.25)
    raise RuntimeError(f"{url} did not become ready in {timeout}s")
```

A fixed sleep is the same idea with the timing guess left in. Poll the condition, bound the wait, and fail with the log.

## Isolate the data, then the assertions

Shared fixtures are where determinism goes first. Two tests that write to the same account will pass alone and fail together, and the failure looks random because the ordering is.

- Each test creates the data it reads.
- Identifiers are generated per run, never assumed.
- Cleanup runs on the way in, not only on the way out: a crashed run leaves state behind.

## Flakiness is a signal

A test that fails one run in twenty is telling you something true about the system: a race, a timeout that is too tight, a dependency that is not isolated. Retrying it hides the information and keeps the cost.

The rule I use: a flaky test is a bug report against the pipeline. Either fix the cause or delete the test. Keeping it in the suite with a retry wrapper is the one option that costs every run and teaches nothing.

## What a green pipeline should mean

Not "the tests passed". It should mean: the system was in a known state, the tests exercised it, and the result is repeatable from a clean checkout. Everything else is a coin flip with a nice report attached.
