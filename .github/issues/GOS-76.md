---
code: GOS-76
id: I_kwDOD0sMFc8AAAABpf4_Mg
databaseId: 7079870258
number: 929
url: https://github.com/octomation/go-service/issues/929
title: "ci/cd: test: report coverage without a Codecov project"
issueType: Task
labels:
  - "effort: medium"
  - "impact: low"
  - "scope: test"
  - "type: improvement"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-17T14:18:31Z
updatedAt: 2026-12-17T14:18:32Z
lastEditedAt: null
closedAt: null
---

# ci/cd: test: report coverage without a Codecov project

## Motivation

A repository made from the template has neither a Codecov project nor its token, so the upload of the coverage report never worked there: the step only left its failure in the log of a job that passed, and the template no longer runs it. The test job keeps the report as the artifact `code-coverage-report`, and nobody reads it there. A project made from the template should see its coverage, and how it changes in a pull request, without setting up a service of its own first.

## Scope

How the coverage of `make test-with-coverage` reaches the people who read a run or a pull request of a repository made from the template: a summary of the run, a comment on the pull request, a badge, or another service that needs no project or token of its own. The same answer serves octomation/go-tool and octomation/go-module, and a skill of octomation/maintainer may apply it to any repository.

## Acceptance criteria

- [ ] A fresh repository made from the template shows its coverage in CI with no project, token or secret set up for it.
- [ ] A pull request shows how its coverage differs from the base branch.
- [ ] The README and the workflows README say where the coverage is seen, and what a project does to move to a service of its own.
- [ ] octomation/go-tool and octomation/go-module carry the same reporting, or an issue of their own for it.

## Out of scope

- Thresholds that fail a pull request on lower coverage.
- The coverage of integration tests: [[GOS-66]].
