---
code: GOS-64
id: I_kwDOD0sMFc5VPpe6
databaseId: 1430165434
number: 76
url: https://github.com/octomation/go-service/issues/76
title: "dev: k8s: develop in a cluster with Okteto"
issueType: Feature
labels:
  - "type: feature"
  - "scope: inventory"
  - "impact: high"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: "[[GOS-43]]"
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-10-31T16:54:41Z
updatedAt: 2026-12-17T14:07:23Z
lastEditedAt: 2026-12-17T14:07:23Z
closedAt: null
---

# dev: k8s: develop in a cluster with Okteto

## Motivation

A developer should switch between the local environment and the production one simply: the code runs in a cluster that looks like production, and a change of it is seen there at once. [Okteto](https://www.okteto.com) brings the development environment into a Kubernetes cluster; an introduction: https://youtu.be/RTo9Pvo_yiY.

This is one of the options for the local environment on Kubernetes, [[GOS-43]].

## PoC

A developer starts the development environment of the service in a cluster with one command, changes the code, and the requests of `tests/requests/service.http` see the change without a manual rebuild and redeploy.

## Acceptance criteria

- [ ] The template carries the configuration of Okteto for the service.
- [ ] One command starts the development environment in a cluster, and a change of the code reaches the running service there.
- [ ] The documentation says what the developer needs: the cluster, the account, the tools.
- [ ] The verdict on the option is written down in [[GOS-43]].

## Out of scope

- Other options of [[GOS-43]].
- Delivery to production.
