# Typical Go service documentation

The site is built with Nextra 4 on Next.js and deployed to GitHub Pages.

## Run locally

Use Node.js 24, the CI version. From the repository root:

```sh
./Taskfile docs npm ci
./Taskfile docs dev
```

Open the local URL printed by Next.js, normally <http://localhost:3000>.

## Build

```sh
TARGET=static SITE_URL=https://go-service.octolab.org/ ./Taskfile docs build
```

Static output is written to `docs/dist/`. `SITE_URL` is required. When
hosting under a path, as on the default `octomation.github.io/go-service/`,
add `BASE_PATH=/go-service` and put the path into `SITE_URL` as well:
`SITE_URL=https://octomation.github.io/go-service/`. The
[Pages workflow](../.github/workflows/cd.docs.yml) supplies both from the
Pages configuration, or for the default address while the repository has no
Pages site yet.

## Edit the content

| Location | Purpose |
| --- | --- |
| `content/index.mdx` | The home page, a copy of the repository README |
| `content/changelog/` | Release notes |
| `content/**/_meta.js` | Navigation order and labels |
| `navigation.mjs` | Release groups in the sidebar; keeps published release URLs unchanged |
| `app/layout.jsx` | Site identity and Nextra theme |
| `app/[[...mdxPath]]/page.jsx` | Page titles and social metadata |
| `site.mjs` | The public origin from `SITE_URL` |

`package.json` overrides a few transitive dependencies of Nextra 4.6.1;
`.github/self-control.md` lists every override, why it is there and when to
drop it.
