import { defineConfig } from 'vitepress'
import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { homepage, version } from '../package.json'

const groups = [
  { text: '写角色', items: [
    { text: '五步入门', link: '/README' },
    { text: 'English guide', link: '/README.en' },
    { text: '角色卡 .chr 与世界卡 .wld', link: '/cards' },
    { text: '创作手册', link: '/authoring' },
    { text: '角色表演要求', link: '/performance' }
  ] },
  { text: '世界设定与运行', items: [
    { text: '文件格式', link: '/format' },
    { text: '共享世界与人物经历', link: '/shared-world' },
    { text: '世界书检索', link: '/resolution' },
    { text: '应用如何生成回复', link: '/runtime' },
    { text: 'Agent 工作模式', link: '/agent' }
  ] },
  { text: '测试与发布', items: [
    { text: '基础验收', link: '/conformance' },
    { text: '共享世界验收', link: '/shared-conformance' },
    { text: '工作模式验收', link: '/agent-conformance' },
    { text: '规范索引与版本记录', link: '/REFERENCE' },
    { text: '参与修订', link: '/CONTRIBUTING' }
  ] }
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'CastLeaf',
  description: '面向作者与开发者的角色卡、世界书与 AI 角色表演开放规范',
  cleanUrls: true,
  sitemap: { hostname: homepage },
  transformHead({ pageData }) {
    if (pageData.relativePath === '404.md') return []
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = new URL(path, homepage).href
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:site_name', content: 'CastLeaf' }]
    ]
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' }],
    ['meta', { name: 'theme-color', content: '#13645b' }]
  ],
  themeConfig: {
    logo: '/mark.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/HePudding/castleaf' }],
    nav: [
      { text: '首页', link: '/' },
      { text: '两种卡怎么用', link: '/cards' },
      { text: '创作手册', link: '/authoring' },
      { text: '规范索引', link: '/REFERENCE' },
      { text: '下载 ZIP', link: '/download/castleaf.zip', target: '_self' }
    ],
    sidebar: groups,
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '目录', returnToTopLabel: '回到顶部', skipToContentLabel: '跳到正文',
    darkModeSwitchLabel: '外观', lightModeSwitchTitle: '使用浅色', darkModeSwitchTitle: '使用深色',
    notFound: { title: '找不到这一页', quote: '可以从规范索引找到你需要的章节。', linkLabel: '返回首页', linkText: '返回首页' },
    search: { provider: 'local', options: {
      miniSearch: { options: {
        tokenize(text) {
          const words = text.toLowerCase().match(/[a-z0-9_.-]+|[\u3400-\u9fff]+/g) || []
          return words.flatMap(word => {
            if (!/^[\u3400-\u9fff]/.test(word) || word.length < 2) return [word]
            return Array.from(word.slice(1), (_, i) => word.slice(i, i+2))
          })
        }
      }},
      translations: {
        button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
        modal: { displayDetails: '显示详情', resetButtonTitle: '清空', backButtonTitle: '返回',
          noResultsText: '找不到相关内容', footer: { selectText: '选择', selectKeyAriaLabel: '回车',
          navigateText: '切换', navigateUpKeyAriaLabel: '上', navigateDownKeyAriaLabel: '下',
          closeText: '关闭', closeKeyAriaLabel: '退出' } }
      }
    }}
  },
  buildEnd({ srcDir, outDir }) {
    const worker = resolve(outDir, '_worker.js')
    writeFileSync(worker, readFileSync(worker, 'utf8').replace('__VERSION__', version))
    for (const name of ['package.schema.json', 'shared.schema.json', 'agent.schema.json', 'cards.schema.json', 'examples']) {
      cpSync(resolve(srcDir, name), resolve(outDir, name), { recursive: true })
    }
  }
})
