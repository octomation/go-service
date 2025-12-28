[![Typical Go service][social.preview]][preview.config]

[![Quality][quality.icon]][quality.page]
[![Documentation][docs.icon]][docs.page]
[![CI/CD][build.icon]][build.page]
[![Promo][site.icon]][site.page]
[![Mirror][mirror.icon]][mirror.page]
[![Template][template.icon]][template.page]

# 📐 Typical Go service

Template for a typical service written in Go.

## 🛫 Quick start

<details>
  <summary>Work with Makefile</summary>

```bash
$ make setup
$ make help

$ make find-todos
$ make test lint
$ TIMEOUT=5s make test-with-coverage
```

</details>
<details>
  <summary>Work with Taskfile</summary>

```bash
$ alias run=./Taskfile
$ run refresh
$ run help

$ run docs # === `run docs install -- build -- start`
$ run docs npm ci
$ run docs npm i nextra@latest

$ run tools go install tool
$ run tools golangci-lint --version -- mockgen --version
$ run which goimports golangci-lint govulncheck mockgen
```

</details>
<details>
  <summary>Work with Tools</summary>

```bash
$ make tools
$ source bin/activate

$ which goimports
$ goimports -local $(go list -m) -w ./...
```

</details>
<details>
  <summary>Work with Docker</summary>

```bash
$ make go-1.26 # or go-1.27
/src# make go-env 2>/dev/null | grep GOVERSION
# GOVERSION:   1.26.12
/src# make test
```

</details>

## 💡 Idea

Define a powerful template that quickly creates a new Go service.
Not only does it provide a starting point for new projects,
but it comes equipped with pre-configured ci/cd and inventory.

```bash
$ server run &
$ client hello World
Hello, World!
$ client sign
```

## 🏆 Motivation

At [OctoLab](https://www.octolab.org/), we want to start new projects faster using best practices
with a predefined structure and focusing on core ideas implementation
rather than wasting time on environment configuration and copying boilerplate code.

## 🤼‍ How to

### Build your own service

1. [Generate][action.generate] a new repository from the template.
2. Clone the repository locally.
3. Update the desired files as needed, e.g., `run init my.new/service`.
4. Write your code and tests.
5. 🚀

### Contribute to the template

1. Read the [contribution guidelines][docs.contrib].
2. [Fork][action.fork] the repository.
3. Make your changes.
4. Send a pull request.
5. 🤗

Before you start, please make sure your changes are in demand.
The best for that is to create [a new discussion][action.discuss],
or if you find an issue, [report it][action.issue] first.

[action.discuss]:   https://github.com/octomation/go-service/discussions/new/choose
[action.fork]:      https://github.com/octomation/go-service/fork
[action.generate]:  https://github.com/octomation/go-service/generate
[action.issue]:     https://github.com/octomation/go-service/issues/new/choose
[docs.contrib]:     https://github.com/octomation/.github/blob/main/.github/CONTRIBUTING.md

## 🎛️ Configuration

### Pre-configured

1. [GitHub Actions](https://github.com/features/actions).
2. [GitHub Pages](https://pages.github.com/).
3. [Dependabot](https://github.com/dependabot).
4. The hubs of OctoLab: [go.octolab.org](https://go.octolab.org/),
[the Homebrew tap](https://github.com/octolab/homebrew-tap),
[install.octolab.org](https://install.octolab.org/) and
[changelog.octolab.org](https://changelog.octolab.org/).

### Included

1. [Nextra](https://nextra.site/).
2. [Makefiles](https://makefiles.octolab.org/).
3. [Taskfiles](https://taskfiles.octolab.org/).
4. [Go tools](https://github.com/octomation/go-service/blob/main/tools/go.mod):
   - [mockgen](https://github.com/uber-go/mock)
   - [goimports](https://goimports.octolab.org/)
   - [golangci-lint](https://golangci-lint.octolab.org/)
   - [govulncheck](https://github.com/golang/vuln)
   - [protobuf](https://protobuf.dev/)
   - [buf](https://buf.build/)
   - [grpc](https://grpc.io/)
   - [grpc-gateway](https://grpc-ecosystem.github.io/grpc-gateway/)
   - [twirp](https://twitchtv.github.io/twirp/)

### Optional

1. [Bitbucket](https://bitbucket.org/)[^1].
2. [Slack](https://github.com/marketplace/slack-github).
3. [Settings](https://github.com/apps/settings)[^2].
4. [Go Report Card](https://goreportcard.com/).
5. [Shields.io](https://shields.io/).
6. [GitHub Socialify](https://socialify.git.ci/).

[^1]: An alternative for backup could be [GitLab](https://about.gitlab.com/),
[Gogs](https://gogs.io/), or [Gitea](https://gitea.io/).

[^2]: It has been deprecated and will be replaced someday by
[GitHub Actions](https://github.com/octomation/go-module/issues/56).

### Coming soon

1. [Cloudflare Pages](https://pages.cloudflare.com/) (docs hosting).
2. [CodeQL](https://codeql.github.com/) (code scanning).
3. [Graphite](https://graphite.dev/) (git workflow).
4. [Qodana](https://qodana.cloud/) (code quality).
5. [SonarCloud](https://sonarcloud.io/) (code quality).
6. [Vercel](https://vercel.com/) (docs hosting).

## 🛬 Installation

### Homebrew

```bash
$ brew install --formula octolab/tap/go-service
```

The Formula and its card are on [brew.octolab.org](https://brew.octolab.org/catalog/go-service/).
It installs the current Formula, with both binaries, and pins no version.

### Binary

```bash
$ curl -sSf https://install.octolab.org/go-service | sh -s -- -b ~/.local/bin vX.Y.Z
# or
$ wget -qO- https://install.octolab.org/go-service | sh -s -- -b ~/.local/bin vX.Y.Z
```

The script installs `server` and `client` of the release `vX.Y.Z` into `~/.local/bin`;
`vX.Y.Z` is a release from [the release notes](https://go-service.octolab.org/changelog/).
Without arguments it installs the latest release into `./bin`. Read the script
before you pipe it into a shell.

> Don't forget about [security](https://www.idontplaydarts.com/2016/04/detecting-curl-pipe-bash-server-side/).

### Source

Install a release with Go 1.26 or newer, no checkout needed:

```bash
$ go install go.octolab.org/template/service/cmd/client@vX.Y.Z
$ go install go.octolab.org/template/service/cmd/server@vX.Y.Z
```

### The configuration file

Neither the archives of a release nor the Formula include `config.toml`,
which both binaries read from the current directory, or from the file
given with `-c`, before any command but `version`, `completion` and the
help. Take the example of the repository, which listens on 127.0.0.1:

```bash
$ curl -fsSLO https://raw.githubusercontent.com/octomation/go-service/main/config.toml
$ server run &
$ client hello World
```

`deploy/config.toml` listens on all interfaces, for the container.

### Shell completions

```bash
$ client completion zsh > /path/to/completions/_client
# or
$ source <(client completion bash)
```

## 🏗️ Ecosystem

### Input

- https://github.com/octomation/go-tool
- https://github.com/octopot/forma
- https://github.com/octopot/guard
- https://github.com/octopot/octopus
- https://github.com/octopot/passport
- https://github.com/octopot/tablo

### Impact

- https://github.com/octolab/changelog
- https://github.com/octolab/homebrew-tap
- https://github.com/octolab/install
- https://github.com/octolab/vanity
- https://github.com/octomation/app
- https://github.com/octomation/maintainer
- https://github.com/octomation/makefiles
- https://github.com/octomation/taskfiles

### Output

- https://github.com/withsparkle/service

<p align="right">made with ❤️ for everyone by <a href="https://www.octolab.org/">OctoLab</a></p>

[social.preview]:   https://cdn.octolab.org/repo/go-service.png
[preview.config]:   https://socialify.git.ci/octomation/go-service?description=1&font=Raleway&name=1&owner=1&pattern=Circuit%20Board&theme=Light
[preview.fallback]: https://socialify.git.ci/octomation/go-service/image?description=1&font=Raleway&name=1&owner=1&pattern=Circuit%20Board&theme=Light

[awesome.icon]:     https://awesome.re/mentioned-badge.svg
[awesome.page]:     https://awesome-go.com/project-layout/
[quality.icon]:     https://goreportcard.com/badge/go.octolab.org/template/service
[quality.page]:     https://goreportcard.com/report/go.octolab.org/template/service
[docs.icon]:        https://pkg.go.dev/badge/go.octolab.org/template/service.svg
[docs.page]:        https://pkg.go.dev/go.octolab.org/template/service
[build.icon]:       https://img.shields.io/badge/ci%2Fcd-GitHub%20Actions-brightgreen
[build.page]:       https://github.com/octomation/go-service/actions
[site.icon]:        https://img.shields.io/badge/site-GitHub%20Pages-brightgreen
[site.page]:        https://go-service.octolab.org/
[mirror.icon]:      https://img.shields.io/badge/mirror-Bitbucket-blue
[mirror.page]:      https://bitbucket.org/kamilsk/go-service
[template.icon]:    https://img.shields.io/badge/template-go--service-blue
[template.page]:    https://github.com/octomation/go-service
