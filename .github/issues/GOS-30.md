---
code: GOS-30
id: I_kwDOD0sMFc5GekdJ
databaseId: 1182418761
number: 30
url: https://github.com/octomation/go-service/issues/30
title: "boilerplate: health and readiness endpoints"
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
createdAt: 2022-03-27T07:45:35Z
updatedAt: 2026-12-17T14:06:58Z
lastEditedAt: 2026-12-17T14:06:58Z
closedAt: null
---

# boilerplate: health and readiness endpoints

## Motivation

A service made from the template should be ready to run under an orchestrator — Kubernetes, minikube for local development, docker compose — which restarts it when it is broken and sends it traffic only when it is ready. For that the service has to tell whether it is alive and whether it is ready.

Directions to consider, not a decision:

- the standard gRPC health checking protocol, `grpc.health.v1`;
- an HTTP check on the gateway; grpc-gateway has a `/healthz` option for it: https://github.com/grpc-ecosystem/grpc-gateway/pull/2319.

Libraries to research:

- https://github.com/AppsFlyer/go-sundheit
- https://github.com/alexliesenfeld/health
- https://github.com/hellofresh/health-go
- https://github.com/dimiro1/health
- https://github.com/etherlabsio/healthcheck
- https://github.com/sohamkamani/detective
- https://github.com/Talento90/go-health

## PoC

With the service started from `deploy/docker-compose.yml`, a liveness check and a readiness check answer over HTTP on the gateway and over gRPC. Stopping a dependency the service needs makes the readiness check fail while the liveness check still passes.

## Acceptance criteria

- [ ] The service answers a liveness check and a readiness check, and they differ: readiness fails while a dependency the service needs is unavailable.
- [ ] The checks are reachable over gRPC and over HTTP.
- [ ] A project made from the template adds its own dependency to the readiness check in one place.
- [ ] `tests/requests/service.http` has requests for the checks, and the documentation names them.

## Out of scope

- Kubernetes manifests and probes: [[GOS-43]].
- Metrics and tracing.
