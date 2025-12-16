---
code: GOS-55
id: I_kwDOD0sMFc5Pr1W6
databaseId: 1336890810
number: 55
url: https://github.com/octomation/go-service/issues/55
title: "ci/cd: sign commits from goreleaser"
issueType: null
labels:
  - "type: improvement"
  - "scope: inventory"
  - "impact: high"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: null
issueFields: {}
state: CLOSED
stateReason: COMPLETED
duplicateOf: null
createdAt: 2022-08-12T08:08:34Z
updatedAt: 2026-12-17T14:00:33Z
lastEditedAt: null
closedAt: 2026-12-17T14:00:33Z
---

# ci/cd: sign commits from goreleaser

**Motivation:** support confidence.

**Research:**

- https://httgp.com/signing-commits-in-github-actions/
- https://github.community/t/sign-bot-commit-in-actions/17896

**Related issues:**

- kamilsk/homebrew-tap/issues/8
- octolab/homebrew-tap/issues/3

<!-- 2026-12-17T14:00Z https://github.com/octomation/go-service/issues/55#issuecomment-7808351106
Done: the Formula commits to octolab/homebrew-tap are made with the token of the OctoLab Releaser app, and GitHub verifies them, e.g. octolab/homebrew-tap@3d024c6 for v1.0.0. With the Hugs integration the tap is written by octomation/brew-action through the same app.
-->
