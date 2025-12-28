// The words of the landing. The sections and their order belong to the kit; a
// project made from the template rewrites this file and landing/demo.jsx.

export const copy = {
  hero: {
    title: 'One proto.\nFour ways.',
    lead: 'A Go service template: one protobuf file served over Connect, gRPC, REST and Twirp, with a client and a container image. Tests, CI and releases are already wired.',
    // the shape of the first screen, and what it does under the main button
    params: { active: -1 },
    over: { active: -1 },
    tag: { anchor: 'core', text: 'Your handlers go here' },
    // where the object stands on the first screen, over what the kit gives
    view: { x: 0.43 },
    facts: [
      { value: '4 protocols', label: 'from one protobuf file' },
      { value: 'Go 1.26 · 1.27', label: 'and the latest, on every change of the code' },
      { value: '2 architectures', label: 'in one container image' },
      { value: '12 workflows', label: 'in the repository from the start' },
    ],
  },

  chores: {
    eyebrow: 'The month you skip',
    title: 'You were about to spend a month on this.',
    after: 'All of it is done before you clone.',
    count: 'done before you clone',
    view: { x: 0.33 },
    items: [
      { text: 'Describe the API once', by: 'service.proto' },
      { text: 'Generate the Go code from it', by: 'buf generate' },
      { text: 'Serve it over Connect', by: ':8890' },
      { text: 'Serve it over gRPC', by: ':8891' },
      { text: 'Put a REST gateway in front', by: ':8081' },
      { text: 'Serve it over Twirp', by: ':8080' },
      { text: 'Publish an OpenAPI specification', by: 'openapi.yaml' },
      { text: 'Write a client for it', by: 'client hello' },
      { text: 'Read the configuration from a file', by: 'config.toml' },
      { text: 'Expose the profiler', by: 'pprof · :3360' },
      { text: 'Lint, scan and test on every Go you support', by: 'ci.yml' },
      { text: 'Build an image for two architectures', by: 'GoReleaser' },
      { text: 'Build both Dockerfiles when they change', by: 'ci.deploy.yml' },
      { text: 'Group the dependency updates', by: 'Dependabot' },
    ],
  },

  box: {
    eyebrow: 'What is in the box',
    title: 'Five layers.\nOne of them is yours.',
    // from the base up; the last one is the layer the user writes
    layers: [
      {
        name: 'Upkeep',
        text: 'Dependabot proposes updates in groups, a week after an upstream release. Caches, old runs and stale issues are cleaned on a schedule, and a daily doctor watches the site, the pins and the tokens.',
        files: ['.github/dependabot.yml', 'doctor.yml', 'cleanup.*.yml'],
      },
      {
        name: 'Delivery',
        text: 'A release is a note plus a signed tag. GoReleaser builds the server and the client for four platforms, packs the archives with checksums and pushes an image for amd64 and arm64 to ghcr.io.',
        files: ['cd.yml', 'cd.hub.yml', '.goreleaser.yml', 'Dockerfile'],
      },
      {
        name: 'Documentation',
        text: 'A site built from docs/ on every change to it and deployed to GitHub Pages once you switch Pages on. You are reading the one the template ships.',
        files: ['docs/', 'cd.docs.yml'],
      },
      {
        name: 'Checks and tools',
        text: 'golangci-lint, govulncheck, the tests on Go 1.26, Go 1.27 and the latest release, a check of the release config and a build of both images. buf and the other tools are pinned once.',
        files: ['ci.yml', 'ci.deploy.yml', 'tools/go.mod', 'Makefile'],
      },
      {
        name: 'Your API',
        yours: true,
        text: 'GreeterService is the example. Change the proto, run ./Taskfile protogen and write the handlers you came here for: the four transports follow the definition.',
        files: ['api/rpc/v1/service.proto', 'internal/server/'],
      },
    ],
  },

  run: {
    eyebrow: 'The first tag',
    title: 'Tag once. Watch it ship.',
    lead: 'The checks need no setup: the workflows are already in the repository you created, pinned to commits and scoped to the permissions they need. Name your image in .goreleaser.yml, and a signed tag with a note is the whole release.',
    done: 'green',
    view: { x: 0.33, scale: 0.52 },
    acts: [
      {
        name: 'push',
        command: 'git push origin main',
        steps: [
          { job: 'lint', note: 'golangci-lint, tidy, go generate' },
          { job: 'test · go 1.26', note: 'race detector on' },
          { job: 'test · go 1.27', note: 'race detector, coverage' },
          { job: 'test · latest', note: 'race detector on' },
          { job: 'release config', note: 'goreleaser check' },
          { job: 'images', note: 'both Dockerfiles build' },
        ],
      },
      {
        name: 'tag',
        command: 'git push origin v0.1.0',
        steps: [
          { job: 'note', note: 'docs/content/changelog/v0.1.0.md, checked' },
          { job: 'checks', note: 'the same checks and tests' },
          { job: 'archives', note: 'server and client, four platforms' },
          { job: 'image', note: 'ghcr.io, amd64 and arm64' },
          { job: 'release', note: 'a GitHub release from the note' },
        ],
      },
    ],
  },

  // where a release goes after the tag: the channels of Hugs this template itself
  // ships through, with the commands their pages give; vX.Y.Z in a command is the
  // latest release
  reach: {
    eyebrow: 'Distribution',
    title: 'You build.\nHugs distributes.',
    lead: 'A release is not yet a delivery. Hugs packs each one for the channels people already install from, and gives the project a front door for people and their agents.',
    state: 'live for this template',
    home: 'https://hugs.octolab.net/go-service/',
    connect: '/docs/release/#what-the-tag-publishes',
    how: 'How to connect yours',
    note: 'The install script runs in sh: read it first. Homebrew installs the current Formula with both binaries and pins no version: for an exact release, use the install script with its version. This go install builds the example client; the server installs the same way from cmd/server, and the image ghcr.io/octomation/go-service runs it. These are the live pages of this template. In a repository made from it the workflow cd.hub.yml stays off until you connect it, and Hugs is not open to other makers yet: the owners of its hubs admit a repository.',
    channels: [
      { type: 'install', hue: 155, name: 'Install script', what: 'The server and the client, into ~/.local/bin', host: 'install.octolab.org', href: 'https://install.octolab.org/catalog/go-service/', command: 'curl -sSf https://install.octolab.org/go-service | sh -s -- -b ~/.local/bin vX.Y.Z' },
      { type: 'brew', hue: 75, name: 'Homebrew', what: 'The current Formula, no version pin', host: 'brew.octolab.org', href: 'https://brew.octolab.org/catalog/go-service/', command: 'brew install --formula octolab/tap/go-service' },
      { type: 'go', hue: 222, name: 'Go modules', what: 'The example client, not the server', host: 'go.octolab.org', href: 'https://go.octolab.org/template/service/', command: 'go install go.octolab.org/template/service/cmd/client@vX.Y.Z' },
      { type: 'changelog', hue: 25, name: 'Changelog', what: 'An announcement of every release', host: 'changelog.octolab.org', href: 'https://changelog.octolab.org/catalog/go-service/' },
    ],
  },

  domain: {
    label: 'Four ways in',
    eyebrow: 'Four ways in',
    title: 'Ask it four ways.',
    lead: 'Hello is defined once, in service.proto. The same request reaches the same handler over Connect, gRPC, REST and Twirp, each on its own port. Pick a transport and send it.',
    form: 'orbit',
    params: { active: 0 },
    view: { x: -0.5, y: -0.47, scale: 0.62, spin: 0.1 },
  },

  agents: {
    eyebrow: 'People and agents',
    title: 'Briefed for agents.',
    lead: 'An agent starts where you do. AGENTS.md tells it how the repository releases, what the checks expect and how to read the examples, so it ships the way you would.',
    points: [
      { name: 'AGENTS.md', text: 'The rules of the repository in one file: releases, the hubs, how to read the examples.' },
      { name: 'Checks that answer back', text: 'Every push that changes the code is linted, scanned and tested, so an agent learns at once what it broke.' },
      { name: 'Agent skills', soon: true, text: 'Skills that create a project from the template and connect it for you.' },
    ],
    prompt: 'Create the private repository acme/billing from the template octomation/go-service and name the module github.com/acme/billing. Read AGENTS.md first. Add an Invoice method to the proto, regenerate the code, write the handler with tests, run make test lint, and open a pull request.',
    trace: [
      'gh repo create acme/billing --template octomation/go-service --private --clone',
      'cd billing',
      './Taskfile init github.com/acme/billing',
      'buf.gen.yaml: both values set to github.com/acme/billing',
      './Taskfile protogen',
      'make test lint',
      'pull request opened, CI is running',
    ],
  },

  lineup: {
    eyebrow: 'The family',
    title: 'One family.\nThree places to start.',
    lead: 'The same checks, tools and release path at every stage. Each template carries the one before it and adds what its kind of project needs.',
  },

  final: {
    eyebrow: 'Ready when you are',
    title: 'The handlers\nare yours.',
    lead: 'That is long enough to create a repository from this template and have its first CI run on the way.',
  },
}
