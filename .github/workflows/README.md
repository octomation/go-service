# GitHub Actions

| Workflow | Name | Runs on | Does |
| --- | --- | --- | --- |
| [ci](#ci) | Continuous integration | PR and push to main (Go files, `go.mod`, `Makefile`, `Taskfile`, lint and release config, the cd workflows, `AGENTS.md`, `README.md`, release notes, `docs/public/`), manual | Lint, release checks, tool pins, tests with coverage, the release config, the checks of the hubs |
| [cd](#cd) | Continuous delivery | `v*` tag, manual | Check and test the tag, publish the GitHub release and the image, call the hubs |
| [hubs](#hubs) | Hubs | called by cd, manual | Link and publish the release to the hubs, announce it in the changelogs |
| [deploy](#deploy) | Deploy image validation | PR and push to main (`Dockerfile`, `deploy/`, `go.mod`, `go.sum`) | Build both images |
| [docs](#docs) | Documentation delivery | PR and push to main (`docs/`, `Taskfile`, `bin/lib/`, the local actions), manual, reusable | Build the site; deploy it to Pages from main |
| [tools](#tools) | Tools validation | PR and push to main (`tools/`, `Makefile`, the workflows, local actions and scripts, `go.mod`, `README.md`, `docs/content/`), monthly, manual | Install the tools module, check generated code, tool pins and tool vulnerabilities |
| [doctor](#doctor) | Repository doctor | daily, manual | Compare Pages with `.github/settings.json`, check the live site, the tool pins, the hub tokens and channel admission |
| [caches](#caches) | Workflow caches cleanup | monthly, manual | Delete all Actions caches |
| [warmup](#warmup) | Workflow caches warmup | after caches cleanup, manual | Refill the Go, docs and tools caches |
| [pulls](#pulls) | Pull request caches cleanup | PR closed, daily, manual | Delete the caches of closed PRs |
| [runs](#runs) | Workflow runs cleanup | monthly on day 2, manual | Delete completed runs, with a dry run |
| [stale](#stale) | Stale issues cleanup | daily, manual | Mark and close stale issues and PRs |

Schedules are in UTC: cleanups and the doctor at 06:00, checks at 07:00, monthly on day 1;
runs cleanup on day 2, so the runs of day 1 stay readable until then.

```mermaid
flowchart LR
  dev([developer]) -- PR / push main --> ci & deploy & docs & tools
  dev -- "git push origin vX.Y.Z" --> cd
  cron([schedule]) --> tools & doctor & caches & runs & stale & pulls
  caches -- completed --> warmup
  dev -- PR closed --> pulls
  cd --> release[(GitHub release)] & image[(ghcr.io image)]
  cd --> hubs --> brew[(octolab/homebrew-tap)] & changelog[(octolab/changelog)] & maker[(octopot/kamil.samigullin.info)] & install[(octolab/install)] & vanity[(octolab/vanity)]
  docs --> pages[(GitHub Pages)]
```

## Common ground

- Every action outside the owner's organization, `actions/*` included, is
  pinned to the full commit SHA of its release tag, with the tag in a
  trailing comment: `uses: owner/action@<sha> # v1.2.3`. A moved tag cannot
  change the code that runs with a token. Actions of `octomation/*` are
  pinned the way their hub skill writes them. Dependabot checks the
  `github-actions` ecosystem weekly and proposes updates a week after a
  release, the SHA and its comment together. Review upstream changes and the
  action contract before accepting an update.
- GitHub-hosted Ubuntu runners (`ubuntu-24.04`) supply the runtime the actions need.
- Go follows the two latest releases: `GO_VERSIONS` in the `Makefile` names
  them, the `go` line of `go.mod` is the older one, tests run on both and on
  `1.x`, and the other jobs use the newer one, except the vanity hub regions,
  which take `stable` so `vanity-action` can inspect any tag regardless of
  `go.mod`. `tools/go.mod`, every other `setup-go`, the matrices and the
  examples of `make go-X.Y` in the docs stay on them; `make tool-pins-check`
  holds them together.
- Workflow permissions default to `contents: read`; publishing and maintenance
  jobs request more explicitly.
- Every workflow except doctor, pulls and the hubs ends with a `notify` job
  that posts to Slack. `SLACK_WEBHOOK` is optional: an empty value skips the
  notification. Commit messages and dispatch reasons reach the message
  through environment variables.

| Secret | Used by | Purpose |
| --- | --- | --- |
| `OCTOLAB_RELEASER_CLIENT_ID` | hubs (through cd), doctor | Client ID of the GitHub App "OctoLab Releaser" that writes to the hubs |
| `OCTOLAB_RELEASER_KEY` | hubs (through cd), doctor | Private key of that App |
| `SLACK_WEBHOOK` | all but doctor, pulls and the hubs | Notifications, optional |

### Set up GitHub

Nothing here is stored in the repository, so a fresh repository, a fork or
a repository made from the template needs it once:

1. Settings → Pages → Source: **GitHub Actions**; the `github-pages`
   environment must allow deployments from main. Custom domain:
   `go-service.octolab.org`, declared as `pages.cname` in
   `.github/settings.json`, with Enforce HTTPS on. A repository made from
   the template declares its own domain there, or drops `cname` for the
   default one.
2. `OCTOLAB_RELEASER_CLIENT_ID` and `OCTOLAB_RELEASER_KEY`: secrets of the
   organization available to this repository, for the GitHub App installed
   on the hubs with Contents: Read and write and Variables: Read. Without
   them the job `install` of the hubs warns and publishes nothing, while
   the jobs `brew`, `changelog` and `vanity` of the hubs fail at minting
   their tokens.
3. The admission of the repository by the owner of the hubs: its id in
   `PUB_BREW`, `PUB_CHANGELOG`, `PUB_INSTALL` and `PUB_VANITY` of the
   `octolab` organization, and in `PUB_CHANGELOG` of the `octopot`
   organization, which owns the changelog of the maker's site: the gate is
   read in the organization of each changelog. The first refused
   publication prints the command.
4. Branch protection of main: require signed commits; `.github/settings.yml`
   cannot set it.

Then dispatch ci, deploy, tools and docs, and run doctor after the first Pages
deployment. Do not dispatch the cleanups to try them out: they delete data.

## ci

[ci.yml](ci.yml) keeps the main branch green.

```mermaid
flowchart LR
  lint[lint: golangci-lint, release checks, tool pins]
  test[test: matrix of Go versions, coverage report as an artifact, installation]
  release[release: goreleaser check]
  hub[hub-check: checks of brew, changelog, install and vanity actions]
  lint & test & release & hub --> notify[notify]
```

- Runs on PRs and pushes to main that touch Go code, `go.mod`, `Makefile`,
  `Taskfile`, the lint or release configuration, the cd workflows,
  `AGENTS.md`, `README.md`, the release notes, `docs/public/` or the
  workflow itself; manually.
- The lint job runs the checks `cd.yml` runs before a release: the source
  compiles, the modules are tidy and free of known vulnerabilities, and
  `go generate` leaves the tree unchanged.
- The coverage report stays an artifact of the run: it is uploaded to no
  service.
- The release config is checked with the GoReleaser version `cd.yml` pins;
  the deprecation of `brews` is the only one accepted.
- `hub-check` runs zero-network `command: check` of every hub action of the
  repository from `github.event_path`: the Homebrew card, the newest release
  note, the `.goreleaser.yml` installer configuration, and the Go module card.
  Its regions belong to the hub skills.
- PRs get no notification.

## cd

[cd.yml](cd.yml) publishes a release from a tag.

```mermaid
flowchart LR
  tag([push v* tag]) --> release[release: the note, checks and tests, GoReleaser, image, Formula artifact]
  release --> hub[hub: call cd.hub.yml]
  release & hub --> notify[notify]
```

- **A release is a note plus a tag.** Write `docs/content/changelog/<tag>.md`
  with the first heading `# vX.Y.Z — Slogan.`, then tag the commit on main
  with a signed annotated tag and push it.
- The job `release` checks the note of a stable tag with
  `octomation/changelog-action` first, so a note the changelog refuses
  stops the release before it is out; the note gives the release its title
  and body. Then it runs the release checks and the tests, and GoReleaser:
  the GitHub release with the archives of `client` and `server`, the image
  in `ghcr.io`, and the Formula `go-service`, kept as the artifact
  `homebrew` on a stable tag. A prerelease tag such as `vX.Y.Z-rc.1` is
  published as a prerelease titled by the tag, its image goes to `ghcr.io`
  under that tag only, so `latest`, `vX` and `vX.Y` stay on the stable
  release, and neither the changelog nor the hubs get it. A dispatch on a
  branch builds a snapshot and publishes nothing.
- Tags release one after the other, so their hub jobs do not race on the
  tap and the image tags. GitHub keeps one waiting run: a third tag pushed
  while a release runs cancels the waiting one, whose tag is then released
  by a manual run on it. A manual run on a tag older than the newest stable
  one moves `latest`, `vX` and `vX.Y` of the image and the mark Latest of
  the GitHub releases to it: run the newest stable tag the same way after
  it, and they come back.
- The job `hub` calls [cd.hub.yml](cd.hub.yml) with a stable tag, in this
  repository only: the hubs publish the release and announce it in the
  changelogs.
- The regions of the hub skills are rewritten on every run of a skill; edit
  outside them only.

## hubs

[cd.hub.yml](cd.hub.yml) links and publishes the release to the hubs.

```mermaid
flowchart LR
  tag[tag: the given or the latest stable tag] --> links[links: brew, changelog, install and vanity facts]
  links --> brew[brew: octolab/homebrew-tap] & changelog[changelog: octolab/changelog, the maker's changelog] & install[install: octolab/install] & vanity[vanity: octolab/vanity]
```

- `brew` publishes the Formula `go-service` with `octomation/brew-action`:
  the file of the release run, or the tap's own file of that version on a
  run by hand.
- `changelog` announces the release with `octomation/changelog-action`, a
  job per row of its matrix: in `octolab/changelog` and in the changelog of
  the maker's site, `octopot/kamil.samigullin.info`. It waits for the tag
  and the links, not for the cards, and keeps them as the neighbours of the
  announcement. An announcement is written once, so it does not run when
  the job `links` fails; a link step that fails leaves its link out. When
  one fails after the release is out, rerun its row: the job
  "hub / Changelog (…)" of the release run, or "Changelog (…)" of a run
  by hand. Its region is kept by hand, as the changelog skill v0.4.1 does
  not connect this layout: a repository made from the template edits its
  rows by hand, or deletes the job together with the regions
  `hub:link:changelog` of this file and `hub:check:changelog` of ci, so
  that no card links an announcement that is never written.
- `install` publishes the install script made from `.goreleaser.yml` at the
  tag with `octomation/install-action`.
- `vanity` writes the entry of `go.octolab.org/template/service` and its card
  into `octolab/vanity` with `octomation/vanity-action`.
- Each gets the facts the other channels of the release give. Prereleases
  are skipped.
- Without the App secrets the jobs `brew`, `changelog` and `vanity` fail at
  minting their tokens: their regions have no check of them, unlike the job
  `install`.
- Run it by hand to bring the cards up to date without a release; an empty
  tag means the latest stable release. Such a run announces a released tag
  too: an announcement already written is left as it is.
- The file belongs to the hub skills: regions between `# hub:` markers are
  rewritten on every run of a skill, all but `hub:publish:changelog`, which
  is kept by hand.

## deploy

[ci.deploy.yml](ci.deploy.yml) builds both images of the service without
pushing them.

```mermaid
flowchart LR
  build[deploy/Dockerfile, then the release Dockerfile from a linux build] --> notify[notify]
```

- Runs on PRs and pushes to main that touch `Dockerfile`, `.dockerignore`,
  `deploy/`, `go.mod`, `go.sum` or the workflow itself.
- The release `Dockerfile` takes the binary GoReleaser builds; here a
  `go build` for linux/amd64 stands in for it.

## docs

[cd.docs.yml](cd.docs.yml) builds the Nextra site and deploys it to GitHub Pages.

```mermaid
flowchart LR
  build[build: npm ci, static export with BASE_PATH and SITE_URL] --> deploy{main, not a PR?}
  deploy -- yes --> pages[(GitHub Pages)]
  deploy -- no --> skip([artifact only])
  build & pages --> notify[notify]
```

- Runs on PRs and pushes to main that touch `docs/`, `Taskfile`, `bin/lib/`,
  the local actions or the workflow itself; manually; as a reusable workflow.
- On main, `BASE_PATH` and `SITE_URL` come from the Pages configuration; PR
  builds read them from the Pages API, or use the default Pages address.
- No `CNAME` file is needed: a custom domain is set in Settings → Pages. The
  domain is baked into the build, so rebuild after changing it; the doctor
  catches a site built for another domain.
- A deployment from main runs to the end; other refs only build, and a newer
  run cancels theirs.

## tools

[tools.yml](tools.yml) keeps the tools module installable and its generated code in sync.

```mermaid
flowchart LR
  install[make tools, one binary per tool directive] --> tidy[go-tools-tidy, generate, git-check] --> pins[tool-pins-check, script tests] --> check[go-tools-check: verify, govulncheck tool] --> notify[notify]
```

- Runs on PRs and pushes to main that touch `tools/**.go`, `tools/go.mod`,
  `tools/go.sum`, the `Makefile`, the workflows, the local actions,
  `.github/scripts/`, `go.mod`, `README.md` or `docs/content/`: every file
  the pins are read from; monthly; manually.
- `make tool-pins-check` catches what `make go-tools-update` leaves behind:
  the golangci-lint version the lint step passes to its action must be the
  one `tools/go.mod` requires, every Go version of `go.mod`, `tools/go.mod`,
  the workflows and the docs must be on a line of `GO_VERSIONS`, the test
  matrix of ci must test each of those lines, and a `matrix.go` condition
  must match an entry of its matrix. It runs here before the scan, in ci and in
  the doctor.
- The vulnerability scan of the tools fails only this workflow, never CI.

## doctor

[doctor.yml](doctor.yml) compares the repository with GitHub; `make doctor`
runs the same checks locally, except the tokens.

```mermaid
flowchart LR
  settings[Pages settings vs settings.json] --> smoke[live site over HTTPS] --> pins[tool pins] --> preflight[Releaser credentials] --> tokens[mint the token of each hub] --> admission[verify PUB_* admission]
```

- Daily and manual: a Pages domain change triggers no workflow, so a site
  built for the old domain is caught here. Each problem is printed with what
  to fix and where.
- [pages.mjs](../scripts/pages.mjs) checks that Pages builds from GitHub
  Actions with the domain and the HTTPS enforcement of
  `.github/settings.json`, and that the site serves its pages, assets and its
  own 404 over HTTPS only, names itself by that address, and the default
  address redirects to the domain.
- Minting a token for `octolab/homebrew-tap`, `octolab/changelog`,
  `octopot/kamil.samigullin.info`, `octolab/install` and `octolab/vanity`
  proves the App is still installed on each with access, and `Verify channel
  admission` verifies that each showcase's `PUB_*` organization variable admits
  this repository's ID under its current `owner/repo` label (failing on both
  missing IDs and stale labels); without the secrets it warns and skips them.

## caches

[cleanup.caches.yml](cleanup.caches.yml) deletes every Actions cache with the built-in GitHub CLI.

```mermaid
flowchart LR
  delete["gh cache delete --all"] --> notify[notify]
  delete -. completed .-> warmup([warmup])
```

## warmup

[warmup.caches.yml](warmup.caches.yml) refills the caches right after a cleanup.

```mermaid
flowchart LR
  deps[Go modules] & docs[docs dependencies] & tools[tools module] --> notify[notify]
```

- The keys match the consumers: the Go matrix of ci and the job deps key
  on `go.mod`, the default of setup-go; the lint and tools jobs on
  `tools/go.sum`; docs on `docs/package-lock.json`.

## pulls

[cleanup.pulls.yml](cleanup.pulls.yml) deletes the caches of a pull request once
it is closed: they are scoped to `refs/pull/<n>/merge` and of no use after it,
but count against the 10GB quota. It runs on `pull_request_target`, which keeps
a writable token when Dependabot closes its own PR, and checks out no code.
A run still in progress when its PR closes saves its caches afterwards, so a
daily run sweeps the caches of every PR that is no longer open.
It has no `notify` job, as it runs on every closed PR.

## runs

[cleanup.runs.yml](cleanup.runs.yml) deletes completed workflow runs, without count retention. A scheduled run keeps the runs of the last 7 days, so the artifact with the Formula of a fresh release outlives it; a manual run keeps none.

```mermaid
flowchart LR
  delete[delete completed runs] --> notify[notify]
```

- To clear the history, run it with `pattern: All` and `dry_run` unchecked;
  a manual run defaults to its own runs. Scheduled runs also target all workflows, Dependabot included.
  Active runs, including this one, remain.
- The upstream action also deletes orphaned runs of workflows that no longer
  exist, whatever their status or the selected workflow.

## stale

[cleanup.stale.yml](cleanup.stale.yml) marks inactive issues and PRs, then closes them.

```mermaid
flowchart LR
  check[mark and close stale issues and PRs] --> notify[notify]
```

- Issues and PRs with an assignee, a milestone or `status: pending` are exempt.
- [.github/integrations/stale/stale.yml](../integrations/stale/stale.yml) keeps
  the settings of the retired Stale app for reference; nothing reads it.

## Local checks

```sh
make tools
make lint test
make go-check go-deps-check go-deps-tidy go-generate git-check
make fast-check
make go-tools-tidy generate git-check
make tool-pins-check go-tools-check
node --test .github/scripts/*.test.mjs
actionlint
make doctor
```
