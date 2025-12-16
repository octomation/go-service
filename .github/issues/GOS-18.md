---
code: GOS-18
id: I_kwDOD0sMFc4_0ubn
databaseId: 1070786279
number: 18
url: https://github.com/octomation/go-service/issues/18
title: "dist: support docker publishing"
issueType: null
labels:
  - "type: feature"
  - "scope: inventory"
  - "impact: high"
  - "effort: easy"
assignees:
  - kamilsk
milestone: "[[GOS-M1]]"
parent: null
issueFields: {}
state: CLOSED
stateReason: COMPLETED
duplicateOf: null
createdAt: 2021-12-03T17:01:30Z
updatedAt: 2026-12-17T14:00:27Z
lastEditedAt: 2022-05-25T08:35:16Z
closedAt: 2026-12-17T14:00:27Z
---

# dist: support docker publishing

**Motivation:** only binary distribution is available now, but a docker image is needed to integrate with k8s.

**Investigate:**

- https://goreleaser.com/customization/docker/
- https://goreleaser.com/customization/docker_manifest/

<!-- 2022-05-25T08:35Z https://github.com/octomation/go-service/issues/18#issuecomment-1136957613
related to #6
-->

<!-- 2026-12-17T14:00Z https://github.com/octomation/go-service/issues/18#issuecomment-7808348265
Done: GoReleaser (`dockers_v2` in `.goreleaser.yml`) publishes `ghcr.io/octomation/go-service` for linux/amd64 and linux/arm64 under `vX.Y.Z`, `vX`, `vX.Y` and `latest`. v1.0.0 is published: https://github.com/octomation/go-service/pkgs/container/go-service
-->
