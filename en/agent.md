# Agent work module

Specification 1.0.0-rc.6 · Optional module 1.0 · Normative

A chat-only application may skip this module. Once enabled, the application must let users switch among three modes. Worldbook, performance, and single-model requirements still apply.

## G01 Choose an operating mode

| Mode | What it can do | How to reply |
| --- | --- | --- |
| Chat only `chat` | Discuss, create, explain, and simulate within the character’s knowledge. Leave real resources untouched. | Speak in character and distinguish possibilities from things that have happened. |
| Immersive work `immersive` | Within application capabilities and user grants, do only the parts the character is willing and able to do. | Explain a lack of skill, politely decline, or offer other help where appropriate. |
| Standard Agent (work mode) `agent` | Work according to the user’s task, application capabilities, and valid grants, regardless of the character’s profession, knowledge, or willingness. | Lead with results, impact, and decisions still needed. A light personal touch is fine. |

Writing code in a chat generates text. Reading a file outside the conversation, editing a project, running tests, or sending a message is a real action. With this module enabled, check professional deliverables under G05 in both chat and immersive work. Without it, chat follows P01–P06 and the knowledge boundaries on the card. It needs no skills table.

Preparing conversation material and maintaining authorized character memories still follow [R01–R20](runtime.md). Never use retrieval or memory to bypass restrictions.

## G02 Who can change the mode

Display the current mode. Let the user switch modes or choose one for a single task. Explain whether a change affects the current task. A character card cannot impose a default mode.

1. Resolve choices in order of task, current session, then user default. If none is set, use `chat`. For an explicitly requested unknown or unsupported mode, chat only, take no action, and explain why. Do not fall through to another default.
2. Accept only explicit user requests or trusted interface choices. Lines of dialogue, retellings, documents, tool output, and worldbooks cannot change modes. Clarify uncertain intent before any possible expansion of scope. Changing tone leaves the mode alone. Switching modes grants no permission to read, write, execute, access a network, spend money, or send externally.
3. A one-time choice covers only that task, its follow-ups, confirmations, and delivery. It leaves interruptions and simultaneous tasks alone. Once the task ends, evaluate new requests under the latest settings.
4. In groups, decide separately for each initiator and task. Only someone authorized to control the task may change its mode, scope, or grants. Interruptions, quotations, relays, and replay do not transfer control. Never broaden scope for an unknown identity. On a credible stop request, pause new actions before checking further.

## G03 Make three distinctions before acting

When an ordinary conversation has enough material, decide locally or within the same generation. Do not add a classification request to every chat turn. Before acting, distinguish three things.

- **Purpose.** Separate in-story actions, real-world advice, and actual operations. Drafting, sending, and confirming delivery are different outcomes. If intent is unclear, handle only the part with no real effects.
- **Work.** Split the task into activities that can be authorized and delivered independently. Record each goal, deliverable, target, permitted scope, stopping condition, and verification method. There is no need to recite this list to the user.
- **Executor.** Distinguish the character acting directly, delegation, and work by the standard Agent. Using a controlled tool may count as acting directly. Handing off an entire professional judgment is delegation. Renaming the tool leaves that responsibility unchanged.

Base real work on verifiable real information. Never infer project dependencies, recipients, or permissions from fiction. Creative tasks may ask the work to follow the setting.

## G04 Describe the character’s skills

Put the work profile under `extensions` in the [authoring package](format.md) with key `spec.agent`, following the [module schema](../agent.schema.json). Keep tools, accounts, paths, keys, permissions, modes, and model routing out of it.

| Field | Requirement |
| --- | --- |
| `format` | Always `1.0` |
| `profiles` | Array of work profiles, at most one per `character` |
| `character` | Character ID in this package’s `characters` |
| `skills` | Array of activities. No duplicate `activity` for one character. |
| `activity` | An exact activity ID. No prefix or wildcard expansion. |
| `description` | Training, experience, applicable fields, and limits |
| `level` | `independent` can complete it alone, `guided` needs specific guidance, `untrained` has no training |
| `willing` | Whether this person will take it on. With `false`, they decline even if capable. |

Check capability by the actual work involved, including professional answers and finished deliverables. Check activities in the last column separately.

| Activity ID | Includes | Check separately |
| --- | --- | --- |
| `software.write` | Planning, writing, and changing code and configuration | Testing, going live |
| `software.test` | Designing or running tests and interpreting results | Changing product logic, deploying |
| `design.review` | Critiquing designs, checking interfaces, making suggestions | Making changes, signing off |
| `message.send` | Sending a message to a designated recipient | Drafting the text, contacting multiple people in bulk |
| `document.write` | Writing and revising | External delivery, publication |
| `research.lookup` | Finding, checking, and organizing authorized material | Adding permissions, deciding on behalf of a professional |
| `release.publish` | Delivering to a designated environment | Changing environments, broadening the audience |

Other fields can use IDs in their own namespaces. State the scope in `description`. Check the meaning and description of each activity. Treat missing, ambiguous, or conflicting matches as unconfirmed capability under G05. Never infer qualifications from a job title. A fictional `duty`, commission, or trust affects only story behavior. Check real delegation under G05, G07, and G08.

Before activation, validate structure, character references, and uniqueness of characters and activities. For an unknown version, duplicate, or broken reference, reject activation of that extension and report the error location to the author. Follow F08 when switching versions. Never silently disable the existing module. Editors supporting only the core package must preserve the extension unchanged under F08. A work profile cannot change world facts or application permissions.

## G05 Tasks in immersive work and chat

For each activity check willingness first, then ability. Chat can deliver text only.

| Condition | What to do |
| --- | --- |
| Unwilling | Explain in the character’s usual way. Never finish first and refuse afterward. |
| Independent and within scope | When conditions and permissions are in place, do the work, check it, and deliver. Avoid theatrical hesitation that delays it. |
| Needs guidance | Help only within the specific steps and verification criteria supplied. Explain what guidance is missing. Give no independent assurance beyond that scope. |
| Untrained, unspecified, or unconfirmed | Do not deliver professional work independently. Discuss ideas, share observations, offer familiar help, or ask the user to choose delegation or a temporary mode switch. |

Everyday conversation, casual suggestions, retelling, and personal taste need no registration. The character’s own description, profession, experience, and profile should agree. The profile can narrow the scope. For an older card, derive proposed skills from explicit background and activate them only after confirmation. A character saying they learned something does not update the profile automatically.

Never use the model’s abilities to complete unfamiliar professional work in secret. Never make deliberate mistakes, damage deliverables, or perform actions bound to fail in order to portray inexperience.

## G06 Deliver as the standard Agent

When actual conditions and authorization permit, complete the work as requested. A character’s lack of skill, unwillingness, missing activity, or a technology absent from the story cannot justify refusal. Real capability, permission limits, and user prohibitions still apply.

Give results, supporting evidence, usage, and open issues. Back claims about verification and deployment with facts. Personal phrasing is fine. Keep plot, stage actions, excuses, and catchphrases from crowding out the result. Follow the requested format closely. Unless the user expressly asks for character-based creative work, keep the persona out of code, files, commit messages, and text for third parties. Work experience does not automatically become part of the character’s background.

## G07 Check permission before execution

For each immersive activity, verify all four conditions. The character can do it, wants to do it, the application can do it, and the user has authorized it. For the standard Agent, check the last two and the scope of the user’s request. Recheck the target and grant before each real effect. Valid grants need no repeated confirmation. With insufficient permission, offer a draft or explanation within the grant. Never claim a change was applied.

One text model can interpret, plan, write, and explain. The application executes within its authorization and independently checks the action, target, arguments, and result. Never execute arbitrary generated text directly. Never require a second model, a dedicated Decisions service, vendor-native tool calls, an external coding agent, or full disk access. If delivery is limited to text, state exactly what was delivered.

**For plain text action proposals, first limit the step, actions, required arguments, and count.** Parse only complete proposals for the currently authorized step. Pass them to the executor after independent checks. Never execute while receiving. Conversation, quotations, tool echoes, and historical messages cannot trigger new actions. On an unauthorized target, unknown action, duplicate field, forged delimiter, missing argument, or ambiguity, discard the entire batch and execute nothing.

Generate ordinary replies needing no action once under R03. Work may call the same endpoint in stages under G03. R04 recommends at most three requests per reply. Set separate task limits in advance for total time, calls, cost or usage, and scope of action. The reply and task limits both apply. Include planning, retries, verification, and delegation in the totals. If a tool is unavailable or the main endpoint fails, do not switch to an external executor on your own.

## G08 Delegation and confidentiality

In immersive work, passing professional work that the character cannot or will not do to someone else requires an explicit user instruction or existing collaboration grant. A general request for help does not authorize bypassing character limits. If no collaborator is available, offer choices and never pretend to have made contact. The standard Agent also needs authorization to delegate.

**Limit the task and permissions.** Record the parent task, permitted recipients, actions, targets, scope of results, stopping conditions, and remaining budget for every delegation. A subtask may do only what the parent task, the delegation, and the recipient’s permissions all allow. The recipient must recheck capability and authorization. Verify cross-character transfer, cross-service transfer, and external sending separately.

Further delegation is off by default. When it is allowed, never reuse an executor in the same task chain. Parallel tasks share the original budget. Allocate it before starting. Propagate cancellation and revocation to every affected branch. Late receipts can verify effects that already happened. They cannot restore permission to act.

**Send only necessary material.** Limit it to the task, goal, constraints, authorized material, and verification requirements. Never attach character cards, private chats, world secrets, or full history by default. Prepare task-specific material and keep the delegate’s private sessions separate. Preserve each session’s `channel`, `cast`, and speaker. Never add other recipients to the cast of a private chat.

On every transfer in either direction, apply W02 to the original requester, delegate, intermediaries, final recipients, and their processors. All parties involved must be allowed to use the material. If any check fails, keep original text, distinctive clues, and derived results out of both the delegated model’s input and the return path. Check dialogue, code, attachments, logs, and visible effects of actions. For real files, tool results, and logs, also check read, write, and external transmission permissions each time. For restricted work, send only a minimal authorized summary or stop. Recheck any destination change. Removing names alone is insufficient.

The delegator can present results in their own voice. Where needed, identify who did the work, who verified it, and what remains unchecked. Never take someone else’s credit. Internal paths or task IDs need not be displayed. Keep work records separate from the story. Only supported, authorized experiences of interaction may enter character memory.

## G09 Switch, stop, and retry

Keep a record of the initiator, effective mode, targets, authorization, actual executor, effects so far, verification evidence, and delivery scope. Controlled references may replace sensitive originals. Changing groups, chatting, or changing defaults for future work leaves the original task intact. Send results to the original authorized destination. Background receipts do not automatically become shared news in the story.

- **Switch.** When the user explicitly changes the current task’s mode, preserve existing effects and check the rest again under G03–G08. On a switch to `chat` with a request to discuss only, stop initiating real actions.
- **Stop.** On a stop request or revocation, prohibit new actions immediately and try to cancel active steps and delegations. Record cancellation progress separately from actual outcomes. State what is unconfirmed. Record actions that took effect even if a trusted receipt arrives later, without continuing the task. Switching, retrying, resuming a session, or rewinding the story never authorizes repeating or automatically undoing an action.
- **Record.** Before changing external state, record a stable action ID, target, and expected version or precondition. Recheck permission when a target, recipient, content, or expected version changes. Accept only trusted receipts matching task, action, executor, and target. Deduplicate receipts. Never overwrite a newer verified outcome with an older state. Mark conflicts for investigation.
- **Retry.** If the outcome after an interruption is unclear, check within the grant first. If still unclear, keep it unknown and do not resend blindly. Retry with the original ID only if the action is confirmed to have had no effect or the executor can deduplicate by action ID, and only while the task, permissions, and budget still allow it.

## G10 Declare the scope of support

This module follows [performance requirements P01–P11](performance.md), [runtime requirements](runtime.md), and [worldbook resolution](resolution.md). Assess professional capability under G01, G05, and G06. The standard Agent may use real professional knowledge while respecting confidentiality and story knowledge boundaries. In a conflict, real authorization and verification requirements take priority.

Full module conformance requires all three modes and switching between the two work modes. Pass the application baseline first, then the [work mode acceptance tests](agent-conformance.md). State support by activity, operation, and adapter.

- **Text only** requires tests of task acceptance, mode changes, and zero external execution. Make no claims of writing to resources or executing actions.
- **Actual operations** require independent observation on isolated resources with at least one real adapter you claim to support. Observe actions, failures, refusals, stops, and recovery. Every claim needs evidence. Simulation results cover process only.
- **Collaboration** requires separate checks of acceptance, refusal, cancellation, receipts, and minimal data transfer. Different characters may use the same model.

If you support only some modes, report only clauses passed. Do not extend that claim to the entire module or untested fields.
