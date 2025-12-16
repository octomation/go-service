---
code: GOS-78
id: I_kwDOD0sMFc8AAAABpf5MKw
databaseId: 7079873579
number: 931
url: https://github.com/octomation/go-service/issues/931
title: "dev: tools: install gh for the GitHub tasks of the Taskfile"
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
createdAt: 2026-12-17T14:18:40Z
updatedAt: 2026-12-17T14:18:40Z
lastEditedAt: null
closedAt: null
---

# dev: tools: install gh for the GitHub tasks of the Taskfile

## Motivation

The tasks of `bin/lib/tools/github.bash` call `gh workflow` to list, disable and enable the workflows of the repository. `run tools install` used to fetch gh, and gum with it, from install.octolab.org/vendor, which answers 404, so that task went away, and today the GitHub tasks work only where gh was installed by hand. gum is not lost: it is in the `tool` directive of `tools/go.mod` as `charm.land/gum/v2`, and `make tools` puts it into `bin/`.

## Scope

How the Taskfile gets gh: from a source that serves it, such as the releases of cli/cli or the install hub, into `bin/` next to the other tools, or the GitHub tasks leave the Taskfile.

## Acceptance criteria

- [ ] On a clean machine one documented command puts gh into `bin/`, or the GitHub tasks are gone from the Taskfile.
- [ ] The GitHub tasks of the Taskfile run after that command and say what is missing when gh is not there.
- [ ] octomation/go-tool and octomation/go-module carry the same.

## Out of scope

- gum, which `make tools` already installs.
- Other tasks of the Taskfile.
