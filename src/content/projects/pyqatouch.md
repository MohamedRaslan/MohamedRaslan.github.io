---
title: pyqatouch
summary: A Python client and command line for the QA Touch API, with a CLI command over every endpoint.
tags: [Python, CLI, API]
category: test-automation
categoryLabel: Test Automation
icon: /assets/icons/pyqatouch.svg
repo: https://github.com/MohamedRaslan/pyqatouch
order: 3
---

## The problem

QA Touch is where the test cases, runs and defects of a team live. Its public API is the only way to work with them from a pipeline, and the API is broad: projects, test cases, modules, releases, plans, runs, results, defects, requirements and workspaces, each with its own shape.

Writing that client again for every script, and again for every team, is wasted work. `pyqatouch` is that client, published and reusable.

## What it does

- Covers all 48 endpoints in the public QA Touch API reference, from one Python client.
- Ships a command line over the same client, so a shell script and a Python test job use one implementation.
- Turns repeated API work into flows: create a run from a case filter, push a JUnit report into it, read the pass rate back out.
- Adds the safety a pipeline needs: a `dry_run` on every write, pagination that follows `meta.last_page`, statuses resolved to the ids the domain actually uses, and a push that fails loudly when a test cannot be matched to a case instead of dropping the result.
- Exports a run back out as JUnit XML with the case codes intact, so the file round-trips.
- Provides `AsyncQATouch` with the same retries, rate limiting and pagination, for jobs that cannot block their event loop.

## How it is wired

Two environment variables, both from the QA Touch profile, and a check that they work:

```shell
export QATOUCH_DOMAIN=acme          # acme.qatouch.com -> acme
export QATOUCH_API_TOKEN=...

pyqatouch doctor
pyqatouch projects list
```

The same work from Python, with a dry run first:

```python
from pyqatouch import CaseFilter, QATouch

with QATouch() as qatouch:
    plan = qatouch.flows.create_run_from_filter(
        "Payments",
        "Nightly",
        CaseFilter(modules=["M1"], mode="automation", tags=["smoke"], limit=50),
        dry_run=True,
    )
```

And a CI report into a run, which exits non-zero when the run is red:

```shell
pyqatouch flows push-junit reports/junit.xml \
    --project Payments --run-name "CI" --filter mode=automation
```

## What to look at

- The write path: every write has a `dry_run`, and `--dry-run` on the CLI prints the endpoint and the payload before anything is sent.
- The matching between a test and a case in `push-junit`: an explicit map, or a case token in the test name, and a stop rather than a silent skip when nothing matches.
- `docs/limits.md`: the parts of the API that cannot be reached from here, found by running the client against a live instance.

## Stack

Python 3.11+, httpx, rich, the QA Touch REST API. Published on PyPI as `pyqatouch`, MIT licensed. Source: [github.com/MohamedRaslan/pyqatouch](https://github.com/MohamedRaslan/pyqatouch).
