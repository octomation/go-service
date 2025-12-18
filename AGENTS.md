# AGENTS.md

`go.octolab.org/template/service` is a template of a service written on Go:
the server and its client, released with GoReleaser together with a
container image, and the documentation site. Open checks that outlive a
working session, decisions that are waiting and the follow-ups that still
need an issue are kept in [.github/self-control.md](.github/self-control.md).

## Releases

A release is a signed annotated tag `vX.Y.Z` on `main` with its note in
`docs/content/changelog/vX.Y.Z.md`, pushed to `origin`.
