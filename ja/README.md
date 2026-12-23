<p align="center">
  <img src="../public/atlas.svg" width="174" alt="CastLeaf" />
</p>

<h1 align="center">CastLeaf · キャラクターカードとワールドブック</h1>

<p align="center"><strong>その人が大切にするものから選択が生まれ、その人の経験から言葉が生まれる。</strong></p>

<p align="center">
  <a href="https://castleaf.pudding.ing/ja/">オンラインで読む</a> ·
  <a href="https://github.com/HePudding/castleaf/releases/tag/v1.0.0-rc.6">リリース候補版 1.0.0-rc.6</a> ·
  <a href="https://castleaf.pudding.ing/README">简体中文</a> ·
  <a href="https://castleaf.pudding.ing/en/README">English</a> ·
  <a href="https://castleaf.pudding.ing/ko/README">한국어</a>
</p>

CastLeaf は AI ロールプレイのオープン仕様です。世界の日常や過去の出来事を 1 枚の**ワールドカード**（`.wld`）にまとめ、性格や口調、本人が経験したことを人物ごとの**キャラクターカード**（`.chr`）に書きます。

ある夜、照明係は階段の下で孫娘を待つ人を見かけました。映写係には壁越しに 2 回、軽くたたく音が聞こえただけです。後日、映写係も手紙で事情を知りました。二人とも何があったかは知っていますが、**「この目で見た」と言えるのは照明係だけです。**

## カードを試してみる

2 枚組の形式に対応するアプリで、どちらかの ZIP を読み込んでください。キャラクターは別々で、世界は共通です。作例の本文は中国語です。

| ダウンロード | 質問の例 | 確認すること |
| --- | --- | --- |
| [岑灯と灯港](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/cen.zip) | 古い船着き場での夜勤は、何を担当しているの？ | 自分の役目を説明し、最後の一人が足元を確かめて降りるまで明かりを残す。 |
| [乔野と灯港](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/qiao.zip) | 映写室から階段の下の人が見えたの？ | その晩聞いた音と、後で手紙を読んで知ったことを区別する。 |

<a href="../examples/cards/cen.chr" download>cen.chr</a>、<a href="../examples/cards/qiao.chr" download>qiao.chr</a>、<a href="../examples/cards/harbor.wld" download>harbor.wld</a> はどれも UTF-8 の JSON です。テキストエディターで開いて編集できます。仕様全体の ZIP は閲覧・開発用です。キャラクターを読み込むときは表の小さな ZIP を使ってください。

## 5 ステップで自分のキャラクターを書く

1. **選択を書く。** 大切なものが二つあって、どちらかを諦めるとしたら？　その答えと、口調が伝わる短い会話をキャラクターカードに書きます。[執筆ガイド](authoring.md)
2. **世界の日常を決める。** 現実の常識と取り違えやすいことからワールドカードに書きます。手のひらの光で明かりをともす世界なら、その習慣は毎ターン伝えます。[ワールドブックの階層](resolution.md)
3. **経験を人物ごとに分ける。** 出来事は世界に記録します。目撃した人、伝え聞いた人、推測しているだけの人を区別し、内緒の話は誰とならできるかを書きます。[共有世界と人物の経験](shared-world.md)
4. **カードを結び付ける。** キャラクターカードに世界の ID と改訂番号、名簿上の人物を指定します。画面の向こうの相手を以前から知っている設定なら、その人の役も指定します。[ファイル構成と梱包](cards.md)
5. **条件を変えてもう一度聞く。** 二人きりの会話をグループに変えたり、別の当事者に尋ねたりします。知るはずのない細部まで話していないか、迷ったときもその人らしいかを見ます。[演じ方の要件](performance.md)

物語の過去と、アプリでユーザーと交わした会話は分けて保存します。カードを替えても、以前の会話はそのまま残せます。

## チャットアプリやエージェントに組み込む

基本動作に必要なのは**文章を生成できるモデル一つ**です。アプリはまず話者と聞き手に応じて資料を絞り、場所や話題に合わせて細部を補います。原文を尋ねられたら出典に当たります。長い資料は手元に置けます。ベクトル検索、再ランキング、判断専用モデルは任意です。

| 目的 | 読むところ |
| --- | --- |
| カードを読み書きする | [2 枚組の形式](cards.md) · [JSON Schema](../cards.schema.json) · [制作パッケージ](format.md) |
| モデルに渡す資料を決める | [知識の範囲と検索](resolution.md) · [実行時の要件](runtime.md) |
| 実際の仕事を依頼する | [エージェント機能](agent.md) · [技能の例](../examples/harbor-agent.json) |
| 互換性を調べる | [基本試験](conformance.md) · [共有世界](shared-conformance.md) · [エージェント](agent-conformance.md) |

会話ではメッセージだけを返します。任意のエージェント機能を使うと、**没入モード**では本人の技能と意思で仕事を引き受け、**作業モード**ではその人物の口調を残しつつアプリの能力を使えます。現実に影響する操作には、どちらもユーザーの許可が必要です。

## 謝辞と参考資料

開発者、保守担当者、カードを書いてきた皆さんに感謝します。

- [TavernAI](https://github.com/TavernAI/TavernAI) と [SillyTavern](https://github.com/SillyTavern/SillyTavern) のコミュニティは、数行の[会話例](https://docs.sillytavern.app/usage/core-concepts/characterdesign/)で口調を伝える方法を示してくれました。[World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) からは、毎日必要な常識と場面に応じて必要になる細部を分ける発想を得ました。
- カードの項目は [Character Card V2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md) と [V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md) を参考にしました。冒頭のあいさつ、会話例、世界設定を手作業で移す方法は[執筆ガイド](authoring.md)にあります。
- 『ステラソラ』の[シナリオアーカイブ](https://stellasora-archive.pages.dev/)で物語やアイテムの説明を読み比べるたび、誰がその場にいて、誰が後から聞いたのかが気になりました。出来事を世界に、体験を個人に記録する理由です。ここで配布する作例はすべてオリジナルです。
- [DS Bot](https://github.com/Fei-Craft/DS-Bot) を基にした Vita で、[エージェント機能](agent.md)を試しました。本人の意思、アプリの能力、ユーザーの許可をそれぞれ確認します。

省略を含む追問には [CONQRR](https://aclanthology.org/2022.emnlp-main.679/)、ある時点での人物の知識には [TimeChara](https://aclanthology.org/2024.findings-acl.197/)、検索漏れと回答の誤りの切り分けには [RAGChecker](https://arxiv.org/abs/2408.08067) を参考にしました。

## 手元でのプレビューと貢献

Node.js 22 または 24 を使い、リポジトリのルートで実行します。

```sh
npm ci
npm test
npm run dev
```

`npm test` は作例の構造と組み合わせを確認します。演技は別途試してください。`npm run build` でサイトを構築し、`npm run pack:zip` でソースと 2 種類の作例を ZIP にします。

仕様の原文は簡体字中国語です。[問題の報告](https://github.com/HePudding/castleaf/issues)や[修正の提案](CONTRIBUTING.md)には、人物の知識、同席者、期待する応答が分かる公開可能な最小の例を添えてください。

**仕様 1.0.0-rc.6（リリース候補版）** · ファイル形式 1.0 · [仕様一覧と変更履歴](REFERENCE.md) · [MIT ライセンス](https://github.com/HePudding/castleaf/blob/main/LICENSE)
