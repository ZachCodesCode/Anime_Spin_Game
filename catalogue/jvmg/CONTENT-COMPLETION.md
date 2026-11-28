# Offline content completion audits

These commands extend the existing knowledge/research workflow. They do not create
another character database, approve claims, assign rarity, or modify gameplay.
All research inputs are read-only and all output must remain in `catalogue/private`.

Start on the explicitly authorized content-completion branch based on current main.
Check disk space and verify the existing SQLite online-backup receipt, physical
backup checksum, original source state and table counts before any source update.
An online backup can have different physical header bytes from its live source;
compare its checksum to its own receipt, not a false source-file hash equality.
Never duplicate a multi-gigabyte backup unnecessarily or overwrite a receipt.

## Baseline and identity review

Use `python3 -B catalogue/jvmg/completion.py profiles --knowledge PRIVATE_SQLITE
--output catalogue/private/NEW-AUDIT/before`. This independently measures distinct
current positive character/trait/value triples, source observations, per-profile
coverage, missing groups and the ten Straw Hat profiles. A trait's absence means
unknown. Source-trusted data is not independently verified or answer-approved.

Use the `reconcile` subcommand with the same `--knowledge`, plus `--stage
catalogue/private/phase6/rdf-stage/staging.sqlite` and a new private `--output`.
It reuses existing provider bindings, documentary JVMG clusters, normalized names,
source work references and source-native identifier predicates. Names alone never
merge. Name plus work candidates and cluster links remain individual-review leads.
Direct source identifiers must also corroborate existing names and avoid conflicting
crosswalks. Identity certainty never clears source/adaptation/trait restrictions.
Every unresolved record retains a separate permission-held disposition. Do not
call an unresolved visual-novel record a unique new anime character or interpret
missing anime evidence as proof it never appears in anime.

Batches are bounded with `--batch-size 2000`; `--stop-after-batches N` supports a
controlled checkpoint. Resume with identical inputs/output. Checksummed batches
must match the immutable input fingerprint. Changed source/mapping/identity inputs
require a new directory; never overwrite prior reviews. No canonical identities
or source bindings are admitted by this command.

## Trait coverage and question leads

`python3 -B catalogue/jvmg/completion_coverage.py --stage PRIVATE_STAGE --knowledge
PRIVATE_SQLITE --output catalogue/private/NEW-AUDIT/coverage` reassesses each mapped
proposal, measures native and canonical concepts, reports the requested thresholds,
and executes eight compound queries using the existing context engine. SQLite
reads use a consistent transaction. Existing staging edges retain exact provenance;
claim keys link audit rows to those edges without copying a second knowledge store.

Unknown adaptation/form/time context is explicit; a raw co-occurrence result is
not a confirmed simultaneous depiction. Strict known-context queries cannot return
unknown-context records. Rights-cleared, source-supported and answer-approved counts
are different. Private JSON/CSV proposals must retain source links, context/rights
status, historical-duplicate checks and editorial rarity status. No live answer
bank or historical schedule is changed by an audit.

## Permitted source refresh

Reuse `catalogue/enrichment/wikidata-collect.js`: its existing cache/checkpoint,
serial official API requests, maxlag/backoff and bounded batches remain authoritative.
Select established Wikidata IDs independently from existing bindings; do not label
JVMG-selected records clean-room independent. It now collects referenced units and
already-supported supplemental property targets so missing labels do not erase
previously supported facts.

Prepare through the existing `knowledge.prepare` adapter without writing the store.
Run `wikidata-delta.py --knowledge PRIVATE_SQLITE --prepared PRIVATE_PREPARED
--snapshot PRIVATE_SNAPSHOT --output catalogue/private/NEW-DELTA`. It verifies
snapshot provenance/checksum and selects only additive updates to established IDs.
Records with lost/context-changed trusted facts, changed bindings or identity holds
go to a private review queue. The same input produces the same selection.

Reprepare the selected snapshot with the existing adapter, verify the database
state and backup receipt, then use the existing SQLite writer and retry it to prove
idempotency. Human/factual approval stays false. A whole Phase 7 rollback uses the
verified pre-phase backup and preserved source jobs; never reset or delete histories
as an incidental retry.

Explicit revisioned Wikidata P1441 appearances and anime-specific P31 evidence are
retained in source profile metadata, separately from merged private identity credits.
Franchise membership alone, unknown or form/time qualifiers and manga work types do
not establish anime eligibility. Explicit cameo (P2868/Q191796) and performance
(P175) qualifiers preserve the appearance link and raw qualifier provenance; they
never establish a trait in that adaptation. Unknown qualifier values stay excluded. Public export may use this original CC0 evidence;
it must never borrow Tenrai/private credits or JVMG permissions. Missing original
source metadata stays unknown.

Regenerate the authorized public dataset only through the existing rights-filtered
exporter. Validate manifest/schema/checksums, compare coverage, bootstrap and query
using the established interface, and verify identical re-export leaves files alone.
Do not include private ledgers, biographies, raw RDF, credentials or restricted
research. Final Git publication, editorial approvals and production release remain
manual operations.

## Refining completed identity audits

Use `completion.py refine --knowledge PRIVATE_SQLITE --stage PRIVATE_STAGE --base
PRIVATE-COMPLETED-AUDIT --snapshot PRIVATE-OFFICIAL-WIKIDATA-SNAPSHOT --held
PRIVATE-HELD-REFRESHES --output PRIVATE-NEW-REFINEMENTS` to append newly documented
P7013 crosswalks without rerunning or overwriting completed batches. It verifies the
baseline batch hashes, uses established QID bindings and documented names, excludes
held source identities and refuses contradictory crosswalks. Licensed identity
corroboration does not license JVMG traits. Original source forms and all rights and
adaptation holds remain intact; no canonical binding is written.

Wikidata normalization version 2 marks the source-native anime evidence contract.
Older prepared streams and ingested histories remain intact and replayable as their
original bytes. When preparing an old source snapshot with the new adapter, choose
a new prepared output; header mismatch must fail rather than silently reuse stale
normalization. This is source preparation versioning, not activation of gameplay
question-bank versioning.
