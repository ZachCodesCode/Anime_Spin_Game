"""Reproduce the private December 4 popularity pilot and record its provenance.

No network access is performed. The input is a small, manually verified CSV of
character-profile observations kept outside the production repository.
"""
import argparse
import collections
import csv
import hashlib
import json
import sqlite3
import unicodedata
from pathlib import Path

SCORES = ((100, 10), (1000, 15), (5000, 20), (15000, 30),
          (40000, 45), (80000, 60), (150000, 75), (float('inf'), 85))
SUPPORTED = tuple(score for _, score in SCORES)
ROLE_SCORE = {'main': 30, 'secondary': 60, 'minor': 85}
METHOD = ('loved rank 50%, hated rank 20%, anime popularity 20%, role 10%; '
          'missing signals omitted and remaining weights normalized; rank '
          'weights multiplied by votes/(votes+50); combined estimate shrunk '
          'toward 85 by total_votes/(total_votes+100); nearest supported rarity')


def rank_score(rank):
    return next(score for ceiling, score in SCORES if rank <= ceiling)


def points(mode, rarity):
    if mode == 'descent':
        return 85 if rarity < 20 else 60 if rarity < 45 else 30 if rarity < 75 else 10
    return 100 if rarity == 100 else 85 if rarity >= 75 else 60 if rarity >= 45 else 30 if rarity >= 20 else 10


def estimate(row):
    loved = int(row['loved_rank'])
    hated = int(row['hated_rank']) if row['hated_rank'] else None
    loves = int(row['love_count'])
    hates = int(row['hate_count']) if row['hate_count'] else None
    weighted = [(0.5 * loves / (loves + 50), rank_score(loved)),
                (0.1, ROLE_SCORE[row['anime_role']])]
    if hated is not None and hates is not None:
        weighted.append((0.2 * hates / (hates + 50), rank_score(hated)))
    if row['anime_popularity_rank']:
        # The production pilot currently has no identity-resolved anime ranks.
        # A future verified source needs an explicit, separately calibrated map.
        raise ValueError('Anime-popularity mapping requires calibration')
    score = sum(weight * value for weight, value in weighted) / sum(weight for weight, _ in weighted)
    total_votes = loves + (hates or 0)
    score = 85 + (score - 85) * total_votes / (total_votes + 100)
    rarity = min(SUPPORTED, key=lambda value: (abs(value - score), -value))
    confidence = 'high' if total_votes >= 500 else 'medium' if total_votes >= 100 else 'low'
    return rarity, confidence, round(score, 3)


def identity_key(row):
    return (row['production_name'], row['question_id'])


def normalized(value):
    return ''.join(c for c in unicodedata.normalize('NFKD', value).lower() if c.isascii() and c.isalnum())


def write_database(database, matched, title_matches):
    db = sqlite3.connect(database, timeout=60)
    try:
        db.execute('PRAGMA busy_timeout=60000')
        with db:
            db.execute('''CREATE TABLE IF NOT EXISTS approved_daily_popularity_profiles (
                profile_id TEXT PRIMARY KEY, source_url TEXT NOT NULL UNIQUE,
                profile_title TEXT NOT NULL, anime_planet_loved_rank INTEGER,
                anime_planet_hated_rank INTEGER, love_count INTEGER, hate_count INTEGER,
                anime_role TEXT, associated_anime TEXT,
                associated_anime_popularity_rank INTEGER, retrieved_at TEXT NOT NULL)''')
            db.execute('''CREATE TABLE IF NOT EXISTS approved_daily_popularity_profile_links (
                profile_id TEXT NOT NULL, entity_id TEXT NOT NULL,
                PRIMARY KEY(profile_id, entity_id))''')
            db.execute('''CREATE TABLE IF NOT EXISTS approved_daily_anime_popularity_observations (
                observation_id TEXT PRIMARY KEY, entity_id TEXT NOT NULL,
                question_id TEXT NOT NULL, canonical_title TEXT NOT NULL,
                anime_popularity_rank INTEGER NOT NULL, source_url TEXT NOT NULL,
                retrieved_at TEXT NOT NULL, previous_rarity INTEGER NOT NULL,
                estimated_rarity INTEGER NOT NULL, methodology TEXT NOT NULL)''')
            db.execute('''CREATE TABLE IF NOT EXISTS approved_daily_popularity_observations (
                observation_id TEXT PRIMARY KEY, entity_id TEXT NOT NULL,
                question_id TEXT NOT NULL, canonical_name TEXT NOT NULL,
                anime_planet_loved_rank INTEGER, anime_planet_hated_rank INTEGER,
                love_count INTEGER, hate_count INTEGER, anime_role TEXT,
                associated_anime TEXT, associated_anime_popularity_rank INTEGER,
                source_url TEXT NOT NULL, retrieved_at TEXT NOT NULL,
                previous_rarity INTEGER NOT NULL, estimated_rarity INTEGER NOT NULL,
                rarity_confidence TEXT NOT NULL, rarity_methodology TEXT NOT NULL,
                identity_status TEXT NOT NULL)''')
            db.execute('''CREATE INDEX IF NOT EXISTS approved_daily_popularity_entity
                ON approved_daily_popularity_observations(entity_id, retrieved_at)''')
            evidence = collections.defaultdict(set)
            for entity_id, qid, payload in db.execute('SELECT entity_id, question_id, source_payload FROM approved_daily_evidence'):
                source = json.loads(payload)
                evidence[(source.get('production_name'), qid)].add(entity_id)
            for source, row in matched:
                entities = evidence[identity_key(row)]
                if len(entities) != 1:
                    raise ValueError(f'Knowledge identity is ambiguous: {identity_key(row)}: {entities}')
                entity_id = next(iter(entities))
                profile_id = hashlib.sha256(source['url'].encode()).hexdigest()
                db.execute('''INSERT OR IGNORE INTO approved_daily_popularity_profiles VALUES
                    (?,?,?,?,?,?,?,?,?,?,?)''', (
                    profile_id, source['url'], source['profile_title'], int(source['loved_rank']),
                    int(source['hated_rank']) if source['hated_rank'] else None,
                    int(source['love_count']), int(source['hate_count']) if source['hate_count'] else None,
                    source['anime_role'], source['associated_anime'],
                    int(source['anime_popularity_rank']) if source['anime_popularity_rank'] else None,
                    source['retrieved_at']))
                db.execute('INSERT OR IGNORE INTO approved_daily_popularity_profile_links VALUES (?,?)', (profile_id, entity_id))
                observation_id = hashlib.sha256(json.dumps([entity_id, row['question_id'], source['url'], source['retrieved_at']], separators=(',', ':')).encode()).hexdigest()
                db.execute('''INSERT OR IGNORE INTO approved_daily_popularity_observations VALUES
                    (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)''', (
                    observation_id, entity_id, row['question_id'], row['production_name'],
                    int(source['loved_rank']), int(source['hated_rank']) if source['hated_rank'] else None,
                    int(source['love_count']), int(source['hate_count']) if source['hate_count'] else None,
                    source['anime_role'], source['associated_anime'],
                    int(source['anime_popularity_rank']) if source['anime_popularity_rank'] else None,
                    source['url'], source['retrieved_at'], int(row['rarity']), int(row['proposed_rarity']),
                    row['confidence'], METHOD, source['identity_status']))
            for source, row in title_matches:
                entities = evidence[identity_key(row)]
                if len(entities) != 1:
                    raise ValueError(f'Anime identity is ambiguous: {identity_key(row)}: {entities}')
                entity_id = next(iter(entities))
                observation_id = hashlib.sha256(json.dumps([entity_id, row['question_id'], source['sourceUrl'], source['retrievedAt']], separators=(',', ':')).encode()).hexdigest()
                db.execute('''INSERT OR IGNORE INTO approved_daily_anime_popularity_observations
                    VALUES (?,?,?,?,?,?,?,?,?,?)''', (
                    observation_id, entity_id, row['question_id'], row['production_name'],
                    source['popularity'], source['sourceUrl'], source['retrievedAt'],
                    row['rarity'], row['proposed_rarity'],
                    'Exact title match to retained anime metadata; no calibrated cross-source title-to-rarity mapping, so existing rarity retained'))
    finally:
        db.close()


def run(candidate_csv, observation_csv, database, output_dir, anime_metadata_json=None):
    observations = list(csv.DictReader(open(observation_csv, newline='', encoding='utf-8')))
    source_by_url = {row['url']: row for row in observations if row['identity_status'] == 'verified'}
    metadata = json.loads(anime_metadata_json.read_text()) if anime_metadata_json else {}
    anime_by_name = {normalized(value['title']): value for value in metadata.values()
                     if isinstance(value.get('popularity'), int) and value.get('sourceUrl') and value.get('retrievedAt')}
    if len(source_by_url) != 30:
        raise ValueError('Expected 30 distinct identity-verified observations')
    rows = list(csv.DictReader(open(candidate_csv, newline='', encoding='utf-8')))
    if len(rows) != 21064:
        raise ValueError(f'Unexpected December 4 bank size: {len(rows)}')
    matched = []
    title_matches = []
    by_question = collections.defaultdict(lambda: {'previous': collections.Counter(), 'proposed': collections.Counter(), 'matched': 0, 'fallbacks_replaced': 0, 'supported_85': 0, 'fallbacks_remaining': 0, 'unverified_popularity_estimates': 0})
    by_type = collections.defaultdict(lambda: {'total': 0, 'matched': 0, 'title_metric_matches': 0, 'changed': 0, 'fallbacks_remaining': 0, 'unverified_popularity_estimates': 0})
    comparison = []
    for row in rows:
        old = int(row['rarity'])
        fresh = row['import_action'] == 'UPSERT_APPROVED_EXPANSION'
        source = next((source_by_url.get(url) for url in row['anime_planet_profile_urls'].split(' | ') if url in source_by_url), None) if fresh and row['answer_type'] == 'character' else None
        title_source = anime_by_name.get(normalized(row['production_name'])) if fresh and row['answer_type'] == 'anime_title' else None
        if source and row['production_name'] != source['name']:
            source = None
        if source:
            new, confidence, score = estimate(source)
            reason = 'verified_character_popularity_pilot'
        else:
            new, confidence, score = old, 'existing' if not fresh else 'fallback', None
            reason = 'baseline_preserved' if not fresh else 'no_verified_popularity_signal'
        row['proposed_rarity'] = new
        row['confidence'] = confidence
        if source:
            matched.append((source, row))
        if title_source:
            title_matches.append((title_source, row))
        summary = by_question[(row['mode'], row['topic'], row['question_id'])]
        summary['previous'][old] += 1
        summary['proposed'][new] += 1
        if source:
            summary['matched'] += 1
            summary['fallbacks_replaced'] += old == 85 and new != 85
            summary['supported_85'] += old == 85 and new == 85
        elif fresh and old == 85:
            summary['fallbacks_remaining'] += 1
        if fresh and not source:
            summary['unverified_popularity_estimates'] += 1
        if fresh:
            group = by_type[row['answer_type']]
            group['total'] += 1
            group['matched'] += bool(source)
            group['title_metric_matches'] += bool(title_source)
            group['changed'] += new != old
            group['fallbacks_remaining'] += not source and old == 85
            group['unverified_popularity_estimates'] += not source
        comparison.append({
            'mode': row['mode'], 'topic': row['topic'], 'question_id': row['question_id'],
            'name': row['production_name'], 'answer_type': row['answer_type'],
            'import_action': row['import_action'], 'previous_rarity': old, 'proposed_rarity': new,
            'previous_points': points(row['mode'], old), 'proposed_points': points(row['mode'], new),
            'loved_rank': source['loved_rank'] if source else '',
            'hated_rank': source['hated_rank'] if source else '',
            'love_count': source['love_count'] if source else '',
            'hate_count': source['hate_count'] if source else '',
            'anime_role': source['anime_role'] if source else '',
            'associated_anime_popularity_rank': source['anime_popularity_rank'] if source else '',
            'anime_title_popularity_rank': title_source['popularity'] if title_source else '',
            'anime_title_popularity_source_url': title_source['sourceUrl'] if title_source else '',
            'anime_title_popularity_retrieved_at': title_source['retrievedAt'] if title_source else '',
            'source_url': source['url'] if source else '',
            'retrieved_at': source['retrieved_at'] if source else '',
            'confidence': confidence, 'method': reason, 'unrounded_estimate': score if score is not None else ''})
    output_dir.mkdir(parents=True, exist_ok=True)
    with open(output_dir / 'dec04-rarity-comparison.csv', 'w', newline='', encoding='utf-8') as file:
        writer = csv.DictWriter(file, comparison[0].keys())
        writer.writeheader()
        writer.writerows(comparison)
    report = {
        'date': '2026-12-04', 'candidate_rows': len(rows),
        'new_candidates': sum(x['total'] for x in by_type.values()),
        'matched_rows': len(matched), 'matched_character_identities': len({source['url'] for source, _ in matched}),
        'unverified_popularity_estimates': sum(x['unverified_popularity_estimates'] for x in by_type.values()),
        'anime_title_metric_matches': len(title_matches),
        'identity_mismatches': [{'name': x['name'], 'profile_title': x['profile_title'], 'url': x['url']} for x in observations if x['identity_status'] != 'verified'],
        'methodology': METHOD, 'question_distributions': [
            {'mode': mode, 'topic': topic, 'question_id': qid,
             **{key: dict(sorted(value.items())) if isinstance(value, collections.Counter) else value for key, value in stats.items()}}
            for (mode, topic, qid), stats in by_question.items()],
        'answer_type_statistics': dict(by_type),
        'examples': [next(x for x in comparison if x['source_url'] == source['url']) for source in observations if source['identity_status'] == 'verified'],
    }
    (output_dir / 'dec04-rarity-comparison-report.json').write_text(json.dumps(report, indent=2, ensure_ascii=False) + '\n')
    write_database(database, matched, title_matches)
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    for arg in ('candidate-csv', 'observation-csv', 'database', 'output-dir'):
        parser.add_argument('--' + arg, type=Path, required=True)
    parser.add_argument('--anime-metadata-json', type=Path)
    args = parser.parse_args()
    result = run(args.candidate_csv, args.observation_csv, args.database, args.output_dir, args.anime_metadata_json)
    print(json.dumps({key: result[key] for key in ('candidate_rows', 'new_candidates', 'matched_rows', 'matched_character_identities', 'answer_type_statistics')}, sort_keys=True))
