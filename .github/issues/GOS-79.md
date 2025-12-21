---
code: GOS-79
id: I_kwDOD0sMFc8AAAABpzXcnw
databaseId: 7100292255
number: 932
url: https://github.com/octomation/go-service/issues/932
title: "ci/cd: build: check brew against the Formula of a snapshot build"
issueType: Task
labels:
  - "effort: medium"
  - "impact: medium"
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
createdAt: 2026-12-18T10:54:50Z
updatedAt: 2026-12-18T10:54:50Z
lastEditedAt: null
closedAt: null
---

# ci/cd: build: check brew against the Formula of a snapshot build

## Motivation

The step `Check brew` of CI takes no Formula of its own, so the check reads the Formula of the previous release from `octolab/homebrew-tap`: the Formula of the next release exists only when GoReleaser makes it, on a tag. CI validates `.goreleaser.yml` with `goreleaser check`, which builds nothing. So a change that breaks the Formula itself — the `brews` entry, its service block, its test, the name of an archive — is first seen in the release run, when the tag is already pushed. The read of the tap is also the only request of the step that can fail on a rate limit of the runner (octomation/brew-action#11).

`command: check` of octomation/brew-action already takes the input `formula`, "a snapshot build's file to check the declared kind against". Nothing in CI builds that file.

## PoC

```yaml
# the job of CI that checks the release config builds a snapshot and keeps
# the Formula; the step Check brew of the job hub-check takes it
- name: Build a snapshot
  run: goreleaser release --snapshot --clean --skip=publish
# ...
- name: Check brew
  uses: octomation/brew-action@<sha> # vX.Y.Z
  with:
    command: check
    catalog-repository: octolab/homebrew-tap
    name: go-service
    formula: dist/homebrew/Formula/go-service.rb
```

```bash
# the same from a terminal, in a checkout
$ goreleaser release --snapshot --clean --skip=publish
$ ls dist/homebrew/Formula/go-service.rb
```

## Acceptance criteria

- [ ] CI builds a snapshot with the GoReleaser version that `cd.yml` names, publishes nothing, and fails when the build or the Formula fails.
- [ ] `Check brew` checks the Formula of that build, not the file of the tap; a pull request that breaks the `brews` entry of `.goreleaser.yml` fails CI.
- [ ] The step does not read the Formula from the tap any more, so a rate limit on that read cannot fail it.
- [ ] The input `formula` survives a run of connect of the brew skill: the skill writes it into the region `hub:check:brew`, or leaves it there; if it does neither, that is filed in octomation/brew-action.
- [ ] The time the snapshot adds to a run of CI is measured and written into the issue; the build runs only when the paths of the release change, if it costs more than a minute.
- [ ] The way is the same in octomation/go-tool and octomation/go-service.

## Out of scope

- The fix of the anonymous read itself: octomation/brew-action#11.
- A check of the installer or of the import path against a snapshot: only the Formula is made by the build.
- A snapshot in the release run: `cd.yml` builds the real release.
