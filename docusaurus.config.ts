import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import 'dotenv/config'
import { themes as prismThemes } from 'prism-react-renderer'

const config: Config = {
    title: 'Stash',
    tagline: 'Notes, tweaks, and cool finds',
    favicon: 'img/favicon.ico',

    // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
    future: {
        v4: true
    },

    url: 'https://stash.zayedbinhasan.me',
    baseUrl: '/',
    organizationName: 'frost23z',
    projectName: 'stash',

    onBrokenLinks: 'throw',

    i18n: {
        defaultLocale: 'en',
        locales: ['en']
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                    // Remove this to remove the "Edit this page" links.
                    editUrl: 'https://github.com/frost23z/stash/tree/main/'
                },
                blog: {
                    showReadingTime: true,
                    feedOptions: {
                        type: ['rss', 'atom'],
                        xslt: true
                    },
                    // Remove this to remove the "Edit this page" links.
                    editUrl: 'https://github.com/frost23z/stash/tree/main/',
                    // Useful options to enforce blogging best practices
                    onInlineTags: 'warn',
                    onInlineAuthors: 'warn',
                    onUntruncatedBlogPosts: 'warn'
                },
                theme: {
                    customCss: './src/css/custom.css'
                }
            } satisfies Preset.Options
        ]
    ],

    markdown: {
        mermaid: true
    },
    themes: ['@docusaurus/theme-mermaid'],

    themeConfig: {
        colorMode: {
            respectPrefersColorScheme: true
        },
        image: 'img/social-card.svg',
        metadata: [
            { name: 'algolia-site-verification', content: 'D2D326F6E8B59369' }
        ],
        docs: {
            sidebar: {
                hideable: true,
                autoCollapseCategories: true
            }
        },
        navbar: {
            title: 'Stash',
            logo: {
                alt: 'Stash Logo',
                src: 'img/logo.svg'
            },
            items: [
                {
                    type: 'docSidebar',
                    sidebarId: 'notesSidebar',
                    position: 'left',
                    label: 'Notes'
                },
                { to: '/blog', label: 'Blog', position: 'left' },
                {
                    type: 'search',
                    position: 'right'
                },
                {
                    type: 'custom-gitHubUrl',
                    position: 'right',
                    owner: 'frost23z',
                    repo: 'stash'
                }
            ],
            hideOnScroll: true
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula
        },
        algolia: {
            appId: process.env.ALGOLIA_APP_ID,
            apiKey: process.env.ALGOLIA_SEARCH_API_KEY,
            indexName: process.env.ALGOLIA_INDEX_NAME,
            contextualSearch: true,
            searchPagePath: 'search'
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Content',
                    items: [
                        {
                            label: 'Notes',
                            to: '/docs/intro'
                        },
                        {
                            label: 'Blog',
                            to: '/blog'
                        }
                    ]
                },
                {
                    title: 'More',
                    items: [
                        {
                            label: 'GitHub',
                            href: 'https://github.com/frost23z/stash'
                        }
                    ]
                }
            ],
            copyright: `Copyright © ${new Date().getFullYear()} Shaiekh Zayed Bin Hasan. Built with Docusaurus.`
        }
    } satisfies Preset.ThemeConfig
}

export default config
