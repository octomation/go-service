# AGENTS.md

`go.octolab.org/template/service` is a template of a service written on Go:
the server and its client, released with GoReleaser together with a
container image, and the documentation site. Open checks that outlive a
working session, decisions that are waiting and the follow-ups that still
need an issue are kept in [.github/self-control.md](.github/self-control.md).

## Releases

A release is a signed annotated tag `vX.Y.Z` on `main` with its note in
`docs/content/changelog/vX.Y.Z.md`, pushed to `origin`.

<!-- hub:presentation v1 -->
### How the hubs present this project

The OctoLab hubs (Go modules, skills, the Homebrew tap, install scripts) build this project's card from what this repository publishes. Nothing is written by hand in the hubs, so keep these in order.

Once:

- **Repository description** — one line, `<emoji> <what it is>.` Every hub shows it.
- **Website** — the https address of the project's site, if it has one.
- **Topics** — declare the axes with topics of the form `<axis>--<value>`: one `kind--<kind>` (a template repository needs none: the Template flag says it), one `theme--<theme>`, at most one `family--<family>`, and `status--<status>` when the project is not active. An archived project is declared by the Archived flag. The prefixes `kind--`, `theme--`, `family--`, `status--` are reserved. Values are open; the ones in use today are:
  - kinds: `cli`, `app`, `action`, `service`, `library`, `research`, `catalog`, `template`, `site`
  - themes: `agents`, `dev-workflow`, `knowledge`, `productivity`, `go-toolkit`, `platform`
  - families: `octolab`, `tact`, `sparkle`, `hugs`, `lifeos`
  - statuses: `experimental`, `legacy`
- **README** — open it with `# Name` and a paragraph about the project before the first subheading. The hubs take the title from that heading and the description from that paragraph. For them to get both: the heading is a `#` line, not `<h1>` and not an underlined title, and not a generic word (`Tool`, `Service`, `Module`, `Library`, `Template`, `Project`); the paragraph stands outside a quote, is not set wholly in bold or italics, and is at most 400 characters. A quote, badges and a bold line in the header are fine, but none of them becomes the description.
- **`docs/public/thumb.png`** — PNG, 2400×1260 or 1200×630, at most 2 MiB. Use the same file as the site's `og:image`.
- **`docs/public/icon.svg`** — a square mark, at most 64 KiB, no scripts and no external references.

For every release:

- If the project publishes a GitHub release, title it `<tag> — Slogan.` with a slogan of at most 48 characters, the same as the heading of the release note. The hubs show the slogan as "what is new". A project released by a tag alone needs nothing here.
- Before creating the tag, run `command: check` of every hub action this repository uses and fix what it refuses; read its warnings.
- The release publishes to every hub this repository uses in one run: `cd.yml` calls `.github/workflows/cd.hub.yml` after the release is built. The `check` steps run in CI on every pull request and push to `main`.

Between releases the hubs do not follow this repository: a change of the description, website or topics reaches them only when the project publishes again. To update the cards without a new release, run the `Hubs` workflow (`.github/workflows/cd.hub.yml`) by hand; an empty tag means the latest stable release.
<!-- /hub:presentation -->

<!-- hub:brew v1 -->
### Homebrew tap

`cd.hub.yml` publishes this project's Formula or Cask to the Homebrew tap that `catalog-repository` names with `octomation/brew-action` (`command: publish`) after the release is built, on stable tags only; on a prerelease tag it does nothing. The card in the tap holds facts only: the site of the tap (Hugs) makes the page and the `brew` commands from them.

- GoReleaser writes the package file: `brews` (or `homebrew_casks`) with `skip_upload: true`. The release job keeps `dist/homebrew` as the artifact `homebrew`; the `brew` job of `cd.hub.yml` downloads it and passes the file as the `formula` (or `cask`) input. Every `url` downloads an asset of the tag's GitHub release, and its `sha256` is that asset's checksum.
- A service: the Formula's `service do` block (from `service:` of the `brews` entry), with its address `http://<name>.localhost:<port>/` in `caveats`, or the `service-url` input. Set `service-open` only when the address alone shows nothing (such as `<binary> service open`).
- The axes must agree with the package: `kind--service` for a Formula with a `service do` block, `kind--app` for a Cask with an `app`. `check` refuses a mismatch.
- The `link` step writes the link of this channel to `.hub-links/brew.json`: the tap, the name, the tag, Formula or Cask and whether it runs a service, read from `.goreleaser.yml` at the tag. The job `links` merges the files of every channel into one list (`jq -s . .hub-links/*.json`), and `publish` keeps the links of the other showcases as its neighbours. Nothing to set by hand.
- To publish again without a release (a new description, topics, neighbours), run the `Hubs` workflow by hand with the tag, or empty for the latest: the run has no artifact, and `publish` takes the package file of that version from the tap. An older tag writes only its entry in the tap's history.
- When `publish` is refused because the tap does not admit this repository, its message carries the command for an owner of the tap's organization (`PUB_BREW`, keyed by the repository id). Once it has run, rerun the failed job. A name another repository holds in the tap is refused by the tap itself: choose another name.
<!-- /hub:brew -->

<!-- hub:changelog v1 -->
### Changelog

Each stable release announces itself in the changelog `octolab/changelog` and in `octopot/kamil.samigullin.info` with `octomation/changelog-action`: the job `changelog` of the release workflow writes one announcement of the tag after the release is published, and the step `Link changelog` of `.github/workflows/cd.hub.yml` gives the other hubs the facts of the announcement (`.hub-links/changelog.json`). The showcase builds its feed and its pages from the announcements.

- Write the note of every release at `docs/content/changelog/vX.Y.Z.md`, or where the input `note` points: its first heading is `# vX.Y.Z — Slogan.`, the slogan at most 48 characters and the same as the title of the GitHub release. Front matter is optional: a `title` equal to the heading and a one-line `description` of at most 400 characters.
- The picture is `docs/public/thumb.png` of the common block: without it, or with one that fails, the announcement goes out without a picture.
- Set inputs only when needed, the same in the job `changelog` and the regions `hub:link:changelog` and `hub:check:changelog`: `notes-url` (the page of the note on the project's site, `{tag}` for the tag), `project` (the name in the changelog when it is not the repository name) and `note`.
- Before every tag, write its note and run `npx --yes github:octomation/changelog-action#f8c77b1c0667bc560e191a22fac74c1694a422ad preview --tag vX.Y.Z --catalog-repository octolab/changelog # v0.3.1`; fix what it refuses and read its warnings. It also says whether the project's name is this repository's in the changelog's `ownership.yml`, free (the first announcement claims it), or held by another repository, a refusal. The job `hub-check` of CI checks the newest note the same way.
- Release from an annotated tag `vX.Y.Z` signed with a key GitHub verifies: the announcement refuses a lightweight or unverified tag, and an immutable release made from one keeps it.
- An announcement is written once: a rerun of the same release leaves it as it is; it writes a commit only to claim the name in the changelog's `ownership.yml` when the name has no line there yet. When the announcement fails after the release is out, rerun the job `changelog` alone.
- When the announcement is refused because the changelog does not admit this repository, its message carries the command for an owner of the changelog's organization (`PUB_CHANGELOG`, one key per repository, whatever projects it announces). Once it has run, rerun the failed job. When it is refused because the name is held by another repository in the changelog's `ownership.yml`, set the input `project` to another name, or ask a maintainer of the changelog to move the line.
<!-- /hub:changelog -->

<!-- hub:install v1 -->
### Install script

The release publishes this project's `install.sh` to the install hub with `octomation/install-action`: the job `install` of `.github/workflows/cd.hub.yml` (`command: publish`), after the step `Link install` wrote the facts of the card for the other hubs (`.hub-links/install.json`). The hub serves the script from its own site.

- Keep `.goreleaser.yml` at `version: 2`, with one archive layout from release to release. The action makes the script from `.goreleaser.yml` at the tag and checks every archive against the assets and the checksums file of the published release: keep the checksums file in the release.
- Set inputs only when needed, the same in `check`, `link` and `publish`: `since` (the oldest release the script installs), `version-command` (one of the binaries and plain arguments that print the version, such as `<binary> version`), `notice` (one line the hub shows by the command).
- `check` runs in CI (`hub-check`), with `catalog-repository`: it says whether the installer name is this repository's in the hub's `ownership.yml`, free (the first publication claims it), or held by another repository, a refusal. `version-command` is run only by a local check on a snapshot: `goreleaser release --snapshot --clean`, then `npx -y github:octomation/install-action#c6dd7d69429b2f4bfb6d6397e24e17f6bab6e5d8 preview --path . --dist dist # v0.4.0` with the same inputs.
- Publishing a released tag again (the `Hubs` workflow by hand, with the tag; empty is the latest stable release) rewrites the record from the repository as it is now; an older tag adds its version to the hub's history and leaves the current script as it is.
- When `publish` is refused because the hub does not admit this repository, its message carries the command for an owner of the hub's organization (`PUB_INSTALL`, one key per repository, whatever installers it publishes). Once it has run, rerun the failed job. When it is refused because the installer name is held by another repository in the hub's `ownership.yml`, set the input `name` to another name, or ask a maintainer of the hub to move the line.
<!-- /hub:install -->
