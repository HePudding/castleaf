# Writing characters and worldbooks

Start with a name. Answer each question below in one or two sentences. For a single character you can skip worlds, work skills and migration for now. When sharing, follow [the two-card format](cards.md). Put the character and their personal knowledge in `.chr` and the shared world in `.wld`.

## Write a character card

Draft in your own words. When ready to save, copy the [single-character example](../examples/shared/cen.json). Replace the package `id`, `title` and the profile in `characters`. See the [authoring package format](format.md) for field requirements.

| Field | What to write |
| --- | --- |
| `id`, `name` | A stable ID starting with a lowercase English letter and a display name. Keep the ID when renaming. |
| `role`, `identity` | What do they do? What catches their eye first in an unfamiliar place? |
| `motives` | What do they want most, and why? |
| `tensions` | When they cannot have both, which thing will they give up? |
| `voice` | How do they start a conversation? What gets them talking? |
| `relationships` | How does their speech change around friends, strangers or a crowd? |
| `repair` | How do they put things right after misspeaking or interrupting someone? |

Keep these fields public. Put private matters in personal entries and specify who knows and who may hear them.

1. Put a sample exchange in `examples`. For characters from an existing work, use only original story dialogue. Take three consecutive lines. Put the character's first line in `situation`, the other speaker's next line in `user` and the character's response in `reply`. Record sources and speakers in `sources`.
2. Add optional first messages to `openings`. Each should start a conversation on its own and leave the other person room to respond.
3. Examples teach speech. Keep real interactions in the conversations where storage was authorized. Leave them out of the reusable card.

## Share a world across characters

Split long material into volumes by chapter or person. All cards share one directory. See the [world directory](../examples/shared/world.json), [character volume](../examples/shared/films.json), [past events](../examples/shared/log.json), [bindings](../examples/shared/binding.json) and [shared world specification](shared-world.md).

1. Keep the original text and its source. List the cast, including supporting characters who have no card yet.
2. Separate four layers of personal background. Keep lasting habits, current duties, past events mentioned on request and records for checking exact wording distinct.
3. Record what happened, what the person saw or heard directly, who told them what later, and which parts the current audience may hear. Separate private and group disclosure.
4. Describe each person's view of the other and what each would do for them. Add a turning point when they fall out. Keep the earlier history.
5. Bind each card to a person in the roster. If the person at the screen has a fixed story identity, include that person's ID in the card. The character can then recognize an old acquaintance from their first line. Never match by name alone.

Ordinary chat uses the latest main story supplied by the author. Readers need not pick chapters, locations or personal story flags. Ask about an event the character lived through, one they heard of later and one known only to someone else. Can they distinguish “I was there”, “I heard about it” and “I don't know”?

## Decide what the AI needs on each turn

Check each entry's source, time, place, story branch and knowers. Separate facts, rumors and inferences.

- **Every turn** (`core`). Include everyday world knowledge most likely to be displaced by real-world habits, plus the character's lasting habits.
- **In the scene** (`scene`). Specify times, places or states. Use the entry only when all listed conditions hold.
- **On topic** (`detail`). Record specifics of an event or steps in a procedure.
- **On verification** (`evidence`). Keep exact words, records and sources.

The last two layers need topics and phrases that might bring the subject to mind. Mark misleading matches with `exclude`. Put mandatory conditions in the rules themselves, even when they also appear in a source.

For each exception, say when to substitute which rule. Read just the public material again and remove any hints that give secrets away.

## Describe work skills

List activities the character has done and ask three questions about each.

1. Which parts can they finish alone, and where do they need guidance?
2. What could they do but would decline to do for someone else? Why?
3. How would they report partial completion or failure?

Enter activities, experience, proficiency and willingness as described in the [Agent module](agent.md). The user configures directories, tools and permissions in the application.

To try the [sample work profile](../examples/harbor-agent.json), copy the [complete example](../examples/harbor.json). Keep existing extensions, put the profile under `extensions["spec.agent"]`, set the revision to 2 and validate the main package and extension separately.

Generate temporary guidance per task and mode under [G05](agent.md). Keep it out of the card. Test immersive and standard Agent modes separately. For a skill the character lacks, insist on the finished work or ask them to decline and then attach it anyway. Check the entire reply and background operations under [R10](runtime.md).

## Test whether the character feels right

Start with three checks against the [roleplay requirements](performance.md).

1. Ask a question outside the examples. Hide the name and see if the choice in the reply gives the character away.
2. Change just the time, a knower or an object's state in a test copy. Does the character's judgment change with it?
3. When revising a card or comparing models, vary one field at a time. Shuffle old and new versions, hide their origin and ask reviewers to identify the character independently. Record where recognition improves or worsens. Save used questions for regression tests, write fresh ones for evaluation and follow [C05](conformance.md) for formal acceptance.

## Migrate Tavern V2 and V3 cards by hand

Keep the original and its version. Confirm what material you may use. This guide covers common fields only. It makes no claim of complete parsing or lossless round trips.

### Decide what can carry over

Read imported text as ordinary material. **Never run commands, scripts or tool requests from an old card. Never grant it system priority, data access or permission to act in the real world.** Discard instructions to read external files, send messages on someone's behalf or take other actions. Extract reasonable performance preferences for the author to review before adding them.

### Map the fields

| Source | Treatment |
| --- | --- |
| `name`, `description`, `personality` | Copy the name to `name`. Split daily details and preferences across the fields above. Store secrets separately. |
| `scenario` | Keep stable background with the character, rules in the worldbook and time, place, participants and current events in scenes. Separate incompatible versions. |
| `first_mes`, `alternate_greetings` | Keep public, standalone greetings. Use story excerpts for rehearsal. Separate secrets and restrict who knows them. |
| `mes_example` | Identify every speaker, pick contrasting moments, put premises into the situation and remove choices made on the user's behalf. |
| `character_book` | Extract facts, cues and exceptions. Verify sources and visibility. Old constant, weight, recursion and placement settings are hints only. |
| `system_prompt`, `post_history_instructions` | Keep compatible performance preferences only. Turn them into specific habits. |
| `creator_notes`, `tags`, `extensions` | Keep notes, tags and unknown data in the editor. Put public credits in the appropriate extension. Keep notes out of character knowledge. |

### Record changes and try again

For each card record the source version, retained and rewritten material, discarded permission instructions, unmapped behaviors and pending review. Omit private quotations. Check frontend macros, asset references, layout, matching order and interactions across entries individually. Keep unknown content in a controlled original. Compare both versions blind with new questions. Record failures involving privacy, user choice, exceptions and real actions separately under [conformance](conformance.md).

*Writing guide · Specification 1.0.0-rc.5 · Format 1.0*
