---
title: pytest-qatouch
summary: A pytest plugin that transfers automated test execution results into the QA Touch test management system.
tags: [Python, pytest, CI/CD]
category: test-automation
categoryLabel: Test Automation
icon: /assets/icons/pytest-qatouch.svg
order: 1
---

## The problem

Automation results usually die inside the CI log. The test management system, where the rest of the team reads results, stays empty unless someone copies them by hand. That gap is where a green pipeline and a red dashboard start telling different stories.

`pytest-qatouch` closes it from inside the test run. It is a pytest plugin, so the reporting happens where the results are produced.

## What it does

- Creates a test run in QA Touch for the current execution.
- Pushes one result per marked test, mapped to the test case key it belongs to.
- Carries the run key through the session, so a rerun can report into the same run instead of creating a new one.

## How it is wired

The plugin registers on the pytest lifecycle. Each marked test declares the case it maps to:

```python
import pytest

@pytest.mark.qatouch("TC-1042")
def test_login_rejects_expired_token():
    ...
```

Then a run is a single flag:

```bash
pytest --qatouch=true \
  --qatouch-subdomain=example \
  --qatouch-api-token="$QATOUCH_TOKEN" \
  --qatouch-project-key=PRJ \
  --qatouch-testrun-name="Nightly"
```

Configuration is also available from `pytest.ini`, so a local run and a CI run use the same defaults.

## What to look at

- The mapping between a pytest node and a test case key: it is the whole contract of the plugin, and it is explicit rather than inferred from the test name.
- Failure paths: a network error while reporting must not turn a passing test suite into a failing one.

## Stack

Python, pytest, QA Touch REST API, GitHub Actions.
