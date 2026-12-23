# Character cards and world cards

**Keep one `.wld` per world and one `.chr` per character.** The world card describes how people live and what has happened. The character card describes how a person speaks, what they experienced and where they heard about other events.

## Download a pair

Choose the [Cen example](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/cen.zip) or the [Qiao example](https://github.com/HePudding/castleaf/releases/download/v1.0.0-rc.6/qiao.zip). Import the ZIP directly if the app supports it. You can also extract the <a href="../examples/cards/cen.chr" download>character card</a> and <a href="../examples/cards/harbor.wld" download>world card</a> and open them separately.

Both ZIPs contain the same world card. A Vita extension in <a href="../examples/cards/cen.chr" download>Cen's card</a> casts you, the person at the screen, as Qiao. <a href="../examples/cards/qiao.chr" download>Qiao's card</a> leaves your identity open. The examples are in Chinese.

## Try it in Vita

**Saving a character card permanently binds that character to the Bot.** You can switch between versions of that character. You cannot replace or remove the character. Create a separate Bot for another character. Ordinary Bots can stay card-free.

- **First import.** Select the name above the chat, then **Details → Character and world → Import cards** on the right. Choose a ZIP or both files. Check the character, world and your role before selecting **Apply cards**. For a new Bot, choose **Import character** during creation. Vita can reuse a single installed world matching the source, ID and revision.
- **Install a new version.** Select **Update cards** and choose the new character file. If it needs a newer world, include the matching world file or use a ZIP. Review the old and new versions and select **Update character**. The Bot keeps its name, mode, memories and chat history. Other Bots stay on their own versions.
- **If an update causes problems.** To go back from v5 to v4, choose v4 in **Version history**, check both cards and select **Switch to v4**. Vita keeps v5 in your history so you can switch back. If v4 is missing, open **Update cards** and choose the original ZIP or matching files.
- **Pause roleplay.** Remove the world card to continue in ordinary chat. Restore the matching world to resume. The character stays bound even if you saved it alone. With both cards present, use the right panel to switch between work and immersive modes.
- **Ask Vita.** Attach the files in a direct chat with Vita and say “Update Mira’s character card from these files and keep the current mode.” Manage private Bots yourself in the details panel. You can also say “Switch Mira’s character card back to version 4.” A saved version needs no attachment.

Ask Qiao “Who was waiting for whom that night?” She heard the knocks and learned the identity of the person waiting from a letter later. Sharing a world with Cen gives her no access to Cen's first-person memories.

## Publish a new version of the same character

Suppose the character goes from version 4 to 5. If you only edited dialogue, the world can stay at version 3.

1. Keep `card.id`, `binding.id`, `binding.world.id`, `binding.roles[0].character` and `binding.roles[0].person` unchanged. Filenames and display names do not establish identity.
2. Set both `card.revision` and `binding.roles[0].card.revision` to `5`. Increment `binding.revision`. The character’s personal knowledge belongs to this release too. Leave `format` unchanged.
3. If you also revise the world, increment the affected volume and world revisions as described in L08. Match `binding.world.revision` to the new `world.revision` and distribute the two cards together. New releases must keep the same or a newer world revision. Restoring a previous character version can bring back its original world.

Importing identical content twice has no effect. Object key order does not matter, but array order and text do. If the same version has different content, a binding fails validation or the save fails, the installed version remains active. Each Bot has its own history. Switching preserves its current mode and memories. If roleplay is paused, it stays paused. If an older record lacks its matching world, import the original ZIP.

### Optional release signatures

You can update unsigned local cards manually. File IDs alone cannot prove authorship. Only use files you trust. At the first signed import, compare the key fingerprint with the publisher’s. All updates must use that key. Multiple sites can distribute the same signed release. Renaming a file, changing the download URL or stripping the signature cannot change publishers. Local unsigned cards and signed cards have separate update histories.

A publishing tool can add `ing.pudding.vita.release` under `card.extensions`. It contains exactly three fields. The publisher keeps the private key.

- `publicKey` is the raw 32-byte Ed25519 public key. Vita displays its SHA-256 fingerprint.
- `worldSha256` is the SHA-256 digest of the entire world file, canonicalized according to [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785.html) and encoded as UTF-8. Use 64 lowercase hexadecimal digits.
- `signature` is the 64-byte Ed25519 signature. Fill in the other two fields and omit only the signature field. Concatenate `CastLeaf/character-release/1`, a single line feed byte `0x0A` and the UTF-8 bytes of the entire character file canonicalized as above. Sign the result. Encode the public key and signature with unpadded Base64url.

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
