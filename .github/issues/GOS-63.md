---
code: GOS-63
id: I_kwDOD0sMFc5VKW7n
databaseId: 1428778727
number: 75
url: https://github.com/octomation/go-service/issues/75
title: "dev: protobuf: support Buf Studio"
issueType: Feature
labels:
  - "type: feature"
  - "scope: code"
  - "scope: inventory"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-10-30T13:00:27Z
updatedAt: 2026-12-17T14:07:21Z
lastEditedAt: 2026-12-17T14:07:21Z
closedAt: null
---

# dev: protobuf: support Buf Studio

## Motivation

A developer who works on the service wants to call its RPC API without writing a client: for a better developer experience and interaction with the service. [Buf Studio](https://buf.build/studio) calls a gRPC, gRPC-Web or Connect API from the browser by its schema.

## PoC

With the service running locally, a developer opens Buf Studio, picks the schema of `api/rpc`, and calls `GreeterService/Hello` of the local service from the browser.

## Acceptance criteria

- [ ] Every method of the API in `api/rpc` can be called from Buf Studio against the local service.
- [ ] Buf Studio finds the schema of the service without a manual upload of the `.proto` files.
- [ ] The documentation says how to open the service in Buf Studio.

## Out of scope

- Calling a service deployed outside the developer's machine.
- Other API clients.
