---
code: GOS-81
id: I_kwDOD0sMFc8AAAABqEaPBQ
databaseId: 7118163717
number: 934
url: https://github.com/octomation/go-service/issues/934
title: "code: the flag --host of the client wins over the config"
issueType: Bug
labels:
  - "effort: easy"
  - "impact: medium"
  - "scope: code"
  - "severity: minor"
  - "type: bug"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-19T07:18:37Z
updatedAt: 2026-12-19T07:18:38Z
lastEditedAt: null
closedAt: null
---

# code: the flag --host of the client wins over the config

## Problem

The flag `--host` of `client` and of `server` is bound to the same field of the config that `PersistentPreRunE` then fills from `config.toml` with `viper.Unmarshal`. The config is read after the flags are parsed, so it overwrites the flag: `client --host` still dials the address of `[server.connect]`, and `server --host` still listens there.

## PoC

```bash
$ go run ./cmd/client --host 127.0.0.1:9999 hello world
Error: unavailable: dial tcp 127.0.0.1:8890: connect: connection refused
```

## Expected behavior

A flag given on the command line wins over the config: the client dials `127.0.0.1:9999`, the server listens on the address of `--host`, and without the flag both take the address of the config.

## Acceptance criteria

- [ ] `client --host <address>` dials that address, and `server --host <address>` listens on it, with `config.toml` as in the template.
- [ ] Without `--host`, both take `server.connect.address` of the config.
- [ ] A test covers the order of the flag and the config for both commands.

## Out of scope

- The other flags and the layout of `config.toml`.
