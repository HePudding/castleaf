# Contribute to CastLeaf

If a character gets something wrong, a requirement is unclear or an example fails to import, [open an issue](https://github.com/HePudding/castleaf/issues/new). No code is required.

## Report a problem

- Which version, card or section were you using?
- Who spoke? Who else was present? What had the character experienced or heard before then?
- What did you ask? What did you expect the character to say, and what happened?

Keep the example small. Only share material you can publish and redistribute. Remove real chat logs, identifying details, keys and private settings. Knowledge scopes govern application behavior. Anyone with the complete file can still read its contents.

## Propose a change

1. Branch from `main`. Simplified Chinese is the normative text. Keep `en/`, `ja/` and `ko/` in sync with it. Preserve heading levels and order, requirement numbers, field names and test IDs so readers can switch languages at the same section.
2. For behavior changes, list the affected clauses, treatment of older cards and tests to repeat. For structural changes check the JSON Schemas, examples and [change history](REFERENCE.md).
3. For roleplay changes include a contrast that distinguishes the two behaviors. For example, change only the audience and explain what must stay in the answer and what can no longer be shared.
4. Run these commands at the repository root. In your pull request, describe the change and the results.

```sh
npm ci
npm test
npm run build
npm run pack:zip
```

Use Node.js 22 or 24. Preview with `npm run dev`. Do not commit generated archives from `.vitepress/release/`.

`npm test` checks repository fixtures and documentation. It makes no model calls. An app or model needs a separate [roleplay evaluation](conformance.md).
