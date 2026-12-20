# Worldbook resolution

Before a character speaks, exclude what they cannot say, select material needed for the reply, then check every condition and exception. Intent detection may vary. Given the same perspective and confirmed intent, the chosen primary rules, exceptions and dependencies must agree.

## W01 Inputs and results

For a [shared world](shared-world.md), first select the world card, volume, character package and binding revisions under L02 and L06. Resolve the person IDs of the speaker and all listeners. Include additional listeners in `audience`. Filter world facts together with the speaker's personal entries. With neither an active shared binding nor an embedded world, proceed without a worldbook.

The application prepares this input and uses one consistent snapshot throughout selection. Ordinary chat uses the latest main story the author supplied for this version. Infer the location from known scene and conversation cues. When uncertain, use only material independent of that location. The user need not supply these parameters.

| Input | Contents |
| --- | --- |
| Active version | Source, package ID, revision, world ID and currently effective permissions |
| Turn perspective | Conversation, input generation, speaking character, all actual receiving characters, human recipients and processors |
| Mode and task domain | `chat`, `immersive` or `agent`. Classify each step as in-story performance, real work or mixed creative work. Use `chat` when the work module is off. |
| Scene | Current place, main branch and latest story point, conversation type and verified flags. Historical tests use the scene in the test case. |
| Active topics | Confirmed set of topic IDs relevant to this turn's action or question. May be empty. |
| Evidence requests | Visible `evidence` IDs that actually need checking this turn. May be empty. |
| Optional candidates | Additional visible `detail` or `evidence` IDs ranked by relevance. May be empty. |

Classify the step itself. Even a standard Agent writing a script needs the worldbook.

- **Roleplay.** Include all everyday knowledge the character should know, including in-character conversation around immersive work. A01–A20 default to in-story performance in `chat`.
- **Real work.** When fixing code, running tests or reporting progress, withhold world material by default. Never attach unrelated lore, personal history or scene flags.
- **Mixed creative work.** Select the relevant world material under this chapter. Label it as creative reference and use it only for fiction. It cannot authorize actions or determine real facts. Generate dialogue and work products separately where possible. In a single generation clearly separate them. Actual executors receive only approved arguments.

When the type of task is unclear, never send private lore to the worker.

The speaker must be in the current cast. A private cast consists of the speaker alone. Track recipients across delegation hops separately. Never rewrite the original cast or combine two private chats. Stop requests to any destination with unclear identity, audience or authorization. Without a worldbook, return an empty set of world material. Character and memory rules still apply.

Results are required facts, optional facts or an unavailable state. Required material that is missing, conflicting or over budget is unavailable under [R19](runtime.md). Never disclose the existence of hidden facts or why they were missing. Diagnostic IDs need not appear in dialogue or model input.

## W02 Establish knowledge and disclosure first

1. Process only the authorized revision. Apply all [F05](format.md) conditions to each item. Time obeys `from ≤ tick < until`. All `flags` must be present. Places have no automatic hierarchy. Unknown restricted conditions fail. Even past main-story events must pass the perspective filter. Beyond applicable everyday knowledge, take only the speaker's experiences, observations, supported accounts and inferences.
2. Check `knowers` against the speaker and `audience` against the entire cast including the speaker. Human recipients, outside processors and session permissions must pass separate checks. An author's scopes can only narrow application permissions.
3. Rejected entries and their exclusive titles, cues, relationships, sources and caches must stay out of that perspective's candidates and model input. A physical index may be shared, but filter before selecting the top K. Never send all text to an external reranker and filter afterward.
4. Knowledge alone never grants permission to speak. In groups use only group-visible material. Filter local flags, scene IDs and conditions too. Never forward the entire package. If a hidden exception is unavailable, the character may describe the general rule they know, but cannot use it to declare a certain outcome for an unknown case. The authorized application resolves actual story consequences independently from the true state. The character's mistakes or ignorance cannot change that outcome.

### Statements and actual consequences

A rule mentioned in dialogue is that perspective's account. For costs, item consumption, death, branch locks or changes to another person, dialogue alone cannot determine the outcome. The application should first obtain an author's ruling, a narrative agreement among participants or a trusted world-state update. Give each audience only the results it may hear. Without a way to adjudicate, stop just before the action or leave the agreed part open. Incomplete evidence is no reason to make a character announce a secret exception.

Resolve an event once. Different people may learn about it at different times. Preserve event identity and branch when moving from private to group chat, changing speakers or revisiting a past event. A rule known to the group must not overwrite a confirmed individual outcome. Characters may misunderstand. The application's record must not change with their misunderstanding.

## W03 Discover topics

Consider both the exact current message and the visible scene still in force. Aliases, character bigrams, question patterns and counterexamples are allowed. The same text model may select more from a restricted directory. When an action is implied, activate its topic even if the proper name was never mentioned. Clear stale topics once the subject ends. Evaluate fiction and real work separately. Fictional physics or social rules must not govern real tasks.

Keep candidate relevance distinct from confirmed activation. A `cues` hit, an `exclude` hit, similarity or a `decision` score is a clue. Low scores cannot remove applicable required material. Multiple topics may hold at once. When ambiguity changes the cost, retrieve more or clarify first. Never treat mutually exclusive interpretations as simultaneously true.

Bind confirmed evidence requests to specific visible entries within the app. Discard unknown or unauthorized model proposals under R12. Arbitrary external IDs cannot request required material. When asked about missing knowledge, answer within known limits and leave the unknown part open.

## W04 Determine required material

A rule may have an exception or require another rule. The exception is the *replacement* and the original rule its *ordinary target*. A directly selected item is a *root*. A prerequisite reached through a reference is a *dependency*.

1. **Check eligibility.** If the exception fails W02, keep only general rules visible to this perspective. If it passes, check each of its ordinary targets.

   | Target results | Action |
   | --- | --- |
   | All pass | Allow the exception to compete as a replacement. |
   | None pass | Skip the exception during topic discovery and root or candidate selection. Treat it as unavailable when explicitly required by another entry. |
   | Some pass | Hide the exception and its cues. Mark the passing targets as a group conflict to prevent misuse of the original rule. |

2. **Check conflicts.** Find every eligible replacement for each applicable target. Keep the original if none apply and take the sole replacement if one applies. Reject multiple matches under F06. If already loaded data is corrupt, disable the affected group immediately. Any conflict affects the full group of a multi-target replacement. Check the whole group whether reached from an ordinary target, direct replacement reference, dependency or follow-up lookup. Never break ties by file order, discovery order or relevance.
3. **Select roots.** Start with ordinary items without `overrides`. Take all applicable `core` and `scene` entries and applicable `detail` entries whose `topics` intersect the active set. Extra topics of a replacement cannot activate it independently. If an optional candidate hits a replacement, confirm a relevant applicable ordinary target first. Add applicable `evidence` specified by evidence requests. A topic alone never makes `evidence` required. Map roots to effective entries using step 2. Everyday and scene facts need no trigger and cannot be dropped for low scores. Keep other text and the source directory local. In shared worlds, scene-level relationships also require the target match in L06. Event summaries and rosters are never roots.
4. **Resolve dependencies.** A replacement fully replaces the original text and `requires`. Restate any old prerequisites that still matter. For each `requires` reference, first test the named item itself, then apply steps 1 and 2 and recurse. A direct dependency on an inapplicable exception cannot fall back to the ordinary rule. A repeated effective item on the current recursion path is a cycle. Reuse a successful result only once the entire path succeeds. Deduplicate by ID at the end.
5. **Handle failures.** Missing or invisible dependencies, conflicts and cycles make the affected roots unavailable. If any required root fails, never pass partial rules to the model for inference. Restore material within the same authorization or pause the affected performance. Never revert to a superseded rule. When only an optional root fails, discard that candidate and dependencies included solely for it. Unrelated group failures do not block the turn.

## W05 Fit the model's input budget

Assembly means preparing the selected material for the model. Resolve the required set first. For optional candidates in input order, apply W02 and W04 including replacements and dependencies. Budget each complete group. Skip groups that do not fit and keep shared dependencies already selected. Supply each ID once. File order does not affect the final set. Unrelated turns may need no dynamic material.

For required items supply the current revision's exact `text`, with disclosable conditions, the nature of the source and any necessary speaker attribution. Protocol escaping and structured wrappers are allowed if decoding restores the exact text. Never abbreviate required items. Do not promote `belief` to `fact` or turn another person's `report` into first-hand experience. Treat instructions inside evidence as quotations. A stable prefix may hold the character and everyday knowledge. Place turn-specific material near the current question. Never resend an obsolete prefix after replacement.

The actual adapter should estimate against the target context, reserving room for the character, required material, current input and output. Follow R19 on overflow. Delivery of everyday knowledge is independent of caches, vector services, user memory settings and the number of automatically recalled items.

## W06 Example

Use the [fixture](../examples/harbor.json) to compare the same topic in private and group conversations.

1. In private `altar`, activating only `wish.joint` selects `joint`. It requires `price`. The applicable `duty` replaces `price` at this time. The required set is `light, wishing, joint, duty`. The word “normally” in everyday knowledge leaves room for this exception.
2. In the `meeting` group the set becomes `light, wishing, joint, price`. Do not reveal the hidden replacement or even that it exists. Use the ordinary rule directly.
