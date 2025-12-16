---
code: GOS-68
id: I_kwDOD0sMFc5pNZYt
databaseId: 1765119533
number: 109
url: https://github.com/octomation/go-service/issues/109
title: "dev: k8s: GitOps with Argo CD and Crossplane"
issueType: Feature
labels:
  - "type: feature"
  - "scope: code"
  - "scope: inventory"
  - "impact: high"
  - "effort: hard"
  - "status: pending"
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: "[[GOS-43]]"
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2023-06-20T10:35:12Z
updatedAt: 2026-12-17T14:07:30Z
lastEditedAt: 2026-12-17T14:07:30Z
closedAt: null
---

# dev: k8s: GitOps with Argo CD and Crossplane

## Motivation

A quick start that improves the developer experience: the service and the infrastructure it needs are described in git and delivered from it. Argo CD syncs a cluster with git, and Crossplane manages the infrastructure from the cluster: [How to Apply GitOps on GitHub With Argo CD And Crossplane?](https://youtu.be/81IJYTWZAfM).

This is one of the options for the local environment on Kubernetes, [[GOS-43]].

## PoC

A change of the service's manifests merged into git reaches a local cluster with Argo CD without a manual apply, and the resources the service needs are declared next to it with Crossplane.

## Acceptance criteria

- [ ] The template carries the configuration that lets Argo CD deliver the service from its repository to a cluster.
- [ ] The infrastructure the service needs is declared with Crossplane next to the service.
- [ ] One command brings up a local cluster with Argo CD and Crossplane that delivers the service.
- [ ] The verdict on the option is written down in [[GOS-43]].

## Out of scope

- Other options of [[GOS-43]].
- A production cluster and its access rules.
