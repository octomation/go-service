---
code: GOS-74
id: I_kwDOD0sMFc8AAAABpYQdDw
databaseId: 7071866127
number: 914
url: https://github.com/octomation/go-service/issues/914
title: "ci/cd: docs: deliver the site to Cloudflare Pages and Vercel"
issueType: Feature
labels:
  - "type: feature"
  - "scope: docs"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-17T07:08:31Z
updatedAt: 2026-12-17T07:12:06Z
lastEditedAt: 2026-12-17T07:12:06Z
closedAt: null
---

# ci/cd: docs: deliver the site to Cloudflare Pages and Vercel

## Motivation

The template shows a project how its documentation reaches readers, and today it shows one way: GitHub Pages. Cloudflare Pages was a second target in octomation/go-module until the owner of `cloudflare/pages-action` removed the action; Vercel never was one, though the site is a Next.js application.

A project made from the template may need what GitHub Pages does not give: a preview of every pull request, redirects and headers, a site behind access rules. The template should carry these targets as scaffolds that a project switches on, not as something each project builds again.

## PoC

A run of the documentation delivery with Cloudflare Pages or Vercel switched on builds `docs/` once, and the address the target gives serves the same site as https://go-service.octolab.org/.

## Acceptance criteria

- [ ] The documentation is delivered to Cloudflare Pages with `cloudflare/wrangler-action`, pinned by commit as every other action.
- [ ] The documentation is delivered to Vercel.
- [ ] GitHub Pages stays the default and the only target that needs no setup. A target is switched on by the variables and secrets of the repository; a repository made from the template that set none delivers to GitHub Pages alone and stays green.
- [ ] The site is built once for all targets, and what differs per target (the base path, the address) is stated in one place.
- [ ] The site keeps one canonical address: the other targets name it and do not compete with it in search.
- [ ] The workflows README and the documentation say how to switch a target on, and the `doctor` workflow checks the settings of the targets that are on.
- [ ] octomation/go-module, octomation/go-tool and octomation/go-service carry the same delivery: octomation/go-module#574, octomation/go-tool#589.

## Out of scope

- Moving the canonical site away from GitHub Pages.
- Other hosts.
