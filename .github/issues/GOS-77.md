---
code: GOS-77
id: I_kwDOD0sMFc8AAAABpf5FmQ
databaseId: 7079871897
number: 930
url: https://github.com/octomation/go-service/issues/930
title: "dev: tools: bring egg back or drop it"
issueType: Task
labels:
  - "effort: easy"
  - "impact: low"
  - "scope: inventory"
  - "type: improvement"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-17T14:18:35Z
updatedAt: 2026-12-17T14:18:36Z
lastEditedAt: null
closedAt: null
---

# dev: tools: bring egg back or drop it

## Motivation

The targets `go-deps-check`, `go-deps-update` and `go-tools-check` of the `Makefile` call `egg` when it is on `PATH` and skip it silently when it is not. The site of the tool, https://egg.octolab.org/, does not open, and the README and the documentation no longer point to it: the link "Go tools" goes to `tools/go.mod`, and the install of the example with `egg tools add` and the example workflow that ran it went away. So the template keeps calls to a tool that a reader cannot find, install or learn about, and a check that silently does nothing looks like a check that passed.

## Scope

The place of egg in the template: either it comes back as the way to manage the tools on top of the `tool` directive of `tools/go.mod`, with a site, an install and a link from the README, or its calls leave the `Makefile` and the checks they made (licenses and versions of the dependencies) find another home or are dropped on purpose.

## Acceptance criteria

- [ ] The decision, egg back or egg gone, is written down in this issue with its reason.
- [ ] No target of the `Makefile` skips a check silently: a check either runs or says why it does not.
- [ ] If egg comes back, the README links a site that opens and says how to install it.
- [ ] octomation/go-tool and octomation/go-module carry the same decision.

## Out of scope

- The development of egg itself.
