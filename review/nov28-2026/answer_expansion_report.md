# November 28 Ascent and Descent answer expansion

This branch adds 305 accepted answer entries across all 14 November 28 questions. It leaves question wording, selection order, existing answers and their rarity values, Top Answers, prior dates, scores, and leaderboards unchanged.

The source ledger is [answer_expansion_sources.csv](answer_expansion_sources.csv). It records a source URL and basis for every new entry. Database observations were used as leads and only joined to identities with an anime appearance. AniList Music-genre, Isekai-tag, Time-Manipulation-tag, and Vampire-tag results were filtered for released anime and question relevance. Candidate title labels are AniList English or romaji titles; duplicates were removed against existing names and aliases.

| Question | New answers |
|---|---:|
| `timed-v4-descent-9-fantasy-world` | 57 |
| `timed-v4-descent-9-hats` | 10 |
| `timed-v4-descent-9-martial-arts` | 15 |
| `timed-v4-descent-9-medical-professionals` | 12 |
| `timed-v4-descent-9-robots-androids` | 8 |
| `timed-v4-descent-9-superhuman-strength` | 23 |
| `timed-v4-descent-9-time-travel` | 9 |
| `timed-v4-wide-ascent-18-animal-companion` | 4 |
| `timed-v4-wide-ascent-18-ice` | 6 |
| `timed-v4-wide-ascent-18-illusions` | 2 |
| `timed-v4-wide-ascent-18-music` | 136 |
| `timed-v4-wide-ascent-18-royalty` | 1 |
| `timed-v4-wide-ascent-18-scar` | 10 |
| `timed-v4-wide-ascent-18-vampires` | 12 |

**Total: 305 new answers.**

The private knowledge database marks its source assertions as not independently verified for publication. The new character answers are editorial candidates supported by those assertions and the listed anime appearances. AniList genre and tag labels are source leads, not proof that every title meets the game wording in every episode. The scar and companion entries use linked published lists and were screened against existing answers. Further editorial fact review remains useful before production merge.

Validation: `node --test power-level/nov28.test.js` passes; `npm test` passes 384/384 with local loopback access; `npm run build` and `npm run ascent:integrity` pass. Real Chrome desktop and 390 px mobile playthroughs passed all seven rounds of both modes with new answers, score and saved-run restore. A direct comparison with `origin/main` confirms all pre-existing answer names, rarities, wording and order remain unchanged. `npm run ascent:release-check` is still blocked by the existing November 24 content, rarity, rights and novelty flags; this branch does not change those flags or publish an immutable release.
