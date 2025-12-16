---
code: GOS-6
id: MDU6SXNzdWU4NDg2MDc3MzY=
databaseId: 848607736
number: 6
url: https://github.com/octomation/go-service/issues/6
title: "dist: docker: compare distroless, alpine and scratch for the runtime image"
issueType: Task
labels:
  - "type: improvement"
  - "scope: inventory"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOS-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2021-04-01T16:18:45Z
updatedAt: 2026-12-17T14:07:14Z
lastEditedAt: 2026-12-17T14:07:14Z
closedAt: null
---

# dist: docker: compare distroless, alpine and scratch for the runtime image

## Motivation

The runtime image is what every project made from the template ships, so its base decides what the service can rely on at run time and how it is debugged in production. "Distroless" images contain only the application and its runtime dependencies, without a package manager or a shell, and are an alternative to both alpine and scratch: https://github.com/GoogleContainerTools/distroless. gojq made such a switch: https://github.com/itchyny/gojq/commit/80d1ed72b977163175f7655117bececdfecf4b34.

Nobody has compared the options for this template yet.

## Scope

Compare distroless, alpine and scratch as the base of the runtime image by what a Go service needs:

- CA certificates for outgoing TLS;
- a nonroot user;
- the size of the image;
- debugging of a running container: a shell, tools, an ephemeral debug container.

## Acceptance criteria

- [ ] The comparison of the three bases by the points of the scope is written down in this issue.
- [ ] It ends with a recommendation for the template's runtime image and the reasons for it.
- [ ] If the recommendation changes the base, a follow-up issue is opened for the change.

## Out of scope

- Changing the image itself: that is the follow-up.
- The build stage and multi-platform builds.

<!-- 2022-06-26T13:00Z https://github.com/octomation/go-service/issues/6#issuecomment-1166525676
https://medium.com/inside-sumup/stop-using-alpine-docker-images-fbf122c63010
-->
