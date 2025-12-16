---
code: GOS-60
id: I_kwDOD0sMFc5U2pX1
databaseId: 1423611381
number: 72
url: https://github.com/octomation/go-service/issues/72
title: "dev: k8s: describe the manifests with cdk8s"
issueType: Feature
labels:
  - "type: feature"
  - "scope: code"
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
createdAt: 2022-10-26T08:10:21Z
updatedAt: 2026-12-17T14:07:16Z
lastEditedAt: 2026-12-17T14:07:16Z
closedAt: null
---

# dev: k8s: describe the manifests with cdk8s

## Motivation

Kubernetes manifests in YAML are programming in YAML: no types, no reuse, no tests. [cdk8s](https://cdk8s.io) describes them in a programming language and synthesizes the YAML.

This is one of the options for the local environment on Kubernetes, [[GOS-43]].

## PoC

The manifests of the service are written in code with cdk8s; one command synthesizes them, and the result applied to a local cluster runs the service.

## Acceptance criteria

- [ ] The manifests of the service are described with cdk8s, and the synthesized YAML is not edited by hand.
- [ ] One command synthesizes the manifests, and CI checks that they are synthesized from the current code.
- [ ] The service runs in a local cluster from the synthesized manifests.
- [ ] The verdict on the option is written down in [[GOS-43]].

## Out of scope

- Other options of [[GOS-43]].
- A production cluster.
