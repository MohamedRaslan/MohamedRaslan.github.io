---
title: background_run_and_test
summary: A GitHub Action that starts a background server, waits for readiness health checks, and then executes automated tests.
tags: [GitHub Actions, CI/CD, Automation]
category: ci-cd
categoryLabel: CI/CD
icon: /assets/icons/background-run-and-test.svg
order: 4
---

## The problem

Tests that need a live server fail for reasons that have nothing to do with the code: the process started, but the port is not listening yet. A fixed `sleep 5` hides the problem on a fast machine and exposes it on a slow one.

## What it does

- Starts the server in the background, inside the job.
- Polls a readiness endpoint until it answers, with a bounded timeout.
- Runs the test command only after the check passes, and tears the process down afterwards.
- Fails loudly with the server log when readiness never happens, instead of letting the test suite time out.

## How it is wired

```yaml
- uses: actions/checkout@v4
- name: Tests against a live server
  uses: ./
  with:
    start-command: npm run start:ci
    health-url: http://127.0.0.1:3000/health
    timeout-seconds: 60
    test-command: npx playwright test
```

## What to look at

- The difference between "the process is running" and "the service is ready". The action only trusts the second one.
- The failure output: when readiness never comes, the server log is the useful artefact, and it is printed before the job exits.

## Stack

GitHub Actions, shell, HTTP health checks.
