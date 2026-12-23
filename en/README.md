<p align="center">
  <img src="../public/atlas.svg" width="174" alt="CastLeaf" />
</p>

<h1 align="center">CastLeaf · Character cards and worldbooks</h1>

<p align="center"><strong>Characters make choices from their values and speak from their own experience.</strong></p>

<p align="center">
  <a href="https://castleaf.pudding.ing/en/">Read online</a> ·
  <a href="https://github.com/HePudding/castleaf/releases/tag/v1.0.0-rc.6">Downloads</a> ·
  <a href="https://castleaf.pudding.ing/README">简体中文</a> ·
  <a href="https://castleaf.pudding.ing/ja/README">日本語</a> ·
  <a href="https://castleaf.pudding.ing/ko/README">한국어</a>
</p>

CastLeaf is an open specification for AI roleplay. Write the world once, give each character a perspective, and let the application select what that character can know and share before each reply.

Imagine two people working at the same theater. One sees a woman waiting at the foot of the stairs. The other hears two knocks through the wall and learns who was waiting from a letter later. Both can eventually tell you what happened. Only one can say she saw it.

## Try it

Import either ZIP in an application that supports CastLeaf card pairs. Both examples use the same world, with different characters. The sample text is in Chinese.

| Download | Ask | Look for |
| --- | --- | --- |
| [Cen and the harbor](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/cen.zip) | What do you do on the night shift at the old dock? | Cen keeps the stairs lit until the last person has made it down safely. |
| [Qiao and the harbor](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/qiao.zip) | Could you see who was waiting from the projection booth? | Qiao distinguishes what she heard that night from what she read later. |

Each ZIP contains one `.chr` and one `.wld`. Open <a href="../examples/cards/cen.chr" download>cen.chr</a>, <a href="../examples/cards/qiao.chr" download>qiao.chr</a> or <a href="../examples/cards/harbor.wld" download>harbor.wld</a> in a text editor to inspect the UTF-8 JSON. The full source archive is for authors and developers.

## Write a character

1. **Give them a choice.** What do they care about? When two things they value conflict, what do they give up first? Put that choice and a short dialogue sample in the character card. [Writing guide](authoring.md)
2. **Write down ordinary life.** A world card holds the shared rules, cast and events. If people light lamps with a glow from their hands, keep that fact in every turn. [Worldbook layers](resolution.md)
3. **Separate perspectives.** Record an event once. Distinguish what each person witnessed, heard secondhand or inferred. Specify who may hear each detail. [Shared worlds](shared-world.md)
4. **Bind the pair.** Pin the world ID and revision in the character card and identify the character in the world's cast. A story identity for the human participant is optional. [File structure](cards.md)
5. **Ask twice.** Change the speaker or move from a private conversation to a group. Check both what the character chooses to say and what they leave out. [Roleplay requirements](performance.md)

Keep fictional relationships separate from real chat history and personal memories. Changing a card leaves past conversations intact.

## Build an integration

The baseline requires one text generation model. Filter by speaker and audience first, then select scene rules and relevant details. Retrieve original passages when exact evidence matters. Vector search, rerankers and separate decision models are optional.

- [Card pairs](cards.md) and [JSON Schema](../cards.schema.json) cover portable character and world files. See also the [authoring package](format.md).
- [Worldbooks](shared-world.md), [retrieval](resolution.md) and [runtime behavior](runtime.md) explain how to prepare a turn.
- The optional [Agent module](agent.md) offers three modes. **Chat** produces text only. **Immersive mode** follows the character’s skills and willingness. **Work mode** uses the application’s capabilities with a light touch of the character’s voice. An application must check real permissions separately. [Skill profile example](../examples/harbor-agent.json)
- [Conformance](conformance.md), [shared-world cases](shared-conformance.md) and [Agent cases](agent-conformance.md) describe what to test.

## Acknowledgments

We thank the developers, maintainers and card authors behind these projects.

- The [TavernAI](https://github.com/TavernAI/TavernAI) and [SillyTavern](https://github.com/SillyTavern/SillyTavern) communities showed us how a few lines of [example dialogue](https://docs.sillytavern.app/usage/core-concepts/characterdesign/) can establish a voice. [World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) inspired the distinction between everyday knowledge and details that only matter in a particular scene.
- [Character Card V2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md) and [V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md) informed our card fields. The [authoring guide](authoring.md) explains how to bring over greetings, dialogue and lore by hand.
- *Stella Sora* scatters clues across chapters, side stories and item descriptions. Reading the [story archive](https://stellasora-archive.pages.dev/), we kept asking who witnessed an event and who only heard about it later. This is why the world card holds the event and character cards hold personal accounts. All examples here are original.
- [DS Bot](https://github.com/Fei-Craft/DS-Bot) is the foundation of Vita, where we tried the [Agent module](agent.md) in practice. It separates what a character is willing to do, what the application can do and what the user has authorized.

For retrieval and evaluation we drew on [CONQRR](https://aclanthology.org/2022.emnlp-main.679/) for follow-up questions, [TimeChara](https://aclanthology.org/2024.findings-acl.197/) for what a character could know at a given moment, and [RAGChecker](https://arxiv.org/abs/2408.08067) for distinguishing missing evidence from mistakes in the answer.

## Work locally

Use Node.js 22 or 24 from the repository root.

```sh
npm ci
npm test
npm run dev
```

`npm test` checks the structure and bindings of the examples and compares the translated sections. Assess character performance separately. Run `npm run build` to build the site and `npm run pack:zip` to generate source and sample archives.

The normative text is in Chinese. [Report an issue](https://github.com/HePudding/castleaf/issues) or [contribute a change](CONTRIBUTING.md) with a small example you can share publicly.

**Specification 1.0.0-rc.6 (release candidate)** · File format 1.0 · [Reference and changes](REFERENCE.md) · [MIT license](https://github.com/HePudding/castleaf/blob/main/LICENSE)
