---
code: GOS-50
id: I_kwDOD0sMFc5PIIxG
databaseId: 1327533126
number: 50
url: https://github.com/octomation/go-service/issues/50
title: "boilerplate: keep the infrastructure aligned with go-tool and go-module"
issueType: Task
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
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-08-03T16:51:35Z
updatedAt: 2026-12-17T14:07:09Z
lastEditedAt: 2026-12-17T14:07:09Z
closedAt: null
---

# boilerplate: keep the infrastructure aligned with go-tool and go-module

## Motivation

go-service, go-tool and go-module are three templates of one family, and they share the infrastructure layer: the workflows, the Makefile, the tools, the documentation site. A fix made in one of them is needed in the others, and a difference nobody chose turns into a bug that shows in only one template. The layer was aligned for v1.0.0; it has to stay so.

## Scope

The infrastructure layer of octomation/go-service, octomation/go-tool and octomation/go-module: `.github/workflows`, the `Makefile`, `tools/`, the documentation site in `docs/`. The code that makes a service a service is not part of it.

## Acceptance criteria

- [ ] The infrastructure layer of the three templates is compared, and every difference is either removed or named with its reason.
- [ ] The named differences are written down in one place that the three repositories point to.
- [ ] A change of the layer in one template comes with the same change, or a named difference, in the other two.

## Out of scope

- The code of the service, the API and its generation.
- Merging the templates into one.
