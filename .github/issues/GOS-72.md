---
code: GOS-72
id: I_kwDOD0sMFc6TUeAD
databaseId: 2471616515
number: 306
url: https://github.com/octomation/go-service/issues/306
title: "deps: broken go.mod"
issueType: null
labels:
  - "type: bug"
  - "severity: minor"
  - "impact: low"
  - "effort: easy"
  - "scope: deps"
assignees:
  - kamilsk
milestone: "[[GOS-M1]]"
parent: null
issueFields: {}
state: CLOSED
stateReason: COMPLETED
duplicateOf: null
createdAt: 2024-08-17T18:05:21Z
updatedAt: 2026-12-17T14:00:48Z
lastEditedAt: null
closedAt: 2026-12-17T14:00:48Z
---

# deps: broken go.mod

**Details**: `Errored with the message "Dependabot can't resolve your Go dependency files"`

```
Dependabot encountered the following error:

panic: internal error: can't find reason for requirement on google.golang.org/genproto@v0.0.0-20231212172506-995d672761c
```

<!-- 2026-12-17T14:00Z https://github.com/octomation/go-service/issues/306#issuecomment-7808358644
Done: go.mod requires the split modules google.golang.org/genproto/googleapis/api and /rpc instead of the old genproto, and the Dependabot runs for `/` and `/tools` pass (2026-12-17).
-->
