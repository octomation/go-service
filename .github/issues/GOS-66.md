---
code: GOS-66
id: I_kwDOD0sMFc5gbwWZ
databaseId: 1617888665
number: 98
url: https://github.com/octomation/go-service/issues/98
title: "dev: test: coverage of integration tests"
issueType: Feature
labels:
  - "type: improvement"
  - "scope: code"
  - "scope: test"
  - "impact: high"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOS-M2]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2023-03-09T19:40:03Z
updatedAt: 2026-12-17T14:07:27Z
lastEditedAt: 2026-12-17T14:07:27Z
closedAt: null
---

# dev: test: coverage of integration tests

## Motivation

Unit tests show the coverage of the packages, but not of the service as it runs: the commands, the configuration, the servers. Since Go 1.20, a binary built with `go build -cover` writes coverage data to `GOCOVERDIR` while integration tests run it: https://go.dev/blog/integration-test-coverage.

The Makefile has the target `go-integration-test-with-coverage`, but no test carries the `integration` build tag, so the template has no integration test to measure.

## PoC

```bash
$ make go-integration-test-with-coverage
```

runs an integration test against the built binary of the service and reports the coverage of the code the binary ran, `cmd/` and `internal/` included.

## Acceptance criteria

- [ ] The template has an integration test behind the `integration` build tag that starts the built binary and calls it.
- [ ] The binary for the integration tests is built with `go build -cover`, and its coverage data is collected from `GOCOVERDIR`.
- [ ] The coverage of the integration tests is reported, and can be merged with the coverage of the unit tests.
- [ ] CI runs the integration tests with coverage.
- [ ] octomation/go-tool gets the same.

## Out of scope

- Coverage thresholds.
- Tests against external services.

<!-- 2023-08-26T19:33Z https://github.com/octomation/go-service/issues/98#issuecomment-1694487587
the same needed for https://github.com/octomation/go-tool
-->
