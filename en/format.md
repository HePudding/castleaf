# Authoring package format 1.0

A package can contain characters, a worldbook or both. To distribute characters and worlds separately as `.chr` and `.wld`, see [card pairs](cards.md). Import must leave actual private chats, existing memories, conversation events, tool permissions and provider settings unchanged.

## F01 Write and validate files

Save the package as JSON text. Authors can start with F02. Readers and writers must follow these rules.

- Each package is one UTF-8 JSON object. Write it without a BOM. Reject comments, duplicate keys, unpaired surrogates, non-finite numbers and trailing commas. Keys and enum values are case-sensitive. Detect and reject duplicate keys before any overwrite. File and directory names play no part in identity.
- The [schema](../package.schema.json) uses JSON Schema 2020-12. Custom validators must enforce the same structure and check the references, scopes, versions and relationships in this chapter.
- If any base check fails, the entire package must stay inactive. Report the category and location as a JSON Pointer, e.g. `reference /world/facts/2/sources/0`. Keep the prior version intact. Separately revoked permissions expire immediately.
- After base validation, validate each supported extension separately. Extension errors do not change the base result. Apply F08 to activation and updates.
- Fields marked **?** are optional. Reject undefined fields and explicit null except for values within `extensions`. Omit optional lists when the corresponding restriction or material is absent. Do not substitute empty arrays.
- Text is a string with at least one non-whitespace character. Preserve spelling, line breaks and language. Normalized search copies must not overwrite the original. String arrays cannot contain duplicates. Object array order in the content is significant.
- IDs must match `^[a-z][a-z0-9._-]{0,63}$`. Never derive them from names, translations or array indices. Within an array, objects of the same kind must have unique IDs. Characters, sources, facts and scenes have separate namespaces. Resolve references within the matching category in the same package. Topics, places, branches and flags are defined on first use of an ID. There is no implied hierarchy or wildcard support.
- Revisions and time points are integers from 1 through 9007199254740991. Compare times only within one story branch.

## F02 Package fields

The first five fields are required. Supply characters, world or both.

| Field | Type | Purpose and rules |
| --- | --- | --- |
| format | String | Fixed at `1.0`. The document revision and data format are versioned separately. |
| id | ID | Stable package identity. Isolate imports by installation source. A same-ID package from elsewhere cannot inherit local trust. |
| revision | Positive integer | Increase for each published change. Check the expected previous revision before updating. |
| language | Text | Primary language tag such as `zh-CN`. Dialogue may mix languages. |
| title | Text | Title for authors and readers. |
| characters? | Character array | At least one of characters or world is required. |
| world? | World object | Requires sources when present. |
| sources? | Source array | Directory of references for checking the setting. |
| scenes? | Scene array | Requires both world and characters. |
| extensions? | Object | Optional, ignorable material. See F08. |

A standalone character package and a world-only package can each be validated separately. A world-only package has no characters to reference and must omit `knowers` and `audience`. When combining characters and a world, authors must make bindings explicit, resolve ID collisions and validate the whole combination. Applications must never merge characters by name.

Use [shared worlds 1.0](shared-world.md) to share one world across independent cards, reference supporting characters without cards or store personal experiences in volumes. It reuses the character and fact structures here and adds a roster and cross-volume references. The preceding world-only restriction applies to single packages. In shared worlds, knowers, audience and event participants refer to roster members linked to package characters by bindings.

## F03 Character fields

All fields except `id`, `examples` and `openings` are text. First-person descriptions, excerpts and author notes are all valid. Field order does not affect performance.

| Field | What to supply |
| --- | --- |
| id / name / role | Stable ID, display name and short role. The role affects performance only and grants no system privileges. |
| identity | Background, the details they notice and who they are now. |
| motives / tensions | What they want and what cost makes them hesitate. |
| voice | Speech rhythm, emotional expression and habitual gestures. |
| relationships | Initial relationships and boundaries. Separate the character's views from facts confirmed by the other person. |
| repair | Common mistakes and how they make amends. |
| examples | Array of dialogue samples. Each has three text fields, `situation` for context, `user` for the other speaker and `reply` for the character's response. Use only original story lines for characters from an existing work. Credit the source in `sources`. |
| openings? | Text array of possible greetings. Choose at most one per new scene. |

Treat all character fields as public. Keep secrets, future experiences and private-only relationships out of these fields and greetings. Encode background known to a few people as restricted facts. Examples never create conversation events. A greeting joins the conversation only once selected and sent.

## F04 Worldbook fields

`world` contains the world `id`, `name` and a nonempty `facts` array.

Each fact contains one assertion whose applicability can be decided independently. Make conditions and exceptions easy for authors to locate and explicit in the words sent to the model.

| Field | Type or values | Purpose and rules |
| --- | --- | --- |
| id / text | ID / Text | A stable fact ID across revisions and a self-contained statement. |
| layer | core, scene, detail, evidence | Everyday knowledge, scene information, fine points of a mechanism or supporting material for verification. |
| status | fact, report, belief | Established setting, attributed account, or opinion or rumor. For the last two, retain the source and uncertainty in text. |
| sources | Source ID array | At least one reference. Several sources can support one claim. |
| topics? | Topic ID array | Intent labels such as `wish.joint`. Required for detail and evidence. |
| cues? | Text array | Proper names, aliases, typical phrases or implied actions. Required for detail and evidence. |
| exclude? | Text array | Counterexamples for finding candidates only. Forbidden for core and scene. |
| requires? | Fact ID array | Prerequisites that must hold and be included with this fact. |
| overrides? | Fact ID array | Ordinary rules replaced when this fact applies. Check under F06. |
| scope? | Scope object | Required for scene, optional elsewhere. Absence means no additional restrictions within the package. |

Use `cues` for interpretation and retrieval only. Never run them as regular expressions, scripts, templates or commands. Do not automatically turn original passages, cues or counterexamples into instructions for the character.

## F05 Scopes, scenes and sources

A `scope` must specify at least one item below. All specified conditions must hold. In ordinary chat use the latest main story in the author's current version. The application checks time, branch, place and flags without user configuration. Without trustworthy evidence the condition fails. See [worldbook resolution](resolution.md).

| Field | How to evaluate |
| --- | --- |
| places / branches / channels | Current place, branch and conversation type must belong to their respective lists. channels permits only private and group. |
| from / until | Inclusive start, exclusive end. When both are set, from must be less than until. Omit either for an open bound. Without branches, apply the interval independently to each branch. |
| flags | All listed flags must hold, e.g. `tide.high`. The application confirms them. Chat text alone cannot set them. |
| knowers | The speaker must be among the listed character IDs. Knowledge does not imply first-hand experience. |
| audience | All roleplayed characters who can receive this utterance, including the speaker, must form a subset of the list. The app separately controls access for the real user and other human participants. |

**Scenes.** Provide `id`, `title`, place ID `place`, branch ID `branch`, story time `tick`, conversation type `channel`, present character IDs `cast`, initial context text `situation` and optional flag IDs `flags`. A private scene has one character. A group scene has one or more. A scene supplies an optional starting state. Before activation the application must verify actual participants and permissions. Include only material that may be shared in that setting in the initial context.

**Sources.** Provide `id`, `title`, location text `locator` and optional original `excerpt`. A locator should lead back to a specific version, chapter, branch, line or author's setting entry. Authors may use their own entry IDs for original settings. Locators do not trigger network or file access by default. The directory is for review. Create a separate scoped evidence entry for any excerpt visible to a character.

## F06 References, exceptions and disclosure

1. All references must resolve. cast, knowers and audience reference characters, sources references sources, and requires and overrides reference facts. No self-reference.
2. requires must form a directed acyclic graph. Following dependencies must never lead back to the starting entry. Required dependencies must not point to evidence. Write conditions needed at any time as separate facts. Check each dependency's scope independently. Dependencies cannot widen knowledge.
3. Only scoped core, scene or detail entries with status fact may override an ordinary fact in the same layer. Evidence cannot declare overrides. The replacement must state the whole new rule and carry every topic of the replaced rule. Qualify an overridable rule with “normally” or “under the ordinary rule”. A target cannot itself declare overrides. No chains. A replacement cannot depend directly or indirectly on a fact it overrides.
4. Several exceptions may target the same ordinary rule, but they must never apply simultaneously. At import check every pair, even when the current user cannot access the rules.

   - Combine the scopes of both exceptions and all ordinary targets they override. Find the conditions that can be satisfied together. Treat absent dimensions as unconstrained.
   - Intersect place, branch and channel lists separately. Take the largest lower time bound and smallest upper bound. Choose a speaker from the intersection of all knowers and audience lists. A group may contain a single character.
   - Flags only require listed states to hold. Multiple flags may be true together. Never assume two flags are mutually exclusive.
   - If every dimension admits a value, reject the entire package. Report conflict at the overrides path of the later exception in the array. Authors can use disjoint branches, places or intervals to remove the overlap.

5. Process every ordinary target of an exception as one group. For partially visible targets follow W04. Splitting by visibility is recommended. If substitution creates a dynamic dependency cycle, isolate it only in affected perspectives under W04. A cycle in one perspective cannot justify rejecting an originally acyclic package.
6. A reference does not publish its target. Public text, aliases, openings and source locators must not reveal restricted targets. Authors must check combinations that leak secrets even if each item is safe alone. Changes limited to IDs, labels, confidence or applicable time also count as content revisions.

### Prepare a redacted copy for readers with less access

1. Rebuild the package for the reader's allowed scope. Choose characters, scenes and facts, then check references and dependencies. For incomplete dependencies remove the whole group or have the author approve a public rewrite. Never just delete requires.
2. Keep only redistributable sources that remaining facts still reference. Check titles, locators and excerpts of shared sources individually. For restricted content provide an independent public locator or omit related facts.
3. Review openings, examples, scene flags, topics, IDs, notes and extensions. Omit unreviewed unknown extensions by default.
4. Explain the omissions, save the copy with a distinct package ID and retain the complete original. Recheck F01–F08 and the entire output.

The controlled editing original may keep unreferenced material. A content review is still mandatory before distribution.

## F07 Reimports, upgrades and retired IDs

- Within one installation source, importing identical data with the same package ID and revision again should have no side effects. Ignore object key order in comparisons. Preserve array order and exact text.
- When ID and revision match but content differs, report a version conflict.
- An older revision must not replace a newer one automatically. Require an explicit restore request. Current authorization still applies after restoration.
- Validate a higher revision fully, then switch atomically to avoid partial state.
- Within one installation source, authors must never reassign a deleted ID to another person or fact. Keep minimal ID records from observed revisions and check reuse. A fresh installation lacking history must claim only the revision range checked. Older references retain their original package ID and revision.
- Reject activation of unsupported format versions. Keeping the original read-only is allowed.

## F08 Extensions and work support

`extensions` is a nonempty object. Use reverse-domain keys such as `org.example.editor`. Values may be any JSON data. A conforming performance must remain possible with every extension ignored. Unknown extensions must never run, enter prompts or affect permissions. Editors and exporters must preserve their values. If lossless preservation is impossible, warn first and save a separate copy. Never store real credentials or private chats in extensions.

`spec.agent` is reserved for the optional [Agent module](agent.md). Base-only apps preserve it as unknown. To enable it, validate structure and references under the [Agent schema](../agent.schema.json) and G04. On failure report the path within the extension, preserve its original value and prohibit activation of that extension in the new version.

**Updates after extension validation fails**

- If work support was active, abort the update by default and retain the authorized old version intact. Only if the user explicitly chooses chat only may the app switch atomically to the new base. Keep a visible indication that work is disabled.
- On first import or if work was previously off, the app may enable just the base after a clear notice.
- Once the new base is active, never carry over old skills or switch to a broader mode. Ignoring this key must never expand real permissions.
