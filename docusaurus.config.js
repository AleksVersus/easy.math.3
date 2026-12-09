/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'easy.math.3',
  tagline: 'Библиотека функций для Quest Soft Player',
  url: 'https://aleksversus.github.io',
  baseUrl: '/easy.math.3/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'md',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'easy.math.3',
      items: [
        {
          href: 'https://github.com/AleksVersus/easy.math.3',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} easy.math.3`,
    },
  },
};

module.exports = config;
