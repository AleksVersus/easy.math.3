/** @type {import('@docusaurus/types').Config} */

let date = new Date().getFullYear()
let footer = `<aside class="footerBlock">
<div class="eBlock">
<div class="avsPageStamp">
    <p class="emptyP">Aleks Versus'HowDo-F.A.Q'2019-${date}. Built with Docusaurus.<br/></p>
    <p class="emptyP">Aleks Versus'Game Adventure Making'Really Unimaginable Stories'2019-${date}</p>
</div></div>
</aside>`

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
        blog: true,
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
      copyright: footer,
    },
  },
};

module.exports = config;
