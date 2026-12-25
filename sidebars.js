/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
    startSidebar: [
        {
            type: 'category',
            link: {
                type: 'generated-index',
                title: 'Getting started on SCNX',
                description: 'Easily get started on SCNX - here you\'ll find all guides you need.',
                slug: '/intro'
            },
            label: 'Getting Started',
            collapsible: false,
            items: [
                {
                    type: 'doc',
                    id: 'setup'
                },
                {
                    type: 'doc',
                    id: 'custom-bot'
                },
                {
                    type: 'doc',
                    id: 'support-bot'
                },
                {
                    type: 'doc',
                    id: 'linked-roles'
                }
            ]
        },
        {
            type: 'category',
            label: 'Use cases',
            link: {
                type: 'doc',
                id: 'use-cases/index'
            },
            items: [
                {
                    type: 'doc',
                    id: 'use-cases/product-support'
                },
                {
                    type: 'doc',
                    id: 'use-cases/support-team-workflow'
                },
                {
                    type: 'doc',
                    id: 'use-cases/staff-applications'
                },
                {
                    type: 'doc',
                    id: 'use-cases/team-management'
                },
                {
                    type: 'doc',
                    id: 'use-cases/game-studio'
                },
                {
                    type: 'doc',
                    id: 'use-cases/release-announcements'
                },
                {
                    type: 'doc',
                    id: 'use-cases/creator-community'
                },
                {
                    type: 'doc',
                    id: 'use-cases/community-events'
                },
                {
                    type: 'doc',
                    id: 'use-cases/minecraft-server'
                },
                {
                    type: 'doc',
                    id: 'use-cases/member-onboarding'
                },
                {
                    type: 'doc',
                    id: 'use-cases/raid-and-spam-protection'
                },
                {
                    type: 'doc',
                    id: 'use-cases/switching-bots'
                },
                {
                    type: 'doc',
                    id: 'use-cases/before-big-changes'
                },
                {
                    type: 'doc',
                    id: 'use-cases/multiple-servers'
                }
            ]
        },
        {
            type: 'category',
            label: 'Discord',
            collapsed: false,
            items: [
                {
                    type: 'doc',
                    id: 'discord-formatting'
                },
                {
                    type: 'doc',
                    id: 'discord-ids'
                },
                {
                    type: 'doc',
                    id: 'direct-messages'
                }
            ]
        },
        {
            type: 'category',
            label: 'Detailed documentation',
            items: [
                {
                    type: 'doc',
                    label: 'Custom-Bot',
                    id: 'custom-bot/intro'
                },
                {
                    type: 'doc',
                    label: 'SCNX',
                    id: 'scnx/intro'
                },
                {
                    type: 'doc',
                    label: 'Support Bot',
                    id: 'support-bot/intro'
                },
                {
                    type: 'doc',
                    label: 'Linked Roles',
                    id: 'linked-roles/intro'
                }
            ]
        },
    ],
    linkedRolesSidebar: [
        {
            type: 'category',
            collapsed: false,
            collapsible: false,
            label: 'SCNX Linked Roles',
            link: {
                type: 'generated-index',
                title: 'Linked Roles on SCNX',
                description: 'Use Linked Roles to display the role of a user next to their username in your Discord chats.',
                slug: '/linked-roles/overview'
            },
            items: [
                {
                    type: 'link',
                    description: 'Setting up Linked Roles might take a few minutes, but by following this guide, you can get started easily.',
                    label: 'Get started',
                    href: '/docs/linked-roles'
                },
                {
                    dirName: 'linked-roles',
                    type: 'autogenerated'
                }
            ]
        }
    ],
    customBotSidebar: [
        {
            type: 'category',
            collapsed: false,
            label: 'SCNX Custom-Bot',
            link: {
                type: 'doc',
                id: 'custom-bot/intro'
            },
            items: [
                {
                    type: 'link',
                    label: 'Get started',
                    href: '/docs/custom-bot'
                },
                {
                    type: 'doc',
                    label: 'Basics about Bots on SCNX',
                    id: 'scnx/guilds/bots'
                },
                {
                    type: 'doc',
                    label: 'Troubleshooting issues',
                    id: 'custom-bot/troubleshooting'
                },
                {
                    type: 'doc',
                    label: 'Custom Commands',
                    id: 'custom-bot/custom-commands'
                },
                {
                    type: 'doc',
                    label: 'Send messages / embeds, Self-Roles & more',
                    id: 'custom-bot/login-as-bot'
                },
                {
                    type: 'doc',
                    label: 'Commands',
                    id: 'custom-bot/commands'
                },
                {
                    type: 'doc',
                    label: 'Slash commands & Permissions',
                    id: 'custom-bot/slash-commands'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Custom Commands V3 (Beta)',
            // Plain links on purpose: a doc listed in two sidebars opens in the first one, which would hide the
            // Custom Commands sidebar once you click through.
            items: [
                {
                    type: 'link',
                    label: 'Overview',
                    href: '/docs/custom-commands/intro'
                },
                {
                    type: 'link',
                    label: 'Build your first flow',
                    href: '/docs/custom-commands/quickstart'
                },
                {
                    type: 'link',
                    label: 'Flows & the editor',
                    href: '/docs/custom-commands/flows'
                },
                {
                    type: 'link',
                    label: 'Triggers',
                    href: '/docs/custom-commands/triggers'
                },
                {
                    type: 'link',
                    label: 'Integrations',
                    href: '/docs/custom-commands/integrations'
                },
                {
                    type: 'link',
                    label: 'Sell with Stripe',
                    href: '/docs/custom-commands/sell-with-stripe'
                },
                {
                    type: 'link',
                    label: 'Google Forms responses',
                    href: '/docs/custom-commands/google-forms'
                },
                {
                    type: 'link',
                    label: 'Moving from V2',
                    href: '/docs/custom-commands/migrating-from-v2'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Modules',
            link: {
                type: 'generated-index',
                title: 'Custom-Bot-Modules',
                description: 'The SCNX Custom-Bot consists of over 50 different modules. Each module offers unique functionality for your server. You can enable, disable and configure each module as you like. Modules are sorted into categories, which you can find below.',
                slug: '/custom-bot/modules'
            },
            items: [
                {
                    type: 'category',
                    link: {
                        type: 'generated-index',
                        title: 'Administration modules',
                        description: 'Use administration modules to make your life as an server administrator easier. These modules are designed to do the heavy-lifting as an admin for you: Manage suggestions, List partners, create Stat-Channels, welcome new members and more.',
                        slug: '/custom-bot/modules/administration'
                    },
                    label: 'Administration',
                    items: [
                        {
                            dirName: 'custom-bot/modules/administration',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'doc',
                    label: 'Artificial intelligence',
                    id: 'custom-bot/modules/ai'
                },
                {
                    type: 'category',
                    label: 'Bot',
                    link: {
                        type: 'generated-index',
                        title: 'Bot-Modules',
                        description: 'Use bot modules to make your bot better - these modules unlock more customization options and features for your bot.',
                        slug: '/custom-bot/modules/bot'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/bot',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'category',
                    link: {
                        type: 'generated-index',
                        title: 'Community Modules',
                        description: 'Create a better experience for your community. Use these modules to create a birthday calender, use a Level-System, start Giveaways, run Polls and more. Your community is going to love it.',
                        slug: '/custom-bot/modules/community'
                    },
                    label: 'Community',
                    items: [
                        {
                            dirName: 'custom-bot/modules/community',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'category',
                    label: 'Games & Fun',
                    link: {
                        type: 'generated-index',
                        title: 'Game & Fun Modules',
                        description: 'Make your server more fun with fun-modules! Play Games (like UNO, Connect Four, Counter, Emoji-Quiz and more) on your Discord and engage your community.',
                        slug: '/custom-bot/modules/fun-and-games'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/fun',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'category',
                    label: 'Integrations',
                    link: {
                        type: 'generated-index',
                        title: 'Integration Modules',
                        description: 'Integrate into Third-Party-Services with your Custom-Bot: Send notfications when someone tweets, posts on YouTube / TikTok and more and reward users who voted for your server on top.gg.',
                        slug: '/custom-bot/modules/integrations'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/integrations',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'category',
                    label: 'Moderation',
                    link: {
                        type: 'generated-index',
                        title: 'Moderation Modules',
                        description: 'Protect your server from Raiders, Spammers and more. Track invites, moderate misbehavior and detect Ghost-Pings with these modules.',
                        slug: '/custom-bot/modules/moderation-and-security'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/moderation',
                            type: 'autogenerated'
                        }
                    ]
                },
                {
                    type: 'category',
                    label: 'Support',
                    link: {
                        type: 'generated-index',
                        title: 'Support Modules',
                        description: 'Sometimes, your members need help. Use the Ticket-System to answer their issues effectivity, accept Staff-Applications with the Application-Module and get notified when a user joins your Support-Voice-Channel.',
                        slug: '/custom-bot/modules/support'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/support',
                            type: 'autogenerated'
                        },
                        {
                            type: 'link',
                            href: 'https://modmail.net',
                            description: 'Unlock access to the world\'s most advanced Discord-Support-System with the SCNX Modmail-Bot',
                            label: 'The most advanced Discord Support-System'
                        }
                    ]
                },
                {
                    type: 'category',
                    label: 'Tools',
                    link: {
                        type: 'generated-index',
                        title: 'Tool Modules',
                        description: 'Using Tool Modules, you can make your life as a server admin easier. Simply let messages be auto-sent, publish announcements in news-channels automatically and assign every member a role at once.',
                        slug: '/custom-bot/modules/tools'
                    },
                    items: [
                        {
                            dirName: 'custom-bot/modules/tools',
                            type: 'autogenerated'
                        }
                    ]
                }
            ]
        },
        {
            type: 'category',
            label: 'More',
            collapsed: false,
            items: [
                {
                    type: 'doc',
                    id: 'custom-bot/additional-features'
                },
                {
                    type: 'doc',
                    id: 'custom-bot/analytics-data'
                },
                {
                    type: 'doc',
                    id: 'custom-bot/global-parameters'
                },
                {
                    type: 'link',
                    href: 'https://featureboard.net',
                    label: 'Suggest new features'
                },
                {
                    type: 'link',
                    href: 'https://github.com/ScootKit/CustomDCBot',
                    label: 'Contribute to the Custom-Bot on GitHub'
                }
            ]
        }
    ],
    customCommandsSidebar: [
        {
            type: 'category',
            collapsed: false,
            collapsible: false,
            label: 'Custom Commands (CCV3)',
            link: {type: 'doc', id: 'custom-commands/intro'},
            items: [
                {type: 'doc', id: 'custom-commands/intro', label: 'Overview'},
                {type: 'doc', id: 'custom-commands/quickstart', label: 'Build your first flow'},
                {
                    type: 'category',
                    label: 'Build',
                    link: {type: 'doc', id: 'custom-commands/build'},
                    collapsed: false,
                    items: [
                        {type: 'doc', id: 'custom-commands/flows', label: 'Flows & the editor'},
                        {type: 'doc', id: 'custom-commands/triggers', label: 'Triggers'},
                        {type: 'doc', id: 'custom-commands/variables', label: 'Values, variables & messages'},
                        {type: 'doc', id: 'custom-commands/modules', label: 'Modules & templates'},
                        {type: 'doc', id: 'custom-commands/integrations', label: 'Integrations'},
                        {type: 'doc', id: 'custom-commands/bot-modules', label: 'Bot modules'},
                        {
                            type: 'category',
                            label: 'SCNX services',
                            link: {type: 'doc', id: 'custom-commands/scnx-services'},
                            collapsed: true,
                            items: [
                                {type: 'doc', id: 'custom-commands/scnx-support', label: 'Support bot'},
                                {type: 'doc', id: 'custom-commands/scnx-voice', label: 'Voice support'},
                                {type: 'doc', id: 'custom-commands/scnx-linked-roles', label: 'Linked roles'},
                                {type: 'doc', id: 'custom-commands/scnx-sites', label: 'Sites'}
                            ]
                        },
                        {type: 'doc', id: 'custom-commands/csv-import', label: 'Import CSV files'},
                        {type: 'doc', id: 'custom-commands/google-forms', label: 'Google Forms responses'},
                        {type: 'doc', id: 'custom-commands/ai-actions', label: 'AI actions'},
                        {type: 'doc', id: 'custom-commands/shopify', label: 'Shopify'},
                        {type: 'doc', id: 'custom-commands/trello', label: 'Trello'},
                        {type: 'doc', id: 'custom-commands/sell-with-stripe', label: 'Sell with Stripe'},
                        {type: 'doc', id: 'custom-commands/mcp', label: 'Build with AI (MCP)'}
                    ]
                },
                {
                    type: 'category',
                    label: 'Run',
                    link: {type: 'doc', id: 'custom-commands/run'},
                    collapsed: false,
                    items: [
                        {type: 'doc', id: 'custom-commands/storage', label: 'Data storage'},
                        {type: 'doc', id: 'custom-commands/executions', label: 'Run history & debugging'}
                    ]
                },
                {
                    type: 'category',
                    label: 'Share & manage',
                    link: {type: 'doc', id: 'custom-commands/share-and-manage'},
                    collapsed: false,
                    items: [
                        {type: 'doc', id: 'custom-commands/sharing', label: 'Sharing & the marketplace'},
                        {type: 'doc', id: 'custom-commands/migrating-from-v2', label: 'Moving from V2'},
                        {type: 'doc', id: 'custom-commands/limits-and-safety', label: 'Plans, limits & safety'}
                    ]
                },
                {
                    type: 'category',
                    label: 'Reference',
                    collapsed: true,
                    items: [
                        {type: 'doc', id: 'custom-commands/value-types', label: 'Value types'},
                        {
                            type: 'category',
                            label: 'Triggers',
                            collapsed: true,
                            items: [{type: 'autogenerated', dirName: 'custom-commands/reference/triggers'}]
                        },
                        {
                            type: 'category',
                            label: 'Actions',
                            collapsed: true,
                            items: [{type: 'autogenerated', dirName: 'custom-commands/reference/actions'}]
                        }
                    ]
                },
                {type: 'doc', id: 'custom-commands/troubleshooting', label: 'Troubleshooting & FAQ'}
            ]
        }
    ],
    sitesSidebar: [
        {
            type: 'category',
            collapsed: false,
            label: 'SCNX Sites',
            link: {
                type: 'doc',
                id: 'sites/intro'
            },
            items: [
                {
                    type: 'doc',
                    label: 'Overview & getting started',
                    id: 'sites/intro'
                },
                {
                    type: 'doc',
                    label: 'The editor workspace',
                    id: 'sites/editor'
                },
                {
                    type: 'doc',
                    label: 'Pages & navigation menu',
                    id: 'sites/pages-and-navigation'
                },
                {
                    type: 'doc',
                    label: 'Videos, maps & other services',
                    id: 'sites/embeds-and-integrations'
                },
                {
                    type: 'doc',
                    label: 'Custom domains',
                    id: 'sites/custom-domains'
                },
                {
                    type: 'doc',
                    label: 'Forms',
                    id: 'sites/forms'
                },
                {
                    type: 'doc',
                    label: 'Blog & announcements',
                    id: 'sites/blog'
                },
                {
                    type: 'doc',
                    label: 'Events',
                    id: 'sites/events'
                },
                {
                    type: 'doc',
                    label: 'Announcement bar, redirects & link-in-bio',
                    id: 'sites/small-features'
                },
                {
                    type: 'doc',
                    label: 'Settings',
                    id: 'sites/settings'
                },
                {
                    type: 'doc',
                    label: 'Analytics',
                    id: 'sites/analytics'
                },
                {
                    type: 'doc',
                    label: 'Search on your site',
                    id: 'sites/search'
                },
                {
                    type: 'doc',
                    label: 'Content rules & legal',
                    id: 'sites/content-and-legal'
                },
                {
                    type: 'doc',
                    label: 'Publishing & going live',
                    id: 'sites/publishing'
                }
            ]
        }
    ],
    apiSidebar: [
        {
            type: 'category',
            collapsed: false,
            collapsible: false,
            label: 'SCNX APIs',
            link: {
                type: 'generated-index',
                title: 'SCNX APIs',
                description: 'Discover how to modify content on SCNX. It\'s not possible to interact with Custom Bot APIs directly due to Discord API restrictions.',
                slug: '/scnx-api'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'scnx-api'
                }
                ]
        }
    ],
    supportBotSidebar: [
        {
            type: 'category',
            collapsed: false,
            label: 'SCNX Support Bot',
            link: {
                type: 'doc',
                id: 'support-bot/intro'
            },
            items: [
                {
                    type: 'link',
                    label: 'Get started',
                    href: '/docs/support-bot'
                },
                {
                    type: 'doc',
                    label: 'Basics about Bots on SCNX',
                    id: 'scnx/guilds/bots'
                },
                {
                    type: 'doc',
                    label: 'Support Feature Overview',
                    id: 'support-bot/feature-comparison'
                },
                {
                    type: 'doc',
                    label: 'Troubleshooting issues',
                    id: 'support-bot/troubleshooting'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'General',
            link: {
                type: 'generated-index',
                title: 'Support Bot General Features',
                description: 'These features are built into every support feature and allows you to offer a professional support experience on Discord. ',
                slug: 'support-bot/general'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/general'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'AI FAQ',
            link: {
                type: 'generated-index',
                title: 'AI FAQ',
                description: 'Let an AI answer common questions from a staff-authored FAQ - in channels and before tickets are opened. Currently in beta.',
                slug: 'support-bot/ai-faq'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/ai-faq'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Modmail',
            link: {
                type: 'generated-index',
                title: 'Modmail',
                description: 'Use Modmail to allow your members to communicate via DMs with your staff members',
                slug: 'support-bot/modmail'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/modmail'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Ticket System',
            link: {
                type: 'generated-index',
                title: 'Ticket System',
                description: 'Use the Ticket System to allow your members to communicate via private channels with your staff members',
                slug: 'support-bot/ticket-system'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/ticket-system'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Voice Support',
            link: {
                type: 'generated-index',
                title: 'Voice Support',
                description: 'Offer live voice support on Discord - users queue in a voice channel, staff pull them into private support channels one at a time.',
                slug: 'support-bot/voice-support'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/voice-support'
                }
            ]
        },
        {
            type: 'category',
            collapsed: false,
            label: 'Forum Support',
            link: {
                type: 'generated-index',
                title: 'Forum Support',
                description: 'Turn a public Discord forum channel into a structured support queue - members open threads in the open, AI can answer first, and your team claims and resolves them with SLAs, transcripts and analytics. Currently available as an early-access feature.',
                slug: 'support-bot/forum-support'
            },
            items: [
                {
                    type: 'autogenerated',
                    dirName: 'support-bot/forum-support'
                }
            ]
        },
    ],
    scnxSidebar: [
        {
            type: 'autogenerated',
            dirName: 'scnx'
        }
    ]
};

module.exports = sidebars;