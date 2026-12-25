import { themes } from 'prism-react-renderer'
import type { Options } from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { llms } from './plugins/llms'
import { viewAsMarkdown } from './plugins/view-as-markdown'

const baseUrl = '/mui-file-input/'
const htmlThatSimpleParsersCanRead = { swcHtmlMinimizer: false }

export default {
  title: 'MUI file input',
  tagline: 'A file input designed for the React library MUI',
  url: 'https://viclafouch.github.io',
  baseUrl,
  future: { v4: true, faster: htmlThatSimpleParsersCanRead },
  favicon: 'img/favicon.ico',
  organizationName: 'viclafouch',
  projectName: 'mui-file-input',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  plugins: [llms],

  presets: [
    [
      'classic',
      {
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        },
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [[viewAsMarkdown, { baseUrl }]]
        }
      } satisfies Options
    ]
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark'
    },
    navbar: {
      title: 'MUI file input',
      logo: {
        alt: 'MUI file input',
        src: 'img/logo.svg'
      },
      items: [
        {
          type: 'doc',
          docId: 'getting-started',
          position: 'left',
          label: 'Documentation'
        },
        {
          href: 'https://viclafouch.github.io/mui-file-input/llms.txt',
          label: 'llms.txt',
          position: 'right'
        },
        {
          href: 'https://github.com/viclafouch/mui-file-input',
          label: 'GitHub',
          position: 'right'
        },
        {
          href: 'https://www.npmjs.com/package/mui-file-input',
          label: 'NPM',
          position: 'right'
        }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} by Victor de la Fouchardiere`
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula
    }
  }
} satisfies Config
