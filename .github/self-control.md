# Self-control

Open checks that outlive a working session: things to look at later and
decisions that are waiting. Each item says when to look, what proves it and
what to do if it fails. An item is removed once it is proven.

## Watch

- [ ] **On the next release, or a run of the workflow Hubs by hand**: the
  cards of this project in the hubs show the mark and the social card of
  the new site. The site replaced `docs/public/thumb.png` and
  `docs/public/icon.svg`, and the hubs read them only when the project
  publishes again; an announcement already written in a changelog keeps
  its picture. Proven when the card in every hub this repository publishes
  to shows the new picture and mark.
- [ ] **Open the site in Safari and Firefox**: the new site was checked in
  headless Chromium and in the WebKit of Playwright only. Proven when the
  landing page with its object of blocks, the command palette, the
  documentation and the layout of a phone work in Safari on macOS and iOS
  and in Firefox.
- [ ] **On the first release of goreleaser/fileglob that builds with
  github.com/gobwas/glob v1**: return `github.com/goreleaser/goreleaser/v2` to
  the tools module next to golangci-lint and bring the `go-dist-*` targets
  back. golangci-lint v2.16.0 requires glob v1.0.0, and fileglob v1.4.1
  imports packages that glob v1 no longer has, so the two do not build in
  one module. Until then goreleaser-action alone builds the release.
- [ ] **When octolab/hugs#100 and octomation/changelog-action#11 are
  released**: connect the changelog skill again. The workflows hold the
  announcement by hand as the job `changelog` of `cd.hub.yml`, a publish
  job of the hubs with the links of the other channels, and the skill of
  v0.4.1 refuses to connect such a project, since the name `changelog` is
  taken by that job. Proven when connect accepts the project and leaves the
  workflows and the block hub:changelog of AGENTS.md as they are, or says
  the same; until then no connect of the changelog skill is run here.
- [ ] **When octolab/hugs#97 is released**: a link step that fails leaves
  the job `links` green, and the announcement is then written without that
  neighbour, for good. Connect the hub skills again so that the job `links`
  fails instead. Proven when connect rewrites the regions `hub:link:*` so
  that a link step that fails fails the job `links`, and reports the
  regions up to date.
- [ ] **When octolab/hugs#94 is released**: run connect of the hub skills
  again and drop what the template keeps by hand outside their regions: the
  condition on `github.repository` of the job `hub` and of the step that
  keeps the Formula in `cd.yml`, and of the job `hub-check` in `ci.yml`.
  Proven when the skills write the condition themselves and report the
  regions up to date.
- [ ] **When octomation/changelog-action#10 is released, and the item
  above about octolab/hugs#100 and octomation/changelog-action#11 is
  proven**: run connect of the changelog skill again and drop what the
  release workflow keeps by hand: the glob `.github/workflows/cd*.yml`
  that the paths filters of `ci.yml` keep in place of the names of the
  release workflows, and the step "Check the release note" of the job
  `release` in `cd.yml`, which gives GoReleaser the title and the body of
  the note.
  Proven when connect accepts the names, writes the step or hands it over,
  and reports the workflows up to date; a refusal or a change to the
  workflows that is not expected goes into an issue.
- [ ] **On the first Nextra release after 4.6.1** (shuding/nextra#4990): drop
  the katex and minimatch overrides in `docs/package.json` that its own
  ranges cover. Proven when `npm audit` in `docs/` stays clean and the site
  builds without them.
- [ ] **Waiting for a decision: replace CodeClimate or bring it back.**
  The template no longer uses CodeClimate, so nothing reports the quality
  of the code. Choose the service that does, also at the level of a skill
  in octomation/maintainer, so that every repository made from a template
  gets it the same way. Proven when CI of the template reports the quality
  of the code to that service.
- [ ] **On the next change of a `.proto` file**: add a step to CI that
  runs `buf lint` and `buf breaking` against `main`, and add `*.proto`,
  `buf.yaml`, `buf.gen.yaml` and `buf.lock` to the paths filters of
  `ci.yml`. Today no workflow runs buf, so a change that breaks the
  rules or the wire reaches `main` unseen. Proven when a pull request that
  deletes a field of `api/rpc/v1/service.proto` fails CI.

Overrides in `docs/package.json`:

| Package | Override | Why |
| --- | --- | --- |
| katex | `^0.18.2` | advisories below 0.18.2; Nextra and mermaid ask for 0.16 |
| minimatch | `^11.0.1` | advisories below 11.0.1; Nextra → ts-morph asks for 10 |
| @xmldom/xmldom | `^0.9.12` under `speech-rule-engine@4.1.4` | advisories of the version speech-rule-engine asks for |

## Checks by occasion

Not open work: what to check each time the occasion comes.

### After a manual run of Continuous delivery on an older tag

- [ ] **Run the newest stable tag the same way**: GoReleaser moved
  `latest`, `vX` and `vX.Y` of the image and the mark Latest of the GitHub
  releases to the older tag, and the run on the newest one moves them back.
  Proven when `latest` of the image and the Latest release name the newest
  stable tag.

### After the job brew of the workflow Hubs fails on a release

- [ ] **Run the workflow Hubs by hand for the tag within 30 days of the
  release and before the first cleanup of the runs at least 7 days after
  it**, at 06:00 UTC on day 2 of the month: the Formula is the artifact
  `homebrew` of the release run, which lives 30 days, and the scheduled
  cleanup deletes the runs older than 7 days with their artifacts. Proven
  when the job brew of that run is green.

### After Dependabot updates the runtime of the generated code

- [ ] **Move the pins of the plugins in `buf.gen.yaml`** when go.mod gets
  a new version of `google.golang.org/protobuf`, `connectrpc.com/connect`
  or `github.com/grpc-ecosystem/grpc-gateway/v2`: Dependabot does not read
  `buf.gen.yaml`, where `buf.build/protocolbuffers/go`,
  `buf.build/connectrpc/go` and `buf.build/grpc-ecosystem/gateway` carry
  the versions of those modules. `buf.build/grpc/go` has versions of its
  own: move it only when a new one is out, and check the version of grpc
  it asks for. Then `buf generate`, `make generate` and `go test ./...`.
  Proven when the pins match go.mod and the regenerated code passes
  `make generate git-check` and the tests.

### After Dependabot fails or a security alert opens

A security update of a transitive dependency of `docs/` fails with
`security_update_not_possible` when its parent pins an older range.

- [ ] **Lift it with `overrides`** in `docs/package.json`, then `npm install`
  and `npm audit` in `docs/`, and build the site. Proven when `npm ls <name>`
  shows the patched version and the site builds; add a row to the table of
  overrides above.
- [ ] **When an override cannot be lifted** (the site breaks), dismiss the
  alert as a tolerable risk with the reason and the upstream issue, and say
  so in the table.
