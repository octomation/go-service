---
code: GOS-43
id: I_kwDOD0sMFc5KbNwM
databaseId: 1248648204
number: 43
url: https://github.com/octomation/go-service/issues/43
title: "dev: k8s: local development environment on Kubernetes"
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
createdAt: 2022-05-25T19:58:49Z
updatedAt: 2026-12-17T14:07:04Z
lastEditedAt: 2026-12-17T14:07:04Z
closedAt: null
---

# dev: k8s: local development environment on Kubernetes

## Motivation

A service made from the template runs in Kubernetes in production, but its local environment is docker compose. A local environment based on Kubernetes lets a developer run and check the service the way it runs in production, and makes the move between the two simpler.

This is the umbrella for the ways to get there. The options:

- [[GOS-60]] — describe the manifests in code with cdk8s;
- [[GOS-64]] — develop in a cluster with Okteto;
- [[GOS-68]] — GitOps with Argo CD and Crossplane.

## PoC

On a developer's machine, one command brings up a local cluster with the service in it, and the requests of `tests/requests/service.http` pass against it.

## Acceptance criteria

- [ ] The options are weighed, the choice and its reasons are written down here, and the issues of the options not taken are closed with that reason.
- [ ] One command brings up a local cluster with the service; one command takes it down.
- [ ] The requests of `tests/requests/service.http` pass against the service in the cluster.
- [ ] The documentation says how to start the environment and what it needs on the machine.

## Out of scope

- A production cluster and its delivery.
- Replacing docker compose: it stays for those who do not need Kubernetes.
