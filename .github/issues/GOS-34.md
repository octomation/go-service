---
code: GOS-34
id: I_kwDOD0sMFc5IcaJm
databaseId: 1215406694
number: 34
url: https://github.com/octomation/go-service/issues/34
title: "specs: codegen: smokes: integrate apideck/portman"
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
createdAt: 2022-04-26T05:17:53Z
updatedAt: 2026-12-17T14:07:01Z
lastEditedAt: 2026-12-17T14:07:01Z
closedAt: null
---

# specs: codegen: smokes: integrate apideck/portman

## Motivation

The template takes a schema-first approach: the OpenAPI specification is the one source of truth for the HTTP API. Smoke tests written by hand drift from it; tests generated from the specification follow every change of it. [apideck/portman](https://www.npmjs.com/package/@apideck/portman) generates such tests from an OpenAPI specification.

This is the OpenAPI part of the smoke tests of the generated code, [[GOS-25]].

## PoC

With the service started from `deploy/docker-compose.yml`, one command generates smoke tests from `api/openapi` and runs them against it. A change of the specification that the service does not follow makes the run fail.

## Acceptance criteria

- [ ] Smoke tests are generated from the OpenAPI specification in `api/openapi` with apideck/portman, and the generated tests are not committed by hand.
- [ ] One command generates and runs them against a running service.
- [ ] CI runs them, and a change of the specification that the service does not follow fails the run.
- [ ] The configuration of portman lives in the repository, and the documentation says how to extend it.

## Out of scope

- Smoke tests of the gRPC part and of the mocks: [[GOS-25]].
- Contract or load testing.
