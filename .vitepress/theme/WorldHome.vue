<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { version } from '../../package.json'

const home = {
  root: {
    edition: 'AI 角色扮演开放规范', heading: ['角色卡', '与', '世界书'],
    intro: '让 AI 像故事里的人一样说话、做选择。',
    detail: '写清角色在乎什么，经历过什么，还有哪些事不知道。',
    start: '五步入门', download: '下载完整项目',
    archive: 'ZIP 包含四语文档、示例、测试数据和文档站源码。',
    cards: '角色卡 .chr 和世界卡 .wld 怎么一起用？',
    sections: '常用章节', reference: '全部规范与版本记录',
    chapters: [
      ['写一张角色卡', '从动机、取舍和说话习惯开始。'],
      ['整理一个世界', '多人共用设定，各自保留经历。'],
      ['让角色帮忙工作', '按任务选择聊天、沉浸或工作模式。']
    ]
  },
  en: {
    edition: 'Open specification for AI roleplay', heading: ['Character cards', ' & ', 'worldbooks'],
    intro: 'Give each character a voice and a reason to act.',
    detail: 'Write down what they care about, what they have lived through and what they have yet to learn.',
    start: 'Start in five steps', download: 'Get the ZIP',
    archive: 'Includes the docs in four languages, examples, test data and site source.',
    cards: 'Using .chr and .wld cards together',
    sections: 'Popular chapters', reference: 'Specification and changes',
    chapters: [
      ['Write a character', 'Start with motives, choices and speech.'],
      ['Build a world', 'Share the setting. Give each person their own history.'],
      ['Put a character to work', 'Choose chat, immersive mode or Agent mode.']
    ]
  },
  ja: {
    edition: 'AI ロールプレイのオープン仕様', heading: ['キャラクターカード', 'と', 'ワールドブック'],
    intro: '物語の中のその人らしい言葉と選択を、AI に。',
    detail: '何を大切にし、何を経験し、何をまだ知らないのかを書き分けます。',
    start: '5 ステップで始める', download: 'ZIP を入手',
    archive: '4 言語の文書、作例、テストデータ、サイトのソースを収録。',
    cards: '2 枚のカード（.chr と .wld）の使い方',
    sections: '主な章', reference: '仕様一覧と変更履歴',
    chapters: [
      ['キャラクターを書く', '動機、迷ったときの選択、口調を決めます。'],
      ['世界を組み立てる', '世界の設定を共有し、経験は人物ごとに記録します。'],
      ['仕事を頼む', '会話、没入モード、作業モードを使い分けます。']
    ]
  },
  ko: {
    edition: 'AI 역할극 공개 명세', heading: ['캐릭터 카드', '와 ', '월드북'],
    intro: 'AI가 이야기 속 인물답게 말하고 선택하도록 해 보세요.',
    detail: '무엇을 소중히 여기고 어떤 일을 겪었는지, 아직 모르는 것은 무엇인지 적어 보세요.',
    start: '다섯 단계로 시작', download: 'ZIP 받기',
    archive: '네 언어로 된 문서와 예시, 시험 데이터, 사이트 소스가 들어 있습니다.',
    cards: '캐릭터 카드(.chr)와 월드 카드(.wld)를 어떻게 함께 쓰나요?',
    sections: '주요 문서', reference: '명세 목록과 변경 이력',
    chapters: [
      ['캐릭터 쓰기', '동기와 선택, 말버릇부터 정해 보세요.'],
      ['세계관 만들기', '세계는 공유하고 경험은 인물마다 따로 적어요.'],
      ['캐릭터에게 일 맡기기', '대화, 몰입 모드, 작업 모드 중에서 고르세요.']
    ]
  }
}
const { localeIndex } = useData()
const t = computed(() => home[localeIndex.value as keyof typeof home] ?? home.root)
const prefix = computed(() => localeIndex.value === 'root' ? '/' : '/' + localeIndex.value + '/')
const chapters = ['authoring', 'shared-world', 'agent']
</script>

<template>
  <main class="world">
    <section class="intro">
      <div class="copy">
        <p class="edition">{{ t.edition }} <span>{{ version }}</span></p>
        <h1>{{ t.heading[0] }}<wbr><span>{{ t.heading[1] }}</span>{{ t.heading[2] }}</h1>
        <p class="lede">{{ t.intro }}<br>{{ t.detail }}</p>
        <div class="actions">
          <a class="primary" :href="prefix + 'README'">{{ t.start }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
          </a>
          <a href="/download/castleaf.zip" download>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
            {{ t.download }}
          </a>
        </div>
        <p class="file-info">{{ t.archive }}<br>
          <a :href="prefix + 'cards'">{{ t.cards }}</a>
        </p>
      </div>
      <img class="atlas" src="/atlas.svg" alt="" width="560" height="440" fetchpriority="high">
    </section>
    <nav class="chapters" :aria-label="t.sections">
      <a v-for="([title, detail], i) in t.chapters" :key="chapters[i]" :href="prefix + chapters[i]">
        <span class="no">0{{ i+1 }}</span>
        <div><h2>{{ title }}</h2><p>{{ detail }}</p></div>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
      </a>
    </nav>
    <footer>
      <span>CastLeaf</span>
      <a :href="prefix + 'REFERENCE'">{{ t.reference }} <span aria-hidden="true">↗</span></a>
    </footer>
  </main>
</template>
