<script setup lang="ts">
import { version } from '../../package.json'
const chapters = [
  ['写一张角色卡', '从动机、取舍和说话习惯开始。', '/authoring'],
  ['整理一个世界', '多人共用设定，各自保留经历。', '/shared-world'],
  ['让角色帮忙工作', '按任务选择聊天、沉浸或标准模式。', '/agent']
]
</script>

<template>
  <main class="world">
    <section class="intro">
      <div class="copy">
        <p class="edition">AI 角色扮演开放规范 <span aria-hidden="true">/</span> {{ version }}</p>
        <h1>角色卡<span>与</span>世界书</h1>
        <p class="lede">让 AI 像故事里的人一样说话、做选择。<br>写清角色在乎什么，经历过什么，还有哪些事不知道。</p>
        <div class="actions">
          <a class="primary" href="/README">五步入门
            <svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
          </a>
          <a href="/download/castleaf.zip" download>
            <svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
            下载完整项目
          </a>
        </div>
        <p class="file-info">ZIP 包含规范、示例、测试数据和文档站源码。<br>
          <a href="/cards">角色卡 .chr 和世界卡 .wld 怎么一起用？</a>
        </p>
      </div>
      <img class="atlas" src="/atlas.svg" alt="" width="560" height="440" fetchpriority="high">
    </section>
    <nav class="chapters" aria-label="常用章节">
      <a v-for="([title, detail, link], i) in chapters" :key="link" :href="link">
        <span class="no">0{{ i+1 }}</span>
        <div><h2>{{ title }}</h2><p>{{ detail }}</p></div>
        <svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
      </a>
    </nav>
    <footer>
      <span>CastLeaf</span>
      <a href="/REFERENCE">全部规范与版本记录 <span>↗</span></a>
    </footer>
  </main>
</template>
