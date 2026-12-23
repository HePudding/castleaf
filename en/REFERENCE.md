# Specification index and version history

[Back to the introduction](README.md)

## How to read the clauses

“Must” and “must not” are binding requirements. “Should” describes normal practice. Record the reasons and impact of exceptions. “May” leaves a choice. Sample dialogue, recommended budgets, and retrieval techniques leave implementation details open. The schema defines file structure. The format text adds meaning across fields. Both apply. If two requirements conflict, record a reproducible input and wait for a correction before claiming compatibility.

Four parties have distinct responsibilities. Authors supply and review reusable character and world material. Applications choose the perspective, prepare material, manage state, and control real actions. AI helps perform the character and organize material. Participants retain control of their own characters’ choices. One generation model can perform several jobs. The application always judges permissions independently.

The specification covers writing, exchange, and text performance. Scope restrictions in files govern who receives material from the application. Anyone who can read the complete file can see its entries. Before distributing to someone who must not know a secret, create a separate version without the restricted content and its references and validate it again. Never include personal conversations or secret credentials in a published package.

The specification and data formats evolve separately. Changing how existing packages are interpreted, permission defaults, or required fields requires a new major format version. Read older formats with their original meaning or refuse activation under F07 if unsupported. Each specification revision must identify affected clauses and cases to rerun. This release candidate defines requirements and tests. It certifies no particular product or model.

## Technical reference

| File | Status and IDs | What it covers |
| --- | --- | --- |
| [Character cards and world cards](cards.md) · [JSON Schema](../cards.schema.json) | Two-file format 1.0 | Save personal experience in `.chr`, share a world in `.wld`, or bundle both in a ZIP. |
| [Performance requirements](performance.md) | Normative P01–P11 | Behavior, distinct characters, user agency, and relationship continuity |
| [Authoring package format](format.md) · [JSON Schema](../package.schema.json) | Normative F01–F08 | Characters, worlds, scenes, references, versions, and lossless exchange |
| [Shared worlds and layers of character knowledge](shared-world.md) · [JSON Schema](../shared.schema.json) | Normative L01–L09 | Volumes, multiple bindings, personal experiences, duties, directed relationships, and independent timelines |
| [Shared world acceptance tests](shared-conformance.md) · [19 perspectives](../examples/shared-cases.json) | Shared format tests S01–S19, B01–B16 | Perspectives on one event, player identity, retrieval at scale, and separation from real interactions |
| [Worldbook resolution](resolution.md) | Normative W01–W06, with W06 as an example | Core material, conditions, extra lookups, replacement, and knowledge boundaries |
| [Runtime requirements](runtime.md) | Normative R01–R20 | Single-model operation, failure handling, memory, decisions, data, and cost |
| [Conformance and release acceptance](conformance.md) | Normative C01–C06 | Separate tests of files, reading and writing tools, applications, and performance |
| [Agent work module](agent.md) · [Skill format](../agent.schema.json) | Optional module G01–G10 | Real tasks, skills, willingness, delegation, delivery, and stopping |
| [Work mode acceptance tests](agent-conformance.md) · [Example skills](../examples/harbor-agent.json) | Module tests T01–T27 | The same task with different people, modes, available tools, and grants |
| [Complete authoring package](../examples/harbor.json) · [20 cases](../examples/cases.json) | Fixed test material | Compare implementations on the same input. Expected sets are for tests only. Never feed them to the model during performance. |
| [Writing and migration guide](authoring.md) | Informative | Begin with character choices, organize older cards, and record losses during migration. |

The [personal volume](../examples/shared/films.json) and [standalone world card](../examples/shared/world.json) in the examples work together through a [binding file](../examples/shared/binding.json). For a single card, start with the [one-person example](../examples/shared/cen.json).

## Read or edit locally

Download and unpack the whole project, then enter the `castleaf` directory. With Node.js 22 or 24 run `npm ci` to install dependencies, then `npm run dev`. Open the address printed in the terminal. To read or edit cards, simply open the JSON files in `examples`.

Run `npm test` to check example structure, bindings, and the four language editions. Run `npm run build` to produce the site in `.vitepress/dist`. Run `npm run pack:zip` to write archives to `.vitepress/release`. You can import `cen.zip` and `qiao.zip` separately. The `castleaf-<version>.zip` file contains the whole specification and the documentation site source.

The [online documentation ZIP](https://castleaf.pudding.ing/download/castleaf.zip) updates with the site and has a filename ending in `-docs.zip`. [GitHub releases](https://github.com/HePudding/castleaf/releases) retain the original archives from each release. Use the files under the corresponding tag to reproduce a particular release.

On Cloudflare Pages the download route reads the matching source package from R2 via the `RELEASES` binding. With no binding or a missing file it redirects to the same version’s GitHub release archive.

## Version history

The current specification is release candidate 1.0.0-rc.6, dated December 23, 2026. Single packages, shared worlds, the two-file format, and the Agent work module each use format 1.0.

1.0.0-rc.6 documents [character card updates and rollbacks](cards.md). In Vita, a Bot stays bound to one character. Switching versions preserves chat history, memories and the current mode, and can restore the matching world card. The new publisher signature is optional. Existing unsigned cards still work.

1.0.0-rc.5 introduced [character cards and world cards](cards.md). Ordinary chat uses the latest main story directly. Authors indicate who was present, who learned from another source, and which rules have expired. Applications use these details to prepare conversation. Test card-pair imports, world reuse, the player at the screen, knowledge of absent characters, and group confidentiality separately. Existing branch and time data still support internal checks and tests.

1.0.0-rc.4 introduced standalone shared world format 1.0 and L01–L09, connecting F02–F05, W01–W05, P03, R05–R09, R14–R16, and C06. Single package 1.0 and the existing 20 cases keep their prior meaning. Shared world implementations also run S01–S19 and B01–B16. For real work, retest A22, T05, T18, T23, and permission isolation. Earlier model trial scores do not carry over to new combinations.

1.0.0-rc.3 tightened acceptance criteria. Data fields are unchanged. Before reactivating an older package check overlapping exceptions under F06. Retest earlier conformance claims as follows.

| Affected area | Requirement | Retest |
| --- | --- | --- |
| Formats and worldbooks | Distinguish package and extension errors. Align replacement conflicts, dynamic cycles, and visibility. Separate character knowledge from story outcomes. | F-I through F-K, W-A through W-M, A01–A22 |
| Memory and single model | Outbound boundaries include indexing and evaluation. Summaries and recovery cannot bring back withdrawn material. | R-A through R-M |
| Performance | Separate regression and unseen cases. Compare two histories. Review each person and dimension. Assess work with a light character voice separately. | C05, C06 |
| Real tasks | Test group control, delegation chains, shared budgets, repeated operations, and real isolated runs separately. | T01–T27 |

1.0.0-rc.2 added G01–G10, T01–T20, and the optional `spec.agent` extension. It clarified module boundaries for P05, R03, F08, and C06. Package format and worldbook resolution stayed the same. Chat-only applications recheck the extension round trip under F-I and zero execution in chat. Applications claiming the work module also rerun affected single-model, switching, stopping, permission, and performance cases, plus T01–T20.
