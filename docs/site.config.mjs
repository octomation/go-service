// What this site is: a member of the Typical Go family and the facts of its own
// repository. The kit reads everything about the site from here.
import { member } from './kit/family.mjs'

const repo = 'octomation/go-service'

export const site = {
  ...member('go-service'),
  description: 'A template of a Go service: one protobuf definition served over Connect, gRPC, REST and Twirp, with tests, CI, documentation, releases and a container image already wired.',
  module: 'go.octolab.org/template/service',
  github: `https://github.com/${repo}`,
  generate: `https://github.com/${repo}/generate`,
  create: `gh repo create my-service --template ${repo} --public --clone`,
}
