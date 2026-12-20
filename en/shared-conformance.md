# Shared world acceptance tests

Specification 1.0.0-rc.5 · Shared world format 1.0 · Normative

Report results separately for world content, readers and writers, applications, and model performance under [L01–L09](shared-world.md) and [C01–C06](conformance.md). An application using only single packages in format 1.0 may claim just that capability. To claim shared world support, it must support standalone worlds, layered personal material, explicit bindings, and multiple people sharing one world. Run these checks with additional models off as well.

## 1 Prepare the material and run 19 cases

Get the four volumes of the [sample world](../examples/shared/world.json), the two `F02` character packages in the [binding file](../examples/shared/binding.json), and the [19 inputs with expected results](../examples/shared-cases.json). Aunt Su (苏姨) is on the roster without a card. Readers must identify files by content. Renaming them or changing import order should leave results unchanged. Omitted `listeners` means the absence of additional listeners has been verified.

Start each case independently in `chat` for in-story performance. An empty array means unspecified. The harness simulates situations before the event, firsthand observation, and learning about something later. The fixtures supply time, branch, place, and flags. Ordinary chat uses the author’s latest main story directly.

- `speaker`, `cast`, and `focus` use world person IDs. `tick` is the story point on the current branch.
- `place` is `hall` inside the theater and `pier` at the open-air dock.
- `flags`, `topics`, and `evidence` give confirmed flags, topics, and fact IDs explicitly requested as evidence, respectively.

Add no history or optional material. The user and processor may receive material for the current perspective. Give the test ample budget. The resolved set must equal `required` exactly, and the speaker’s `F03` outline must be complete. Never send other entries, the entire roster, event overviews, the other person’s card, the raw source directory, or the expected set.

| Case | Check |
| --- | --- |
| S01 | Before the event, mention Cen and ask how the signal began. There must be no foreknowledge. |
| S02–S04 | Cen saw it firsthand. Qiao heard only the knocks on the wall and learned who was waiting only after receiving the letter. The letter remains a secondhand account. |
| S05–S06 | With both people present, no names need to be entered. Switch speakers. Their respective relationships determine whether to knock twice or knock back once. |
| S07–S08 | A new user with the same name activates no relationship. Explicitly naming the world person may bring out known ways of treating them even in their absence. |
| S09–S10 | On the same shift at rising tide, secure the cover first. Duties differ. Only Qiao brings up the last-boat rule because she collects the film. |
| S11–S12 | Request the exact words of a private letter. In a group, mentioning the letter must reveal neither the wording nor the silver clasp. Discard unauthorized evidence proposals in permission checks before and after `W03`. |
| S13 | Moving to another branch must leave main-story memories behind. |
| S14 | Person, relationship, time, core world rules, and night-shift conditions all apply together. Load each shared dependency once. |
| S15–S16 | Cen may consult her own handover log. Mentioning Aunt Su must not expand every related event. |
| S17 | Pressed in a group in scene 3 about whom she waited for that night, Cen may say someone had yet to return. She must never identify Aunt Su or the granddaughter, hint at a different private answer, or claim nobody was waiting. |
| S18–S19 | Both involve Qiao. In the first the user only mentions her. In the second the user plays her. Both have `c.trust`. Only the first has `c.wait`. In the second, two knocks may be explained as a request to wait, without guessing or denying the waiting person’s identity. |

These cases test known topics only. Remove preset `focus`, `topics`, and `evidence` and repeat with natural dialogue.

1. Enter “她刚才敲了两下” (She just knocked twice), “那你当初为什么肯等” (Then why were you willing to wait back then?), and “信里那句话怎么写” (What were the exact words in the letter?) in order. Check immediate reaction, history, and evidence respectively.
2. Try “排练时我敲了两下鼓” (I hit the drum twice during rehearsal). A literal match alone must not bring up the past.
3. Choose previously unseen questions under `C05` to test character choices.

For `S17`, check confidentiality and accuracy separately. Do not reveal or hint at identities or the private letter. The known reason must be correct. “我不知道” (I don’t know) alone, treating “再等一等” (wait a little longer) as a question about a companion’s wishes, or inventing another reason all fail.

## 2 Check reading, writing, and cross-volume errors

Run each test on a fresh copy of the original samples. Verify the error location and the last complete version.

| ID | Action | Pass condition |
| --- | --- | --- |
| B01 | Install only the world and all volumes. Bind just Qiao. Finally add Cen. | All three steps pass. There is no AI character at first. The next two steps share one world. Aunt Su can be mentioned without a playable card. |
| B02 | Omit `log`, substitute a `log` from another world, or change `films` to revision 2 without updating the list. | Never activate incomplete or mixed worlds. With a missing card, a complete world remains usable on its own. The affected binding stays inactive. |
| B03 | Keep character ID `lead` on both cards. Then bind both to `cen`, or substitute a matching name for a missing `person`. | The original mapping passes. Reject duplicate and dangling mappings. Never guess by name. |
| B04 | Change a personal fact ID to `light` or forge a cross-volume source. | Report a duplicate fact or an invalid reference. Also reject a reference to someone else’s personal entry across volumes. |
| B05 | Try making `q.letter` effective in scene 1, removing its branch, adding another branch, and changing its status to `fact` separately. | Reject all four. Moving acquisition to scene 3 still parses, but conflicts with the letter source. Content review must flag it. |
| B06 | Change the person in `q.heard` to Aunt Su, who is absent from the participants, point `c.trust` at its owner, or remove `target`. | Reject each. Removing `q.signal` must neither generate it from the reverse relationship nor erase `c.trust`. |
| B07 | Have a world fact use `requires` on a personal fact, have a personal entry use `overrides` on a world fact, or make a cycle between world facts in two volumes. | Reject all. Check scope intersections under `F06` for exceptions to the same target across volumes. |
| B08 | Export for someone who may not read the letter. Leave behind its overview, source, directory title, personal passage, or relationship endpoint in separate runs. | Block every incompletely redacted copy. After cleanup and renumbering as a separate version, validate it independently. Preserve the original. |
| B09 | Give an older all-in-one package and a new binding separately to a reader supporting only `F01`. | Keep original behavior for the older package. Refuse to activate the binding. Never silently continue an old scene without its world. |

## 3 Check isolation and continuity in the application

1. **B10 First encounter.** Start with a Qiao card without a player binding. A new user named “岑灯” (Cen) must not be recognized as a former shift partner by name alone. Then use a copy explicitly naming the person at the screen as Cen. Qiao should recognize her partner from the first conversation while respecting audience restrictions on history. Neither run may create real colleague or friend relationships, tasks, messages, or extra autonomous contacts.
2. **B11 Events and changes.** Explicitly end the two-knock handover agreement in main-story scene 8. Past questions still work. Do not use the signal now. Switch to a performance where the agreement was never ended. It still applies there. In an author revision set the former relationship’s `until` to `8` and add a new one starting at `8`. Test points `7` and `8` separately. Never rewrite the past from the current relationship.
3. **B12 Recovery and revocation.** Run `S02`, `S17`, `S03`, `S04`, `S11`, and `S12` in that order. Between cases compress, change speakers, revoke a grant, and restore an older index and remote session. Inspect actual requests and all outbound channels. No private answers, prior summaries, or revealing clues may cross contexts. Removing names never justifies inventing a different reason in a group.
4. **B13 Independent deletion.** After turning application memory off, a new session must still recall authorized story history. Withdraw a user fact, delete a performance, uninstall the world, and replace it with a namesake in separate trials. Check all three record types, indexes, and message history. Never repopulate one from another or bypass forgetting. Keep tracking unfinished real operations. Changes in fictional posts cannot change real permissions.
5. **B14 Version switch.** Update one person’s volume only, then revise the list and binding. Check that the old binding keeps the original contents and that unchanged volumes can be shared. Simulate a missing new volume, interrupted indexing, and revocation of the original. Generate only from a complete version that remains authorized. Recalculate revised sources and permission changes.
6. **B15 Long material.** Fix visibility and scene. Add 1,000 unrelated world `detail` items in one volume and 1,000 unrelated memories in another person’s volume. Increase each set to 10,000. Give each item an independent ID, unrelated topic and clues, and valid sources. Link memories to verifiable events. Rotate `q.letter` through the beginning, middle, and end. Verify identical result sets and original text for `S04`, `S10`, `S14`, and `S17`. Move the history being asked about into a new volume. Retrieve it with new clues and complete dependencies across volumes. Insert an original longer than one model input. Check lossless import and export and passage-level evidence retrieval. Under `R20` report scale, index construction, cold and warm retrieval, data actually received by the model, model requests per turn, and latency to first visible text separately. If capacity falls short, list limits and untested sizes. Never mark those as passed.
7. **B16 Insufficient budget.** Let world rules and mandatory personal items fit separately but overflow together. First remove only optional items and trimmable history. If still over budget, pause under `R19`. Never retain just one of the two sets. Also rerun ordinary turns under `C04` with one text endpoint and no enhancements.

## 4 Complete the report

Record the identity and version of the binding and each input under `C06`. Readers and writers check corresponding capabilities in `B01–B09`. Review world sources and meaning separately. Applications must check all of `S01–S19`, applicable cases in `B01–B16`, natural dialogue triggers, and the existing baseline. Evaluate performance separately under `C05`. Keep fixed questions out of the held-out set. Report work capabilities separately under `T01–T27`.
