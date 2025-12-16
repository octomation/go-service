---
code: GOS-25
id: I_kwDOD0sMFc5FuG3X
databaseId: 1169714647
number: 25
url: https://github.com/octomation/go-service/issues/25
title: "boilerplate: codegen: smoke tests of the generated code"
issueType: Task
labels:
  - "type: improvement"
  - "scope: code"
  - "scope: test"
  - "impact: medium"
  - "effort: easy"
assignees:
  - kamilsk
milestone: "[[GOS-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-03-15T13:59:34Z
updatedAt: 2026-12-17T14:06:56Z
lastEditedAt: 2026-12-17T14:06:56Z
closedAt: null
---

# boilerplate: codegen: smoke tests of the generated code

## Motivation

The template generates code from its API specifications and for its mocks, and a project made from it changes those specifications first. Nothing shows that the generated code still works: a broken generator, a wrong option or a stale artifact is found only when the service is used. Smoke tests based on the generated artifacts catch it at the change.

## Scope

Smoke tests for each kind of generated code:

- OpenAPI: [api/openapi](https://github.com/octomation/go-service/tree/main/api/openapi);
- gRPC: [api/rpc](https://github.com/octomation/go-service/tree/main/api/rpc);
- mocks: [internal/generated/mock_test.go](https://github.com/octomation/go-service/blob/main/internal/generated/mock_test.go).

The tools are configured and the process is automated: code generation and the tests run the same way locally and in CI.

## Acceptance criteria

- [ ] The OpenAPI part has smoke tests based on its generated artifacts.
- [ ] The gRPC part has smoke tests based on its generated artifacts.
- [ ] The mocks have smoke tests.
- [ ] CI regenerates the code, fails when the result differs from what is committed, and runs the smoke tests.
- [ ] One command runs them locally.

## Out of scope

- Tests of the business logic.
- Smoke tests generated from the OpenAPI specification by an external tool: [[GOS-34]].
