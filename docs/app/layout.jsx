import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'
import { siteUrl } from '../site.mjs'
import { groupReleases } from '../navigation.mjs'

export const metadata = {
  title: { default: 'Typical Go service', template: '%s · Typical Go service' },
  description: '📐 Template for a typical service written in Go.',
  metadataBase: new URL(siteUrl),
  icons: { icon: `${process.env.BASE_PATH || ''}/icon.svg` },
}

function withExportLinks(items) {
  return items.map(item => ({
    ...item,
    ...('frontMatter' in item && { href: item.href || `${item.route.replace(/\/$/, '')}/` }),
    ...(item.children && { children: withExportLinks(item.children) }),
  }))
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          banner={
            <Banner storageKey="v1.1.1">
              <a href="https://github.com/octomation/go-service/releases/tag/v1.1.1" target="_blank">
                🎉 Typical Go service v1.1.1 is released. Read more →
              </a>
            </Banner>
          }
          navbar={
            <Navbar
              logo={<>
                <img width={24} height={24} src="https://cdn.octolab.org/geek/octolab.png" alt="OctoLab" />
                <span>Typical Go service</span>
              </>}
              projectLink="https://github.com/octomation/go-service"
            />
          }
          pageMap={withExportLinks(groupReleases(await getPageMap()))}
          docsRepositoryBase="https://github.com/octomation/go-service/tree/main/docs"
          footer={
            <Footer>
              <span>
                MIT {new Date().getFullYear()} © <a href="https://github.com/octolab" target="_blank">OctoLab</a>.
              </span>
            </Footer>
          }
          search={null}
          feedback={{ content: 'Question? Give us feedback', link: 'https://github.com/octomation/go-service/discussions/new/choose' }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
