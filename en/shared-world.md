# Shared worlds and layers of character knowledge

Specification 1.0.0-rc.5 · Shared world format 1.0 · Normative L01–L09

A short character card can stand on its own. If several characters share a setting or have extensive personal histories, save the world separately. Divide it into volumes by person, place, period, or chapter. Match each card to a person in the world. For each turn, the application draws only on material that person can use.

The table below describes how to organize your source material. For delivery you can put the character and their own knowledge in a `.chr` file and shared material in a `.wld` file. See [Character cards and world cards](cards.md).

## L01 Prepare the world card, volumes, character cards, and binding

| File | Contents | Sample data |
| --- | --- | --- |
| World card `world` | Title `title`, primary language `language`, roster `people`, and list of volumes `volumes` | [Directory](../examples/shared/world.json) |
| Volume `volume` | Parent world ID `world`, title `title`, and at least one of `sources`, `facts`, `events`, and `entries` | [Everyday knowledge](../examples/shared/streets.json), [events](../examples/shared/log.json), [personal volume 1](../examples/shared/lamps.json), [personal volume 2](../examples/shared/films.json) |
| Standalone character card | An F02 package containing `characters` with no embedded `world` or `scenes`. Valid extensions may remain. | [Card 1](../examples/shared/cen.json), [card 2](../examples/shared/qiao.json) |
| Binding `binding` | `world` identifies the world and revision. `roles` matches each card to a person. | [Binding table](../examples/shared/binding.json) |

The world card and all its listed volumes form the complete world. Volumes may refer to one another and share sources. You can install, review, and search the world before binding cards to selected people.

The format puts no limit on total length or the number of volumes, people, events, or personal experiences. Save original chapters in `sources[].excerpt`, preserving the source and wording of individual passages. For use in performance, write short entries that stand on their own. Mark material that exists only in the originals as “Archived, not yet available for performance.”

Applications must publish separate limits for file size, disk space, indexing, validation, and a single model input. Show them as early as possible before import. When a limit is exceeded, identify the volume and limit. Never truncate originals or activate only the first part.

World cards, volumes, and bindings all carry `kind`, `format: "1.0"`, a stable `id`, and a revision number `revision`. Identify them by `kind` and `format` together. The [shared schema](../shared.schema.json) references the [F01–F08 schema](../package.schema.json) locally in the same directory and reuses its constraints for JSON, identifiers, positive integers, text, sources, and entries. Continue to read older packages without `kind` under F01–F08. An application that supports only those packages must never activate a binding as an ordinary character, play without required world data, or guess how to convert the package.

## L02 Match cards to the right people

- **Register people.** Give each roster entry an `id, name`. People may share a name within a world. IDs must be stable and unique. A person without a card can still hold a post, take part in events, form relationships, or be present by agreement. The roster is an editing resource. Reveal names, aliases, and secrets according to perspective.
- **Pin references.** Refer to volumes and packages by `{id, revision}`. List each volume ID once. Each binding row gives the package reference `card`, the character ID within it `character`, and the world person ID `person`. Add new people to the roster and relevant volumes first. A person played by the AI must have a valid binding.
- **Verify origins.** Identity includes the installation source and object kind. Isolate volumes by world ID as well. Default to a single source. For references across sources, the installer must select a trusted source for each in the application. Files cannot change that selection. Every reference must resolve to exactly one target.
- **Check for duplicates.** Within a binding, use just one revision per character package ID. Map package characters and world people one to one. Two characters cannot play the same person at once. Use a separate binding for a different interpretation.
- **Share a world.** Players may use separate bindings or share one. Bindings used together in one scene must pin the same world source, ID, and revision. Retain each card and binding revision, then check uniqueness again after merging. Removing a card invalidates only bindings that require it. Never drop the missing row and keep presenting the original cast as complete.

A card may explicitly say who the person at the screen plays in the story. After verifying the person ID against the roster, the application uses the pair’s established forms of address and shared history in this card’s story. Without a binding or an explicit role agreement, never infer identity from a username, dialogue, or a reference to the past. A story identity leaves real profiles, contact relationships, and permissions to receive information unchanged.

## L03 Give the world and each person four layers

Use the F03 character card for a public, stable character outline. Put world rules in `facts` and personal material in `entries`. Layer both according to [F04](format.md), controlling who may know each item separately.

| Layer | What goes here | When to supply it |
| --- | --- | --- |
| `core`, always present | Everyday knowledge and lasting habits | Every applicable performance and recovery, without waiting for a keyword |
| `scene`, situational | Local rules, current duties, specific relationships | When the scope matches. Check the other person under L06 for relationships. |
| `detail`, on demand | How things work, past events, the origin of a relationship | When a relevant action, question, or required dependency is confirmed |
| `evidence`, supporting material | Exact words, records, source passages | Always on an explicit evidence request, otherwise as the budget permits |

Ask which omissions would change a character’s choices. Put the necessary conditions in the corresponding layer or reference them with `requires`. Titles, captions, and event summaries do not automatically reach the AI. Write different aspects of one event at different layers so each turn can use just what it needs.

Reserve `relationships` on the card for habits of interaction safe to make public in every context. Use personal entries for relationships that vary with time or audience or require secrecy. F03 examples, alternative openings, and author notes never count as lived experience.

## L04 Record the event and each person’s knowledge separately

**Record the event first.** Use `events` for things the author confirms have happened. Each event has an `id`, branch `branch`, point in story time `tick`, overview `summary`, and list of `sources`. It may also list `participants`. Split gradual revelations into separate points and number branches independently.

By default, keep the overview, participant list, and quoted source text local. Do not send them to the AI or use them to trigger retrieval. Each person remembers only what they experienced or observed. Someone absent who later receives a letter knows what the letter says. The sender’s unmentioned secret stays private. Recording an event does not apply its consequences a second time.

**Then write the personal entries.** Each item in `entries` has an owner `person`, type `kind`, and a complete F04 `fact`. Each type can have multiple entries across volumes.

| `kind` | Contents | Extra fields |
| --- | --- | --- |
| `profile` | Background, habits, experience, changes | May link to an event |
| `duty` | Post, assignment, responsibility, handover | May link to an event |
| `memory` | Something learned through a particular route | Requires `event` and `via` |
| `relation` | How this person addresses and treats another person, their stance and promises | Requires `target`, may link to an event |

**Say when and how they learned it.** For any event link, supply `event` and `via` together. The first points to the event, the second gives the route by which this person learned about it. In `fact.scope`, `branches` must contain only that event’s branch. Set `from` to the point when this account starts to apply, no earlier than the event’s `tick`. If `until` is set, it no longer applies from that point onward.

| `via` | What the person can say | `status` and conditions |
| --- | --- | --- |
| `participant` | What they did or lived through | `fact`, with the person listed in `participants` |
| `witness` | What they saw or heard firsthand | `fact`, with sources supporting their presence as a witness |
| `told` or `read` | What they were told or read | `report`, identifying the source and limits |
| `inferred` | Their own interpretation | `belief`, identifying who is guessing and what remains uncertain |

Limit `text` to what the person can say. Sources must support both the route and the time. For knowledge acquired later, you may cite the same event with a later `from` and a new source. Save a report and its later verification separately. Mark an obsolete account with `until`. To recall an earlier misconception, add a historical entry.

When supplying material to the AI, keep clear who learned what, when, and how. Characters may recall confirmed personal experiences directly in the first person, even on their first conversation with the real user.

## L05 Duties and relationships

Use `duty` to say who was responsible for what and when, who took over, and who bore the consequences. A fictional post supplies no real-world capability or permission to read, write, access a network, send, or delegate. Evaluate actual work separately under [G01–G10](agent.md).

Only `relation` takes `target`, and it is required. Point it to another roster member. Write each direction of a relationship separately. Several relationships can share one event. Never infer reciprocal or indirect ties, mutual knowledge, or the other person’s consent.

1. Record the current relationship and its origin separately. When it changes, end the former stance with `until` and start the new one with the appropriate `from`. Keep the history.
2. Perspectives may differ. Before publication, check the same person’s duties, terms of address, and stances toward the same target in the same period for conflicts. Distinguish them with mutually exclusive scopes, a clear current state, and sources for older accounts. Never decide by file order, highest score, or the latest line of dialogue. If a conflict still affects choices at runtime, follow R13 and R19.
3. Established relationships and history can apply from the first conversation. Another person’s presence never automatically exposes their memories, thoughts, outline, private ties, or others’ opinions of them. Dialogue does not automatically change the author’s relationship table.

## L06 Select material for each turn

Ordinary chat always uses the latest main story supplied by the author in the current version. Characters can recall past events. Expired arrangements no longer govern their actions. Advancing the main story does not give them memories of other branches or other people’s private affairs.

Before each speaker’s turn, pin the sources and revisions of the binding, character package, world, and volumes under L02. The application determines the branch, story point, location, and flags, and records the performance, mode, speaker, recipients, and processors. Apply [W01–W05](resolution.md) separately to each person. Here the character ID in W01 means the world person ID.

### Check who can hear first

Both the speaker and the characters who actually receive the line must map to people in the world. Check real permissions separately for every human. If a recipient’s identity is unclear, block delivery to that audience. Never discard unknown recipients and reuse the previous permissions.

Check `audience` against the union of `cast` and additional `listeners`. The latter include supporting characters and people played by humans who can hear the line. In a private chat `cast` still contains only the speaker. Extra listeners expand the check without changing the channel. Mentioning someone does not make them a listener. Hearing the line does not make them a witness to a past event.

You can write and review separate private and group accounts of restricted history. A group request must omit restricted names, hidden originals, and explanations of redactions. Never leak through trigger words, pronouns, a promise to tell someone privately, or a denial of known events. If no safe account is available, stick to what is known here and now. Never invent a past.

### Choose what this turn needs

1. **Filter first.** Combine world `facts` only with the `fact` from each of the speaker’s `entries`. The restriction to `person` applies even when `knowers` is omitted. If present, it may list only that person. Check scope and authorization under F05 and W02. Set `audience` or `channels` explicitly to restrict disclosure. Before identifying topics or ranking, filter restricted content and associated titles, event pointers, aliases, clues, and sources.
2. **Identify the relevant people.** `focus` includes people confirmed present, mentioned, or played by humans. Take the union of `cast` and `focus` and remove the speaker to get current targets. Use only authorized scene data, explicit assignments, and visible dialogue. Recompute when the scene changes. A shared name, a reposted line, or a link on a relationship graph alone cannot identify someone. Use the unambiguous part first and ask if necessary. Listeners the speaker has not noticed count only for permission checks.
3. **Select relationships.** A `scene`-layer `relation` also requires its `target` to be a current target. Supply it as soon as the conditions hold, without asking for the name again. Keep applicable `core` material present. Select `detail` and `evidence` by the specific topic or evidence request. Identify the event and aspect being asked about before retrieval. A name alone is no reason to load a whole life story.
4. **Complete dependencies.** Add these constraints to W02 and run W03–W05 on the combined set. Take applicable `core` and `scene` items, activated `detail` items, and explicitly requested `evidence`. Follow `requires` through dependencies and replacements. Deduplicate by fact ID. Use `event`, `person`, `target`, and `sources` only to locate and validate items. Do not automatically expand full texts, relationship networks, or timelines.
5. **Supply the AI.** The stable prefix may contain the F03 outline, common world knowledge, and personal core. Add only active scene information, current duties and relationships, relevant history, necessary testimony, and authorized conversation data. Preserve the text and nature of each source under W05. Make people distinguishable by how they are addressed. Separate the character outline, author-established past, current continuation, and real interactions. Never paste in whole volumes of author summaries, classification labels, or other perspectives. Handle real tasks and mixed creative work separately under W01 and R09.

## L07 Control retrieval time and input size

At publication, update a local index by volume. Keep originals and positions searchable by person, target, story interval, location, flags, topic, and alias. Index shared material once. Personal material can share storage with per-person filtering. Rebuilding the index needs no extra model. Before using prefetched material, recheck identity, time, permissions, and version.

Common actions should resolve locally. Narrow the search to visible people, events, locations, duties, and times, then use action clues and history under W03. If ambiguity still affects the outcome, the same text endpoint may assist within the R03 and R04 limits. Check the selection again under L06. Ordinary chat sends one generation request per turn.

Authors can write reviewed, self-contained core entries with all necessary conditions. Keep originals and less common details in sources, `detail`, and `evidence`. Count required world and personal items together before allocating the remaining space. Never shorten required content on your own, sacrifice character boundaries, or discard everyday knowledge for a low score. Follow R19 on overflow. Report installed volume, indexing cost, actual input per turn, and elapsed time separately.

## L08 Validate and update the files

- **Structure.** Validate each file against its schema. Check the world and revision for each volume. A complete published world must have at least one fact in `facts` or `entries`. Person, volume, event, and source IDs must each be unique within their category across the world. World and personal facts share one ID space. Reject duplicates. Resolve every reference across volumes and require the referenced source, person, event, or fact to exist.
- **Links.** Check timing, people, and how knowledge was acquired under L02, L04, L05, and F05. World facts may depend on or override only world facts. A personal entry’s `requires` may point only to world facts or that person’s own entries. Personal entries cannot use `overrides`. Express personal exceptions as scoped world rules or entries for successive periods. Under F06, check across volumes for dependency cycles, conflicting exceptions, and invalid references. At runtime check paths after replacement under W04. Review conflicts in text, triggers, and knowledge boundaries separately.
- **Import and distribution.** Staging in batches is allowed. Block activation of an affected world or binding if volumes or cards are missing, IDs repeat, references cross worlds incorrectly, versions conflict, or required content is inaccessible. Report file identity and the JSON Pointer in the original file to authorized editors. A full archive exposes every original. You may prepare a distribution copy with its own roster, sources, and revision. Review all text under F06 and remove unnecessary summaries, roster entries, relationship endpoints, volume titles, and sources.
- **Updates.** When a volume changes, raise both its revision and that of the world that references it. Reuse unchanged volumes and cards. Raise the binding revision when switching world or character package versions. Older bindings may use only their pinned versions while still authorized. Switch all results and indexes together under F07 and R06. Apply revocations immediately. Never mix versions or silently reassign published person IDs. A binding-only change leaves the original material intact.
- **Splitting older packages.** You can keep an all-in-one package as it is. To split it, build a roster for every character and supporting role, move `facts` and `sources` unchanged into volumes, and explicitly map person scopes. Save `characters` in a separate character package and create a `binding`. Keep `scenes` as presets. Recheck locations, time, and audiences after mapping `cast`. Have the author review private histories and relationships before splitting them out. Preserve the original package and extensions. List anything that did not migrate. Never merge people automatically by name or experience.

## L09 Keep three kinds of records separate

| Origin | How to maintain it |
| --- | --- |
| Author-established history and relationships | The author reviews and publishes a world or character revision. Read-only during performance. |
| Changes in this performance | Within the performance and branch, append the people involved, causes, routes of knowledge, and visibility from confirmed events under W02 and R14–R16. |
| Real interactions and actions in the application | Correct, withdraw, or forget according to application permissions and memory rules, using actual participants and verifiable records. |

A continuation can change forms of address, trust, and agreements. Keep the former state, turning point, and current state. Act on the most recent confirmed outcome while retaining earlier experiences. Save adaptations as separate branches and leave the original intact. After an author update, recheck people and events under [R06](runtime.md) and carry forward only experiences that still apply.

Importing story relationships must never increase real interaction counts or intimacy, grant contact permissions, create tasks, or send messages automatically. Saving a message records the utterance only. Past events in a story stay fictional. Authorized setting data remains usable when personal memory is off. Clearing a playthrough leaves the author’s history intact. Deleting a world preserves the record of real actions. Apply forgetting requests to the specified records and their derivatives within the requester’s authority. Never use a story setting to keep withdrawn user information.

[Shared world acceptance tests and sample data](shared-conformance.md)
