import type { DefaultTheme } from 'vitepress'

export const languages = {
  root: { label: '简体中文', lang: 'zh-CN', prefix: '/', description: '面向作者与开发者的角色卡、世界书与 AI 角色表演开放规范' },
  en: { label: 'English', lang: 'en', prefix: '/en/', description: 'An open specification for character cards, worldbooks and AI roleplay, for writers and developers.' },
  ja: { label: '日本語', lang: 'ja', prefix: '/ja/', description: '作者と開発者のための、キャラクターカード、ワールドブック、AI ロールプレイのオープン仕様です。' },
  ko: { label: '한국어', lang: 'ko', prefix: '/ko/', description: '창작자와 개발자를 위한 캐릭터 카드, 월드북, AI 역할극 공개 명세입니다.' }
}
export type Locale = keyof typeof languages
export const keys = Object.keys(languages) as Locale[]

const pages = [
  ['README', 'cards', 'authoring', 'performance'],
  ['format', 'shared-world', 'resolution', 'runtime', 'agent'],
  ['conformance', 'shared-conformance', 'agent-conformance', 'REFERENCE', 'CONTRIBUTING']
]

export const labels = {
  root: {
    nav: ['首页', '两种卡怎么用', '创作手册', '规范索引', '下载 ZIP'],
    sections: [
      ['写角色', '五步入门', '角色卡 .chr 与世界卡 .wld', '创作手册', '角色表演要求'],
      ['世界设定与运行', '文件格式', '共享世界与人物经历', '世界书检索', '应用如何生成回复', 'Agent 工作模式'],
      ['测试与发布', '基础验收', '共享世界验收', '工作模式验收', '规范索引与版本记录', '参与修订']
    ],
    menu: ['切换语言', '本页目录', '目录', '回到顶部', '跳到正文', '上一篇', '下一篇'],
    look: ['外观', '使用浅色', '使用深色'],
    missing: ['找不到这一页', '可以从规范索引找到你需要的章节。', '返回首页'],
    search: ['搜索文档', '显示详情', '清空', '返回', '找不到相关内容', '选择', '回车', '切换', '上', '下', '关闭', '退出']
  },
  en: {
    nav: ['Home', 'Card pairs', 'Writing guide', 'Reference', 'Get ZIP'],
    sections: [
      ['Create a character', 'Start in five steps', 'Characters (.chr) and worlds (.wld)', 'Writing guide', 'Roleplay requirements'],
      ['Worlds and applications', 'File format', 'Shared worlds and personal history', 'Worldbook retrieval', 'Runtime behavior', 'Agent modes'],
      ['Testing and releases', 'Conformance', 'Shared world tests', 'Agent tests', 'Reference and changes', 'Contribute']
    ],
    menu: ['Change language', 'On this page', 'Menu', 'Back to top', 'Skip to content', 'Previous', 'Next'],
    look: ['Appearance', 'Use light theme', 'Use dark theme'],
    missing: ['Page not found', 'The specification index can help you find the right chapter.', 'Return home'],
    search: ['Search docs', 'Show details', 'Clear', 'Back', 'No results for', 'Select', 'Enter', 'Navigate', 'Up', 'Down', 'Close', 'Escape']
  },
  ja: {
    nav: ['ホーム', 'カードの使い方', '執筆ガイド', '仕様一覧', 'ZIP を入手'],
    sections: [
      ['キャラクターを作る', '5 ステップで始める', 'キャラクター（.chr）と世界（.wld）', '執筆ガイド', '演じ方の要件'],
      ['世界設定とアプリの動作', 'ファイル形式', '共有世界と人物の経験', 'ワールドブックの検索', '応答を作るまで', 'エージェントの動作モード'],
      ['検証と公開', '適合性試験', '共有世界の試験', 'エージェントの試験', '仕様一覧と変更履歴', '仕様への貢献']
    ],
    menu: ['言語を切り替える', 'このページの目次', 'メニュー', '先頭に戻る', '本文へ移動', '前のページ', '次のページ'],
    look: ['外観', 'ライトモードに切り替える', 'ダークモードに切り替える'],
    missing: ['ページが見つかりません', '仕様一覧からお探しの章を確認できます。', 'ホームに戻る'],
    search: ['ドキュメントを検索', '詳細を表示', '消去', '戻る', '該当する結果がありません', '選択', 'Enter', '移動', '上', '下', '閉じる', 'Esc']
  },
  ko: {
    nav: ['홈', '카드 사용법', '작성 가이드', '명세 목록', 'ZIP 받기'],
    sections: [
      ['캐릭터 만들기', '다섯 단계로 시작하기', '캐릭터 카드(.chr)와 월드 카드(.wld)', '작성 가이드', '캐릭터 연기 요건'],
      ['세계관과 앱 동작', '파일 형식', '공유 세계와 인물별 경험', '월드북 검색', '응답 생성 과정', '에이전트 모드'],
      ['검증과 배포', '적합성 시험', '공유 세계 시험', '에이전트 시험', '명세 목록과 변경 이력', '기여하기']
    ],
    menu: ['언어 변경', '이 페이지의 목차', '메뉴', '맨 위로', '본문으로 이동', '이전 글', '다음 글'],
    look: ['화면 설정', '밝은 테마로 전환', '어두운 테마로 전환'],
    missing: ['페이지를 찾을 수 없습니다', '명세 목록에서 원하는 항목을 찾아보세요.', '홈으로 돌아가기'],
    search: ['문서 검색', '상세 내용 표시', '지우기', '뒤로', '검색 결과가 없습니다', '선택', 'Enter', '이동', '위', '아래', '닫기', 'Esc']
  }
}

function theme(key: Locale): DefaultTheme.Config {
  const { nav, sections, menu, look, missing } = labels[key]
  const { prefix } = languages[key]
  return {
    nav: [
      ...['', 'cards', 'authoring', 'REFERENCE'].map((slug, i) => ({ text: nav[i], link: prefix + slug })),
      { text: nav[4], link: '/download/castleaf.zip', target: '_self' }
    ],
    sidebar: pages.map((slugs, i) => ({
      text: sections[i][0],
      items: slugs.map((slug, j) => ({ text: sections[i][j + 1], link: prefix + slug }))
    })),
    langMenuLabel: menu[0], outline: { level: [2, 3], label: menu[1] },
    sidebarMenuLabel: menu[2], returnToTopLabel: menu[3], skipToContentLabel: menu[4],
    docFooter: { prev: menu[5], next: menu[6] },
    darkModeSwitchLabel: look[0], lightModeSwitchTitle: look[1], darkModeSwitchTitle: look[2],
    notFound: { title: missing[0], quote: missing[1], linkLabel: missing[2], linkText: missing[2] }
  }
}

export const locales = Object.fromEntries(keys.map(key => {
  const { label, lang, prefix, description } = languages[key]
  return [key, { label, lang, link: prefix, description, themeConfig: theme(key) }]
}))

export const searchLocales = Object.fromEntries(keys.map(key => {
  const [buttonText, displayDetails, resetButtonTitle, backButtonTitle, noResultsText, selectText,
    selectKeyAriaLabel, navigateText, navigateUpKeyAriaLabel, navigateDownKeyAriaLabel,
    closeText, closeKeyAriaLabel] = labels[key].search
  return [key, { translations: {
    button: { buttonText, buttonAriaLabel: buttonText },
    modal: { displayDetails, resetButtonTitle, backButtonTitle, noResultsText, footer: {
      selectText, selectKeyAriaLabel, navigateText, navigateUpKeyAriaLabel,
      navigateDownKeyAriaLabel, closeText, closeKeyAriaLabel
    } }
  } }]
}))
