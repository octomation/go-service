---
code: GOS-45
id: I_kwDOD0sMFc5Kgs9e
databaseId: 1250086750
number: 45
url: https://github.com/octomation/go-service/issues/45
title: "docs: readme: quick usage examples"
issueType: Task
labels:
  - "type: improvement"
  - "scope: docs"
  - "impact: medium"
  - "effort: hard"
assignees:
  - kamilsk
milestone: "[[GOS-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-05-26T21:05:48Z
updatedAt: 2026-12-17T14:07:06Z
lastEditedAt: 2026-12-17T14:07:06Z
closedAt: null
---

# docs: readme: quick usage examples

## Motivation

A person who makes a project from the template has to find out alone how to run it, call it and regenerate its code. Quick usage examples in the README reduce the entry threshold: the first minutes with the template go to the service, not to reading the Makefile.

## Scope

The README explains with short examples how to:

- run the server;
- call it with the requests of `tests/requests/service.http`;
- start the environment of `deploy/docker-compose.yml`;
- generate the code.

The earlier blockers, [[GOS-42]] (docker compose) and [[GOS-41]] (the README), are closed; the code generation part waits for [[GOS-25]].

## Acceptance criteria

- [ ] The README has a section with the examples of the scope, each a command that a reader copies and runs.
- [ ] Every example works in a fresh repository made from the template.
- [ ] The examples point to the files they use: `tests/requests/service.http`, `deploy/docker-compose.yml`.

## Out of scope

- Kubernetes: [[GOS-43]].
- A full guide on the documentation site.

<!-- 2022-05-26T21:08Z https://github.com/octomation/go-service/issues/45#issuecomment-1139057722
blocked by

- #42
- #41
- #25
-->
