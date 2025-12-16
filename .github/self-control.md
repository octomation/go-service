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
- [ ] **A week after the push of the Dependabot configuration**: the pull
  requests Dependabot opened before it are closed or replaced by the groups
  `actions`, `modules`, `docs` and `tools`. What is still open and no longer
  matches the configuration is closed by hand.
- [ ] **File an issue**: bring the delivery of the documentation to Cloudflare
  Pages back as an alternative to GitHub Pages, with
  `cloudflare/wrangler-action` in place of the removed
  `cloudflare/pages-action`, and support Vercel as a third target.
- [ ] **After the first push to main**: the first run of Documentation
  delivery is green, deploys the Nextra 4 site to GitHub Pages, and
  `https://go-service.octolab.org/` serves it over HTTPS from the root,
  without a path prefix.
- [ ] **File an issue**: find a replacement for Codecov, whose upload the
  template no longer runs: a repository made from the template has neither a
  Codecov project nor its token, so the upload did not work there, and the old
  step only left the failure in the log of a job that passed. The replacement
  reports coverage in such a repository without a project or a token of its
  own, also at the level of a skill in octomation/maintainer. The test job
  still keeps the coverage report as an artifact.
- [ ] **On the first release of goreleaser/fileglob that builds with
  github.com/gobwas/glob v1**: return `github.com/goreleaser/goreleaser/v2` to
  the tools module next to golangci-lint and bring the `go-dist-*` targets
  back. golangci-lint v2.16.0 requires glob v1.0.0, and fileglob v1.4.1
  imports packages that glob v1 no longer has, so the two do not build in
  one module. Until then goreleaser-action alone builds the release.
- [ ] **After the push of this series**: the first runs of `ci.deploy.yml`,
  `tools.yml` and of the `release` job of `ci.yml` are green. Neither image
  was built locally, and `goreleaser check` ran on a workstation only: the
  first runs prove them. A red run goes into an issue with its log.
- [ ] **On the stable release v1.0.0, tagged by the owner with a signed
  annotated tag, `git tag -s`, once no pull request of Dependabot is
  open**: check what the release published, not that its jobs are green:
  - the GitHub release is titled by the first heading of
    `docs/content/changelog/v1.0.0.md` and carries the rest of the note as
    its body;
  - proxy.golang.org serves `go.octolab.org/template/service@v1.0.0`, and
    the card of the module on go.octolab.org names that version;
  - the archives of the release match its `checksums.txt`;
  - the image in `ghcr.io` has both architectures, linux/amd64 and
    linux/arm64, under `v1.0.0`, `v1`, `v1.0` and `latest`;
  - the release pushes the Formula `go-service` to octolab/homebrew-tap,
    and `brew install --formula octolab/tap/go-service` installs `server`
    and `client`, whose `server version` and `client version` print 1.0.0
    outside a directory with `config.toml`.

  The tap refuses a package file without its card and its line in
  `ownership.yml`, so its checks stay red until both are in: right after the
  release an owner of the tap runs `describe` of octomation/brew-action for
  `go-service` and commits the card and the line of `ownership.yml` it
  writes. The install script comes later, when the workflow Hubs of the
  Hugs integration is run by hand for v1.0.0. No workflow of this
  repository announces the release in octolab/changelog: once the
  announcement is made, check its record, and that the announcement links
  the GitHub release and the site of the project.
  Without the credentials of the Releaser app the job `release` of `cd.yml`
  fails at minting the token of the tap before anything is published, and
  the job `vanity` is skipped. vanity-action refuses a tag GitHub does not
  verify. A refused publish goes into an issue with its log; the job reruns
  alone.
- [ ] **On the first Nextra release after 4.6.1** (shuding/nextra#4990): move
  the `nextra-theme-docs` override in `docs/package.json` to zod 4.6.6 or
  later, or drop it, and drop the katex and minimatch overrides its own
  ranges cover. Proven when `npm audit` in `docs/` is clean and the site
  builds.

Overrides in `docs/package.json`:

| Package | Override | Why |
| --- | --- | --- |
| katex | `^0.18.2` | advisories below 0.18.2; Nextra and mermaid ask for 0.16 |
| minimatch | `^11.0.1` | advisories below 11.0.1; Nextra → ts-morph asks for 10 |
| zod | `4.1.12` under `nextra-theme-docs` | **kept vulnerable on purpose**: newer zod breaks Nextra 4.6.1 (shuding/nextra#5036). It validates the repository's own config at build time only; the alert (GHSA-mrhx-c7xc-m3w5) is dismissed as a tolerable risk |
| @xmldom/xmldom | `^0.9.12` under `speech-rule-engine@4.1.4` | advisories of the version speech-rule-engine asks for |

## Integrations to bring back

The update removed integrations that no longer worked. Each item says what
went and what brings it back, or drops what is left of it.

- [ ] **File an issue: egg**. https://egg.octolab.org/, the site of the egg
  tool, does not open, and the README and the docs no longer point to egg:
  their link "Go tools" goes to `tools/go.mod`, and the install of the
  example with `egg tools add` and the example workflow
  `.github/integrations/egg/tools.yml` went away. `go-deps-check`,
  `go-deps-update` and `go-tools-check` of the Makefile still call `egg`
  when it is on `PATH` and skip it silently when it is not. Decide: bring
  egg back on top of the `tool` directive of `tools/go.mod` and link its
  site again, or drop the calls from the Makefile.
- [ ] **File an issue**: install gh for the tasks of
  `bin/lib/tools/github.bash` again. `run tools install` fetched gh and gum
  from install.octolab.org/vendor, which answers 404, so the task and
  `@install` are gone and the tasks that call `gh workflow` need gh
  installed by hand. gum is not lost: it is in the `tool` directive of
  `tools/go.mod` as `charm.land/gum/v2`, and `make tools` puts it into
  `bin/`. Bring gh back from a source that serves it, such as the releases
  of cli/cli, or drop the tasks that need it. Proven when `run tools
  install` on a clean machine puts gh into `bin/` and the tasks run.
- [ ] **On the release that connects the install hub**: the script of
  `https://install.octolab.org/service`, a godownloader script of 2023, went
  away from the README and the docs, together with `bin/install`, the target
  `go-dist-installer` and godownloader itself. Publish the script with
  `octomation/install-action` from the release, and give the README and the
  docs their `curl … | sh` line back once the hub serves it. Proven when the
  script installs `server` and `client` and `server version` prints the
  version of that release.

## Checks by occasion

Not open work: what to check each time the occasion comes.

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
