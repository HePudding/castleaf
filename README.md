<p align="center">
  <img src="./public/atlas.svg" width="174" alt="CastLeaf" />
</p>

<h1 align="center">CastLeaf · 角色卡与世界书</h1>

<p align="center"><strong>让 AI 按角色的性格做选择，按角色的经历说话。</strong></p>

<p align="center">
  <a href="https://castleaf.pudding.ing/">在线阅读</a> ·
  <a href="https://github.com/HePudding/castleaf/releases/tag/v1.0.0-rc.5">下载候选版 1.0.0-rc.5</a> ·
  <a href="https://castleaf.pudding.ing/en/README">English</a> ·
  <a href="https://castleaf.pudding.ing/ja/README">日本語</a> ·
  <a href="https://castleaf.pudding.ing/ko/README">한국어</a>
</p>

CastLeaf 是一套开放的 AI 角色扮演规范。用一张**世界卡**（`.wld`）写下世界的日常和过去发生的事，再为每个人写一张**角色卡**（`.chr`），记录性格、说话方式和亲身经历。

同一晚，灯光师看见有人在台阶下等孙女，放映员隔着墙只听见两下轻敲。后来，放映员从信里知道了原委。两人都知道发生了什么，**只有灯光师能说「我亲眼看见了」。**

## 先试一对卡

在支持 CastLeaf 双卡格式的应用里，选下面任意一个 ZIP 导入。每个 ZIP 都含一张角色卡和同一份世界卡。

| 下载 | 可以这样问 | 看看角色能否做到 |
| --- | --- | --- |
| [岑灯 + 灯港世界卡](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.5/cen.zip) | 在旧船坞值晚班，你负责什么？ | 说出自己的值班职责，知道最后一个人走稳有多重要。 |
| [乔野 + 灯港世界卡](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.5/qiao.zip) | 你从放映室看见台阶下的人了吗？ | 分清那晚听到的声音和后来读到的信。 |

只想看文件？直接打开 <a href="./examples/cards/cen.chr" download>cen.chr</a>、<a href="./examples/cards/qiao.chr" download>qiao.chr</a> 和 <a href="./examples/cards/harbor.wld" download>harbor.wld</a>。两种文件都是 UTF-8 JSON，用文本编辑器就能改。整套规范的源码 ZIP 用于阅读和开发，导入角色请选上表的小包。

## 写自己的角色，分五步

1. **写一个选择。** 在角色卡 `.chr` 里写清楚这个人想要什么。两件在乎的事撞在一起，哪一件会先让步？再用一小段对话表现说话习惯。[创作手册](authoring.md)
2. **写这个世界的日常。** 在世界卡 `.wld` 里先写最容易被现实常识带偏的事。比如当地人用掌心的微光点灯。这样的规则每轮都要带上。[世界书怎么分层](resolution.md)
3. **把经历分给当事人。** 事件记在世界里。谁亲眼见过、谁听了转述、谁只是在猜，分别记到对应的人物条目里。再写清哪些事只能私下说。[共享世界与人物经历](shared-world.md)
4. **配好两张卡。** 角色卡指向世界的编号和修订号，再指明自己是名册里的谁。如果故事里早已认识屏幕前的人，也要写清对方的身份。[文件结构与打包方法](cards.md)
5. **换个条件再问一次。** 把私聊换成群聊，或换另一个当事人来回答。观察角色有没有说出不该知道的细节，遇到两难时是否仍像自己。[角色表演要求](performance.md)

故事里早已发生的往事，与用户在应用中真正聊过的内容分开保存。换一张卡，无需改写过去的聊天。

## 接入聊天应用或 Agent

只接入**一个能生成文字的模型**就可以实现基础流程。应用先按人物和听众筛选资料，再按地点和话题补充细节。追问原话时才查出处。长篇世界书可以留在本地，向量库、重排模型和专用决策模型都可选。

| 想做什么 | 从这里开始 |
| --- | --- |
| 读写角色卡和世界卡 | [双卡格式](cards.md) · [JSON Schema](cards.schema.json) · [完整创作包](format.md) |
| 决定每轮给模型看什么 | [知情范围与检索](resolution.md) · [运行时要求](runtime.md) |
| 让角色处理真实任务 | [Agent 工作模块](agent.md) · [技能示例](examples/harbor-agent.json) |
| 检查实现是否兼容 | [基础验收](conformance.md) · [共享世界验收](shared-conformance.md) · [工作模式验收](agent-conformance.md) |

纯聊天只回复消息。启用可选的工作模块后，**沉浸模式**按角色的能力和意愿接任务，**工作模式**按应用的实际能力办事，保留人物口吻。两种模式都需要用户授权才能执行现实操作。

## 致敬与参考

感谢这些项目的作者、维护者和写卡的创作者们。

- [TavernAI](https://github.com/TavernAI/TavernAI) 和 [SillyTavern](https://github.com/SillyTavern/SillyTavern) 的社区让我们看到，几句[示范对白](https://docs.sillytavern.app/usage/core-concepts/characterdesign/)就能写出一个人的口吻。[World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) 启发我们把每天都用得到的常识和聊到才需要的细节分开。
- [Character Card V2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md) 和 [V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md) 是我们设计角色卡字段时的参考。想把旧卡的开场白、对白和世界书带过来，可以看[手动迁移指南](authoring.md)。
- 《星塔旅人》的线索散落在主线、支线和物品描述里。翻阅[星塔旅人剧情档案](https://stellasora-archive.pages.dev/)时，我们常常要追问，谁亲历了这件事，谁后来才听说？这正是世界卡记录事件、角色卡记录个人经历的原因。仓库仅包含原创示例。
- [DS Bot](https://github.com/Fei-Craft/DS-Bot) 为维塔提供了基础。在维塔里试用 [Agent 工作模块](agent.md)时，我们把三个问题分开处理。角色愿意做什么？应用能做什么？用户授权了什么？

检索和评测还参考了 [CONQRR](https://aclanthology.org/2022.emnlp-main.679/)、[TimeChara](https://aclanthology.org/2024.findings-acl.197/) 和 [RAGChecker](https://arxiv.org/abs/2408.08067)。它们分别帮助我们处理省略了前文的追问、检查角色当时能知道什么，以及分辨究竟是没找到资料，还是找到了却答错了。

## 本地预览与贡献

使用 Node.js 22 或 24，在仓库根目录执行以下命令即可预览。

```sh
npm ci
npm test
npm run dev
```

`npm test` 检查随仓示例的结构和配对关系。角色表现需要另行试演。用 `npm run build` 构建文档站，用 `npm run pack:zip` 生成源码包和两份可导入的示例包。

欢迎[提交问题](https://github.com/HePudding/castleaf/issues)或[参与修订](CONTRIBUTING.md)。反馈时写明角色知道什么、现场有谁、你预期它怎么回应。请使用可公开的最小示例。

**规范 1.0.0-rc.5（候选版）** · 文件格式 1.0 · [规范索引与版本记录](REFERENCE.md) · [MIT 许可证](https://github.com/HePudding/castleaf/blob/main/LICENSE)
