# Self-control

Open checks that outlive a working session: things to look at later, decisions
that are waiting, and follow-ups that still need an issue. Each item says when
to look, what proves it and what to do if it fails. An item is removed once it
is proven or moved into an issue.

## Watch

- [ ] **After the Dependabot run on Monday 2026-12-21, then weekly until it
  holds**: the log of the `go_modules in /tools` run lists the modules of the
  `tool` directive among the dependencies it checks. That proves GitHub has
  deployed dependabot/dependabot-core#17256, which lets version updates see
  them; a pull request of the `tools` group follows once a tool has a newer
  release that is at least seven days old. Until then `make go-tools-update`
  updates the tools.
- [ ] **On the first release of goreleaser/fileglob that builds with
  github.com/gobwas/glob v1**: return `github.com/goreleaser/goreleaser/v2` to
  the tools module next to golangci-lint and bring the `go-dist-*` targets
  back. golangci-lint v2.16.0 requires glob v1.0.0, and fileglob v1.4.1
  imports packages that glob v1 no longer has, so the two do not build in
  one module. Until then goreleaser-action alone builds the release.
- [ ] **File an issue**: announce a released tag in octolab/changelog and
  in octopot/kamil.samigullin.info. The
  job `changelog` of `cd.yml` runs only in the run that releases the tag,
  and the workflow Hubs does not announce, so a tag released before the
  Hugs integration, such as v1.0.0, is announced only by a commit made by
  hand in each changelog, while the run of Hubs for it gives the other
  cards a link to that announcement.
- [ ] **Install the Formula of v1.1.0 with brew**: `brew install
  octolab/tap/go-service`, then `server version` and `client version`
  print 1.1.0 outside a directory with `config.toml`. The Formula in
  octolab/homebrew-tap names v1.1.0, installs `server` and `client`, and
  its checksums match the release, but it was not installed. A failed
  install goes into an issue with its output.
- [ ] **When octolab/hugs#94 is released**: run connect of the hub skills
  again and drop what the template keeps by hand outside their regions: the
  condition on `github.repository` of the job `hub` and of the step that
  keeps the Formula in `cd.yml`, and of the job `hub-check` in `ci.yml`.
  Proven when the skills write the condition themselves and report the
  regions up to date.
- [ ] **When octomation/changelog-action#10 is released**: run connect of
  the changelog skill again and drop what the release workflow keeps by
  hand: the glob `.github/workflows/cd*.yml` that the paths filters of
  `ci.yml` keep in place of the names of the release workflows, and the
  step "Check the release note" of the job `release` in `cd.yml`, which
  gives GoReleaser the title and the body of the note.
  Proven when connect accepts the names, writes the step or hands it over,
  and reports the workflows up to date.
- [ ] **On the first Nextra release after 4.6.1** (shuding/nextra#4990): move
  the `nextra-theme-docs` override in `docs/package.json` to zod 4.6.6 or
  later, or drop it, and drop the katex and minimatch overrides its own
  ranges cover. Proven when `npm audit` in `docs/` is clean and the site
  builds.
- [ ] **After the first scheduled runs of the maintenance workflows**: the
  stale issues cleanup, the pull request caches cleanup and the repository
  doctor (daily at 06:00 UTC), the caches cleanup (day 1 of each month) with
  the caches warmup that follows it, and the runs cleanup (day 2) finish
  green. Proven by their first runs on schedule; a red one is fixed in its
  workflow. Read the logs of the other workflows before day 2: the runs
  cleanup deletes the runs of every workflow older than 7 days, as it keeps
  no minimum.
- [ ] **File an issue**: find a replacement for CodeClimate, which the
  template no longer uses, to report the quality of the code, also at the
  level of a skill in octomation/maintainer, so that every repository made
  from a template gets it the same way.

Overrides in `docs/package.json`:

| Package | Override | Why |
| --- | --- | --- |
| katex | `^0.18.2` | advisories below 0.18.2; Nextra and mermaid ask for 0.16 |
| minimatch | `^11.0.1` | advisories below 11.0.1; Nextra → ts-morph asks for 10 |
| zod | `4.1.12` under `nextra-theme-docs` | **kept vulnerable on purpose**: newer zod breaks Nextra 4.6.1 (shuding/nextra#5036). It validates the repository's own config at build time only; the alert (GHSA-mrhx-c7xc-m3w5) is dismissed as a tolerable risk |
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
