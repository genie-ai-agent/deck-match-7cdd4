# DeckMatch — backend spec

## Entities

**User** — id, email, auth provider, role (`founder` | `investor` | `both`).

**Startup profile** — company, one-liner, sector (primary + secondary), stage, geography/jurisdiction,
entity type, team (count, technical count, prior exits), traction (mrr/arr, growth %, users),
raise amount, valuation expectation, deck file ref, parsed summary, embedding.
Field-level visibility flags (revenue, valuation default private).

**Investor profile** — fund name, thesis (free text), stage list, check size min/max, target ownership %,
sectors, geographies, jurisdiction requirements, anti-portfolio rules (exclusions), lead/follow,
recent deals, embedding of thesis text.

**Match** — startup_id, investor_id, score, subscores, reasons[], hard-filter result, state
(`new` | `shared` | `opened` | `passed`), pass reason.

## Pipeline

1. **Upload** — PDF to object storage (signed URLs, virus scan, 25MB cap).
2. **Parse** — LLM extraction into the startup profile schema; return confidence per field;
   founder reviews and corrects before the profile goes live.
3. **Embed** — deck narrative and investor thesis into the same vector space.
4. **Filter** — hard gates: stage, check size vs raise, geography/jurisdiction, exclusions.
5. **Score** — weighted: thesis similarity 35, stage/round fit 20, sector overlap 18,
   traction vs bar 15, geography/structure 7, behavioral 5.
6. **Explain** — generate the per-match reason lines, including flagged gaps.
7. **Recompute** — nightly batch plus on-edit invalidation.

## Surfaces

- Founder: profile editor, deck upload + review, ranked investor list, per-match share approval, open tracking.
- Investor: criteria editor, scored inbound queue, pass-with-reason, pipeline dedupe.
- Both: notifications, saved lists.

## Non-negotiables

- Nothing is shared without explicit founder approval per investor.
- Private fields never appear in an unshared match card, including in the reason text.
- Pass reasons and opens feed per-fund weight adjustment (revealed vs stated preference).
- Rate limits on upload and on outbound shares.
