---
code: GOS-73
id: I_kwDOD0sMFc6zMN5a
databaseId: 3006324314
number: 523
url: https://github.com/octomation/go-service/issues/523
title: "dev: api: describe the API with TypeSpec"
issueType: Task
labels:
  - "type: feature"
  - "scope: code"
  - "scope: docs"
  - "scope: inventory"
  - "impact: medium"
  - "effort: easy"
  - "scope: deps"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2025-04-19T09:27:01Z
updatedAt: 2026-12-17T14:07:34Z
lastEditedAt: 2026-12-17T14:07:34Z
closedAt: null
---

# dev: api: describe the API with TypeSpec

## Motivation

The template describes its API twice: in OpenAPI for HTTP and in protobuf for RPC. [TypeSpec](https://typespec.io/) describes an API once and emits both, which could simplify the specifications.

## Scope

Answer the question: would TypeSpec replace OpenAPI, protobuf, or both as the source of the API description in the template? Weigh it on the API of the template: the services in `api/rpc`, the HTTP API in `api/openapi`, the code generated from them, and the tools around them.

## Acceptance criteria

- [ ] The answer — OpenAPI, protobuf, both, or neither — is written down in this issue with its reasons.
- [ ] The answer names what the template would lose and what it would gain: generated code, tools, the gateway.
- [ ] If the answer is to adopt TypeSpec, a follow-up issue is opened for the change.

## Out of scope

- Moving the template to TypeSpec: that is the follow-up.
