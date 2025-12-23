---
code: GOS-80
id: I_kwDOD0sMFc8AAAABqEaM6w
databaseId: 7118163179
number: 933
url: https://github.com/octomation/go-service/issues/933
title: "dev: init renames the module everywhere, the API included"
issueType: Bug
labels:
  - "effort: medium"
  - "impact: medium"
  - "scope: inventory"
  - "severity: major"
  - "type: bug"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-19T07:18:33Z
updatedAt: 2026-12-19T07:18:34Z
lastEditedAt: null
closedAt: null
---

# dev: init renames the module everywhere, the API included

## Problem

`./Taskfile init <module>` renames the module of a repository made from the template only in `go.mod` and in the Go files. `buf.gen.yaml` keeps `go_package_prefix` and `go_package` of `go.octolab.org/template/service`, so the next `buf generate` (`run protogen`) writes the API back under the old import path, and the repository no longer builds until both are edited by hand. On Linux `init` stops even earlier: GNU find refuses `find . -type file`, so the Go files keep the old path while `go.mod` has the new one.

## PoC

```bash
$ ./Taskfile init github.com/acme/my-service
$ grep -c go.octolab.org/template/service buf.gen.yaml
2
$ ./Taskfile protogen && go build ./...   # the generated code imports the old module
```

## Expected behavior

After `init` the repository builds, `run protogen` regenerates the same code under the new module path, and `make generate git-check` passes, on macOS and on Linux.

## Acceptance criteria

- [ ] `init` rewrites the module path in `buf.gen.yaml` together with `go.mod` and the Go files.
- [ ] After `./Taskfile init github.com/acme/my-service`, `run protogen` leaves the generated code as it is, and `go build ./...` and `go test ./...` pass.
- [ ] `init` works with GNU find on Linux as with BSD find on macOS: octomation/go-module#580 carries the same fix of `bin/lib/core/init.bash`.

## Out of scope

- The skills that start a project from the template.
- Renaming the proto package `api.rpc.v1` and the routes.
