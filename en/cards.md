# Character cards and world cards

**Keep one `.wld` per world and one `.chr` per character.** The world card describes how people live and what has happened. The character card describes how a person speaks, what they experienced and where they heard about other events.

## Download a pair

Choose the [Cen example](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.5/cen.zip) or the [Qiao example](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.5/qiao.zip). Import the ZIP directly if the app supports it. You can also extract the <a href="../examples/cards/cen.chr" download>character card</a> and <a href="../examples/cards/harbor.wld" download>world card</a> and open them separately.

Both ZIPs contain the same world card. A Vita extension in <a href="../examples/cards/cen.chr" download>Cen's card</a> casts you, the person at the screen, as Qiao. <a href="../examples/cards/qiao.chr" download>Qiao's card</a> leaves your identity open. The examples are in Chinese.

## Try it in Vita

- **Existing Bot.** Select the name above the chat. In the right panel, go to **Details → Character and world → Import cards**. Check the preview and choose **Apply cards**. You can switch between work and immersive modes there, replace cards or remove them. The Bot keeps its name, memories and conversation history. With only one card left, it pauses roleplay and continues in ordinary chat.
- **New Bot.** Choose **Import character** during creation. Pick a ZIP or a pair of files. Check the character, world and your role. Saving happens when you choose **Create**. You can also start with an ordinary Bot and add cards later.
- **Ask Vita.** Attach the files in a private conversation with Vita itself and say “Replace Mira's cards with this pair and switch to immersive mode.” Manage cards for private Bots yourself in their details.

When you first choose a character card, Vita can reuse a local world card if exactly one matches the ID and revision. Replacing one card keeps the other. To change worlds, select both matching files or a ZIP together.

Ask Qiao “Who was waiting for whom that night?” She heard the knocks and learned the identity of the person waiting from a letter later. Sharing a world with Cen gives her no access to Cen's first-person memories.

## Divide the material

| Material | Where it goes |
| --- | --- |
| Character profile, original dialogue, greetings and work skills | `card` in `.chr` |
| This person's experiences, duties, views of others and facts only they know | `personal` in `.chr` |
| Everyday life, rules, facts known to several people, events and sources | `volumes` in `.wld` |
| The cast, including supporting characters without cards | `world.people` in `.wld` |

**Record each event once and keep a separate account of what each person knows.** The event overview and list of participants are for verification only. Record participation, observation, hearsay, reading and inference as [personal experiences](shared-world.md). Include everyday knowledge on every turn. Filter everything else by speaker, audience, location and topic. To keep a sole knower's information confidential, also restrict disclosure with `scope.audience` or `scope.channels`.

Vita uses the latest point in the material automatically. No story progress setting is needed. Prefer `br.main`, otherwise use the first registered branch. Take the maximum of 1, event times on that branch, and the effective start times of world facts and the current person's entries, including entries with no branch restriction. Other people's experiences remain theirs, and `until` still expires old entries.

## Assign the person at the screen a role

Add this key to `card.extensions` in the `.chr`, preserving any other extensions. The place cues below match the original Chinese input.

```json
{
  "ing.pudding.vita.player": {
    "person": "qiao",
    "flags": ["on.shift"],
    "placeCues": [
      { "id": "pier", "cues": ["旧船坞", "码头"] }
    ]
  }
}
```

- `person` is required and identifies a different person in the world roster. The character addresses you as that person and checks what history they may share with you. Omit the entire extension to leave your role unspecified. Matching names do not create bindings.
- `flags` is optional and accepts up to 256 flags. Here `on.shift` means the duty condition holds. Only set conditions that are always true while the card is active.
- `placeCues` is optional and supports up to 256 places. Each needs an `id` and 1–32 nonempty cues of at most 80 characters each. Vita looks for the longest literal match in the current message. If equally long matches indicate different places, the location stays unset.

A story role affects roleplay and audience selection only. It grants no account permissions and never turns fictional events into real interactions between you and the Bot.

## File structure 1.0

Both files are UTF-8 JSON objects. Write them without a BOM. Fields follow the [authoring package](format.md) and [shared world](shared-world.md) formats. The [card pair schema](../cards.schema.json) checks each file separately. Validate cross-file references on merge. Fields marked `?` below are optional.

### Character card `.chr`

| Field | Contents |
| --- | --- |
| `kind`, `format` | Exactly `"character-pack"` and `"1.0"` |
| `card` | A standalone authoring package with exactly one member of `characters`. Omit `world` and `scenes`. |
| `binding` | One binding. `world` pins the world's `id` and `revision`. The sole entry in `roles` pins the character package's `id` and `revision` in `card`. `character` is the character ID in the package and `person` the person ID in the world. |
| `personal` | An array grouped by volume, at most one item per volume. Use `[]` for no personal material. |

Each `personal` item requires an `id` matching a volume ID in the world. Include at least one of the first two arrays. Omit empty arrays.

| Field | Contents |
| --- | --- |
| `entries?` | The person's entries. `person` must match the binding. |
| `facts?` | Exclusive world facts. `scope.knowers` must list only the bound person. |
| `positions?`, `factPositions?` | Positions of `entries` and `facts` respectively in the reconstructed volume's arrays of the same names. Each list is zero-based, strictly increasing, in bounds and the same length as its corresponding array. Handwritten cards can omit positions to append by default. |

### World card `.wld`

| Field | Contents |
| --- | --- |
| `kind`, `format` | Exactly `"world-pack"` and `"1.0"` |
| `world` | A world directory with the roster and every volume's ID and revision. |
| `volumes` | Exactly one copy of each listed volume. Keep all sources, events, shared facts and any person's entries still in the world. |

If moving personal material empties a volume, keep its `kind`, `format`, `id`, `revision`, `world` and `title`. Every volume must have content after merging. For several cards sharing a world, follow the harbor example and attach personal material to volumes that already contain events. Each card must work with the world card on its own.

Match exact IDs and revisions, restore personal items by position, then check people, events, sources, dependencies and knowledge scopes. Stop importing on missing volumes, duplicate IDs, revision mismatches or references to another person's private knowledge. After editing, update revisions and bindings under the [version rules](shared-world.md).

## Deliver a ZIP

Put one `.chr` and its matching `.wld` in a ZIP and select that ZIP alone. Vita also recognizes legacy single-character ZIPs containing JSON files for a standalone character package, a single-person binding, a world directory and every volume. On import, it uses the person ID to extract that person's entries and exclusive facts, preserving their order.

Subdirectories and `README.md` are allowed. Use Store or Deflate, without encryption, scripts or nested archives. Vita detects content, so you can also select an original ZIP renamed to `.chr` or `.wld` by itself. Renaming preserves the full contents of the archive.

Vita accepts up to two files at once, totaling at most 12 MiB. Select a ZIP alone. It may have up to 1,024 directory entries and at most 24 MiB of uncompressed data.
