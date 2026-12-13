# ActivityPub extensions

reisetagebu.ch federates location and transport posts as plain ActivityPub
`Note` objects, so any Mastodon-compatible server can display them. Instances
that understand the `rtbExtension` field additionally receive the structured
data behind the post (coordinates, stop times, trip metadata, …).

The extension is specified in its own repository so other projects can
implement it and contribute to it:

**➡️ [HerrLevin/rtb-activitypub-extension](https://github.com/HerrLevin/rtb-activitypub-extension)**

It contains the [specification](https://github.com/HerrLevin/rtb-activitypub-extension/blob/main/spec.md),
the JSON-LD context, the JSON Schema and examples. Proposals for changes to the
format belong there, not in this repository.

## Implementation in this app

- `App\Dto\ActivityPub\Extensions\*`: the envelope DTOs and
  `RtbExtensionFactory`, the single dispatch point for incoming federation
  (`App\Services\ActivityPubExtensionParser`) and stored posts
  (`App\Casts\RtbExtensionCast`).
- `App\Dto\ActivityPub\Activities\Note`: attaches the envelope and the `rtb`
  `@context` entry to outgoing Notes.
- `tests/Unit/Dto/ActivityPub/Extensions/RtbExtensionSchemaTest.php`: validates
  this app's output against the schema of the spec release it implements
  (pinned via `SCHEMA_URL`).
