<p align="center">
  <img src="../public/atlas.svg" width="174" alt="CastLeaf" />
</p>

<h1 align="center">CastLeaf · 캐릭터 카드와 월드북</h1>

<p align="center"><strong>인물의 가치관에 따라 선택하고, 자신이 겪은 일에 근거해 말하는 AI를 만드세요.</strong></p>

<p align="center">
  <a href="https://castleaf.pudding.ing/ko/">온라인 문서</a> ·
  <a href="https://github.com/HePudding/castleaf/releases/tag/v1.0.0-rc.6">출시 후보 1.0.0-rc.6</a> ·
  <a href="https://castleaf.pudding.ing/README">简体中文</a> ·
  <a href="https://castleaf.pudding.ing/en/README">English</a> ·
  <a href="https://castleaf.pudding.ing/ja/README">日本語</a>
</p>

CastLeaf는 AI 역할극을 위한 공개 명세입니다. 세계의 일상과 지나간 사건은 **월드 카드(`.wld`)** 한 장에 기록합니다. 인물마다 **캐릭터 카드(`.chr`)** 한 장을 만들어 성격과 말투, 개인적인 경험을 적습니다.

어느 날 밤 조명 기사는 계단 아래에서 손녀를 기다리는 사람을 보았습니다. 영사 기사는 벽 너머로 가볍게 두드리는 소리를 두 번 들었을 뿐입니다. 나중에 편지를 읽고 사정을 알게 됐습니다. 이제 두 사람 모두 무슨 일이 있었는지 알지만, **“내 눈으로 봤어”라고 말할 수 있는 사람은 조명 기사뿐입니다.**

## 카드 한 쌍 써 보기

CastLeaf의 두 카드 형식을 지원하는 앱에서 아래 ZIP 중 하나를 가져오세요. 각 파일에는 서로 다른 캐릭터 카드 한 장과 동일한 월드 카드 한 장이 들어 있습니다. 예시 데이터는 중국어로 작성했습니다.

| 다운로드 | 이렇게 물어보세요 | 확인할 점 |
| --- | --- | --- |
| [천덩과 등불항](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/cen.zip) | 옛 선착장에서 야간 근무할 때 무슨 일을 해? | 자신의 임무를 설명하고 마지막 사람이 계단을 안전하게 내려갈 때까지 조명을 켜 둡니다. |
| [차오예와 등불항](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/qiao.zip) | 영사실에서 계단 아래에 있는 사람이 보였어? | 그날 밤 들은 소리와 나중에 편지로 알게 된 사실을 구분합니다. |

<a href="../examples/cards/cen.chr" download>cen.chr</a>, <a href="../examples/cards/qiao.chr" download>qiao.chr</a>, <a href="../examples/cards/harbor.wld" download>harbor.wld</a>는 모두 UTF-8 JSON 파일이라 텍스트 편집기로 열고 고칠 수 있습니다. 전체 소스 ZIP은 문서를 읽거나 개발할 때 쓰세요. 캐릭터를 가져올 때는 위 표의 작은 ZIP을 쓰면 됩니다.

## 다섯 단계로 내 캐릭터 만들기

1. **선택을 적습니다.** 두 가지 소중한 것이 충돌할 때 무엇부터 양보할까요? 캐릭터 카드에 원하는 것과 선택을 적고 짧은 대화로 말투를 보여 주세요. [작성 가이드](authoring.md)
2. **세계의 일상을 정합니다.** 현실의 상식과 혼동하기 쉬운 규칙부터 월드 카드에 적으세요. 손바닥의 미광으로 등불을 켜는 세상이라면 매번 이 사실을 모델에 알려 줍니다. [월드북의 계층](resolution.md)
3. **경험을 인물별로 나눕니다.** 사건은 세계에 기록합니다. 누가 직접 보았고, 누가 전해 들었으며, 누가 짐작만 하는지 개인별로 적습니다. 사적으로만 나눌 이야기도 구분하세요. [공유 세계와 인물별 경험](shared-world.md)
4. **두 카드를 연결합니다.** 캐릭터 카드에 세계 ID와 개정 번호를 넣고, 명부에서 누구에 해당하는지 지정합니다. 화면 앞의 사람과 이미 아는 사이였다면 그 사람의 배역도 적으세요. [파일 구성과 포장](cards.md)
5. **조건을 바꿔 다시 묻습니다.** 개인 대화를 단체 대화로 옮기거나 다른 당사자에게 물어보세요. 알 수 없는 사실을 말하지 않는지, 어려운 선택 앞에서도 그 인물다운지 살핍니다. [연기 요건](performance.md)

작품 속 과거와 사용자가 앱에서 실제로 나눈 대화는 따로 보관합니다. 카드를 바꿔도 이전 대화는 그대로 남습니다.

## 채팅 앱이나 에이전트에 적용하기

기본 동작에는 **텍스트 생성 모델 하나**면 충분합니다. 앱이 먼저 화자와 청자에 따라 자료를 거르고, 장소와 주제에 맞는 세부 사항을 더합니다. 원문을 물어보면 출처를 확인합니다. 긴 월드북은 로컬에 둘 수 있습니다. 벡터 검색, 재순위 모델, 의사 결정 전용 모델은 선택 사항입니다.

| 하려는 일 | 관련 문서 |
| --- | --- |
| 두 카드 읽기와 쓰기 | [카드 형식](cards.md) · [JSON Schema](../cards.schema.json) · [창작 패키지](format.md) |
| 매번 모델에 줄 자료 고르기 | [지식 범위와 검색](resolution.md) · [실행 요건](runtime.md) |
| 실제 작업 맡기기 | [에이전트 모듈](agent.md) · [기술 예시](../examples/harbor-agent.json) |
| 호환성 확인하기 | [기본 시험](conformance.md) · [공유 세계 시험](shared-conformance.md) · [에이전트 시험](agent-conformance.md) |

대화 전용 모드에서는 메시지만 보냅니다. 에이전트 모듈을 켜면 **몰입 모드**에서는 캐릭터의 능력과 의사에 따라 일을 맡습니다. **작업 모드**에서는 캐릭터의 말투를 유지하면서 앱의 실제 기능으로 작업합니다. 두 모드 모두 현실에 영향을 미치는 작업에는 사용자의 허가가 필요합니다.

## 감사의 글과 참고 자료

프로젝트를 만들고 유지해 온 개발자와 카드 창작자 여러분께 감사드립니다.

- [TavernAI](https://github.com/TavernAI/TavernAI)와 [SillyTavern](https://github.com/SillyTavern/SillyTavern) 커뮤니티는 짧은 [대화 예시](https://docs.sillytavern.app/usage/core-concepts/characterdesign/)만으로도 인물의 말투를 살릴 수 있다는 점을 보여 주었습니다. [World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)에서 일상의 상식과 특정 장면에서만 필요한 세부 정보를 나누는 아이디어를 얻었습니다.
- 카드 항목은 [Character Card V2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md)와 [V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)를 참고했습니다. 첫인사와 대화 예시, 세계관을 직접 옮기는 방법은 [작성 가이드](authoring.md)에 있습니다.
- 《스텔라 소라》의 [스토리 아카이브](https://stellasora-archive.pages.dev/)에서 본편과 외전, 아이템 설명에 흩어진 단서를 읽을 때마다 누가 직접 겪었고 누가 뒤늦게 들었는지 되짚어 보게 됐습니다. 사건은 월드 카드에, 경험은 캐릭터 카드에 담는 이유입니다. 이 저장소에는 직접 창작한 예시만 실었습니다.
- [DS Bot](https://github.com/Fei-Craft/DS-Bot)을 바탕으로 만든 Vita에서 [에이전트 모듈](agent.md)을 시험했습니다. 캐릭터가 원하는 일, 앱이 할 수 있는 일, 사용자가 허락한 일을 각각 확인합니다.

앞말이 생략된 후속 질문에는 [CONQRR](https://aclanthology.org/2022.emnlp-main.679/), 특정 시점에 인물이 알 수 있는 정보의 평가에는 [TimeChara](https://aclanthology.org/2024.findings-acl.197/), 검색 누락과 답변 오류를 구분하는 데는 [RAGChecker](https://arxiv.org/abs/2408.08067)를 참고했습니다.

## 로컬에서 보기와 기여하기

Node.js 22 또는 24를 설치하고 저장소 루트에서 실행하세요.

```sh
npm ci
npm test
npm run dev
```

`npm test`는 예시 구조와 카드 연결을 검사합니다. 캐릭터 연기는 따로 시험해야 합니다. `npm run build`로 사이트를 빌드하고 `npm run pack:zip`으로 소스와 두 예시 ZIP을 만듭니다.

명세의 기준이 되는 원문은 중국어 간체입니다. [문제 제보](https://github.com/HePudding/castleaf/issues)나 [수정 제안](CONTRIBUTING.md)에는 인물이 아는 것과 현장에 있던 사람, 기대한 답변을 담은 공개 가능한 최소 예시를 곁들여 주세요.

**명세 1.0.0-rc.6(출시 후보)** · 파일 형식 1.0 · [명세 목록과 변경 이력](REFERENCE.md) · [MIT 라이선스](https://github.com/HePudding/castleaf/blob/main/LICENSE)
