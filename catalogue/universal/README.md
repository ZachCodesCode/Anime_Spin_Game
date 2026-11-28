# Universal offline character queries

This is a read-only interface over the **existing** authoritative knowledge SQLite,
complete JVMG RDF staging, and the validated maintainer review ledger. It is
independent of game questions. It creates no replacement knowledge database,
imports no claims, changes no active definitions, and calls no online API or AI.

Use the same private developer data configuration as `daily:integrate`:

```sh
export ASCENT_CATALOGUE_DATA_DIR=/absolute/private/existing-team-data
export ASCENT_TRAIT_REVIEW_STATE=/absolute/private/existing-review-state.json
export ASCENT_KNOWLEDGE_DATABASE=/absolute/private/existing-knowledge.sqlite
npm run catalogue:query -- query --text "Find all anime characters who use guns and have white hair"
```

Run in the existing checkout containing the RDF staging files. The default stage
is `catalogue/private/phase6/rdf-stage/staging.sqlite`; override with `--stage`.
Use `ASCENT_PYTHON` for a Python 3.12 executable if necessary. Node's existing N3
dev dependency is used only by archive auditing. All text IO is strict UTF-8,
including when the OS default is Windows cp1252.

## Queries and exact meanings

```json
{
  "all": ["fire manipulation", "flight"],
  "animeEligibility": "identity_known",
  "limit": 25,
  "offset": 0
}
```

Save the JSON privately, then:

```sh
npm run catalogue:query -- query --query catalogue/private/my-query.json
npm run catalogue:query -- export --query catalogue/private/my-query.json --output catalogue/private/fire-flight.csv
npm run catalogue:query -- export --query catalogue/private/my-query.json --format json --output catalogue/private/fire-flight.json
```

Query output is JSON with a total, a stable ID-sorted page and the exact evidence
for each selected condition. Export streams **all matching rows**, regardless of
page size, with bounded proof hydration. Export files cannot overwrite previous
results and must stay under this checkout's `catalogue/private`. CSV display cells
are protected against spreadsheet formulas; `*_json` fields preserve original
Unicode/text exactly. CSV is research data, not an answer-bank import format.

Structured fields:

- `all`: AND conditions; `any`: an OR group combined with `all`.
- `not`: **explicit negative evidence**, never absence of a positive fact.
- Condition: a concept name/ID, or `{ "trait": "ability.element", "value": "fire" }`,
  or `{ "predicate": "EXACT_RDF_PREDICATE_URI", "value": "SOURCE_VALUE" }`.
- Optional condition fields: `hierarchy: false`, `polarity: "negative"`,
  `valueId: "Q…"` for an exact structured knowledge value ID.
- Native term: `native:EXACT_SOURCE_URI`. This retains the source's exact meaning.
- `anime`: a name/identifier substring across documented identity appearances;
  `character`: exact canonical name, alias or identity ID.
- `sources`: exact providers, e.g. `ACDB`, `Wikidata`, `JVMG/acdb`, or `JVMG/*`.
- `confidence`: `staged`, `source_trusted`, or `verified`. Staged is inclusive;
  source trust is not independent factual or editorial verification.
- `animeEligibility`: `identity_known`, `trait_confirmed`, or `unknown`. Here `trait_confirmed` requires explicit
  source context; pair it with `confidence: "verified"` for maintainer verification.
- `requireKnownContext`: require explicit anime and non-unknown persistence.
- `requireUsage`: require an explicit `uses`/`equipped` relation, rather than a tag
  that could mean appearance, ownership, a costume or transformation.
- `publicationEligible`: enforce publication clearance plus confirmed anime/form
  context. **Currently empty**: the existing factual-review ledger does not issue
  a publication-rights approval. Extra JSON booleans cannot clear this hold.
- `includeRejected`: diagnostic only; otherwise rejected exact claims are masked
  in every layer. Rejections and contradictory evidence remain stored.
- `limit`: 1–1,000, `offset`: nonnegative. At most 12 conditions.

No predicate is inferred from genre/title. Missing traits are unknown. Unknown
form/adaptation/time context remains flagged; incompatible known forms/time
periods cannot satisfy AND. Shared identity anime credit does **not** prove the
trait occurs in that adaptation. VN records are not automatically anime eligible.
Unbound source records keep distinct source IDs, even if their names coincide.

The small English translator supports stock verbs and either AND or OR. Mixed
operator precedence and unresolved homonyms require an explicit structured query.
Canonical aliases denote the documented semantic concept; an unbound homonymous
native term is not silently incorporated. E.g. hair bows are not weapons,
activity “flying” is not automatically supernatural flight, being subjected to
mind control is not mind-control ability, wings are not flight, and mind reading
is distinct from telepathy. Electricity, lightning, time travel, time stopping,
regeneration and immortality remain distinct concepts.

## Dynamic ontology and source inventory

Every native source definition, proposed trait/value pair, current knowledge
trait/value and complete staged RDF predicate is discoverable. An unfamiliar term
can be queried immediately by label or exact native/predicate ID without adding a
question category or another importer. Query-only `concepts.json` supplies curated
synonyms and justified parents (e.g. rifles and machine guns under firearms,
katanas/longswords under swords). Native labels, aliases, parents, IDs and source
contexts remain available. These definitions are **not** factual mapping approval
and do not change the 60 active knowledge definitions or their 520 held value
extensions/two proposed definitions.

```sh
npm run catalogue:query -- audit --output catalogue/private/my-audit
npm run catalogue:query -- inventory --scope power --output catalogue/private/my-powers.csv
npm run catalogue:query -- associations --scope power --output catalogue/private/my-power-associations.csv
```

`audit` creates raw native and structured knowledge inventories, normalized query
concepts, complete power/weapon association CSVs, category coverage, all source
predicates, unresolved IDs, requested power gaps, and separate 150-candidate and
150-publication thresholds. Native, canonical, anime-identity, source-trusted,
verified, rejected and publication counts are separate. Contextual power-related
roles/events are inventoried as such, not asserted to be powers. Inherent,
acquired, learned and temporary origins stay unknown unless explicitly supported.
Explicit source placeholders such as `none` are retained and flagged, never
counted as a demonstrated capability or inferred from missing fields.
Association count means evidence rows; distinct identities/triples are separate.

The archive auditor checks original/member hashes and resumes from an immutable
checkpoint. No archive paths are extracted. Malformed and NSFW graphs stay
excluded; partial outputs never become complete inventories. Original archive
bytes remain the provenance authority. Audited work metadata is inventoried but
not recast as character facts or loaded into a second knowledge database.

## Programmatic interface

```js
const U = require('./catalogue/universal');
const results = U.query({ all: ['guns', {trait:'appearance.hair_color', value:'white'}] });
const powers = U.query({ all:['fire manipulation','flight'], confidence:'source_trusted' });
U.exportQuery({ all:['scythes'] }, 'catalogue/private/scythes.csv');
```

Also `translate(text)`, `batch(specs)`, `inventory(options)`, and
`execute(action, spec, options)`. The JS adapter validates the existing review
history before constructing a private worker packet. `worker.py` is internal,
not an HTTP endpoint or standalone approval API. No UI/server is introduced.

## Database preservation, performance and release limits

There are **no persistent schema migrations or knowledge writes**. Connections
use SQLite `mode=ro`; review projection is a connection-local TEMP table. Existing
provider bindings are authoritative. Existing Phase 7 research refinements are
rechecked against current licensed stable-ID evidence and documented names, with
no canonical writes, name-only joins or permission inheritance.

A checksummed private JSON cache holds only derived vocabulary, keyed by store
path/size/mtime/WAL stamp and extraction version. It never caches approval or
publication verdicts. Construction rejects concurrent source changes. Existing
indexes, bounded native object lookups, cached hierarchy resolution, 200-identity
proof batches and streaming exports reduce repeated scans without a new DB.
Cold inventory scans still read multi-gigabyte sources; this is offline tooling.

No new ingestion occurs in this milestone: existing raw/staged associations are
federated directly. Repeated queries/audits cannot inflate them. A fresh verified
SQLite backup remains mandatory **before any future actual migration/import**;
this read-only milestone does not claim that an older backup covers newer writes.

JVMG grants/access to an archive do not clear individual source/commercial or
redistribution rights. All JVMG traits remain held. The separately existing
licensed public export (official ACDB SQL + Wikidata only) is unchanged here and
is not a set of approved game answers. Do not publish research CSVs. No claims,
rights decisions, questions, rarity values, schedules or release assignments are
automatically approved. Production code never imports this offline module.
