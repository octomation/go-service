---
code: GOS-53
id: I_kwDOD0sMFc5PUvw3
databaseId: 1330838583
number: 53
url: https://github.com/octomation/go-service/issues/53
title: "ci/cd: lint dotenv files"
issueType: Feature
labels: []
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-08-06T20:06:09Z
updatedAt: 2026-12-17T14:07:11Z
lastEditedAt: 2026-12-17T14:07:11Z
closedAt: null
---

# ci/cd: lint dotenv files

## Motivation

The template keeps its environment in dotenv files: `.env.example` is committed, and `.env` made from it is read by the tasks of `bin/lib/main.bash` and by `bin/lib/tools/compose.bash`. A mistake in such a file — a duplicated key, a space around `=`, a missing quote — shows only when a task or the environment behaves oddly. A linter for dotenv files catches it at the change: https://github.com/dotenv-linter/dotenv-linter.

## PoC

A pull request that adds a malformed line to `.env.example` fails CI with a message that names the line; the same check runs locally with one command and also covers a local `.env`.

## Acceptance criteria

- [ ] CI checks `.env.example` on every change of it and fails on a malformed line.
- [ ] The same check runs locally and covers `.env` as well.
- [ ] The check is a step of the existing CI unless a separate workflow is justified.
- [ ] The documentation of the workflows names the check.

## Out of scope

- The content of the variables and secrets.
- Other configuration formats.
