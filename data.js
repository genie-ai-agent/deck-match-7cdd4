// Content model for the DeckMatch front page.
window.DM = {
  sides: {
    founder: {
      note: "You never see a fund that would have passed on stage or geography. Those are filtered out before ranking.",
      steps: [
        { h: "Upload the deck", p: "One PDF. Parsing pulls sector, stage, traction, raise amount, geography and team signals into a structured profile you can correct." },
        { h: "Confirm the profile", p: "Edit anything the parser got wrong. Round size, valuation expectation and revenue stay private until you share a match." },
        { h: "Get a ranked list", p: "Funds sorted by fit score, each with a written reason and the exact criteria you cleared or missed." },
        { h: "Share on your terms", p: "Nothing goes out automatically. You approve each share, and see when a fund opens the deck." }
      ]
    },
    investor: {
      note: "Thesis is free text plus structured fields. The free text is embedded so 'developer tools for regulated industries' actually matches a deck that never uses those words.",
      steps: [
        { h: "Write the criteria", p: "Thesis in your own words, plus stage, check size range, sector list, geography, ownership target and anti-portfolio rules." },
        { h: "Set the hard filters", p: "Stage, check size and geography act as gates. Everything else is scored, so a near-fit still surfaces with the gap flagged." },
        { h: "Review a scored queue", p: "New startups arrive ranked, deduped against your pipeline, with the deck summary above the fold." },
        { h: "Pass with a reason", p: "Every pass trains your profile. The engine learns what you actually fund versus what you said you fund." }
      ]
    }
  },
  weights: [
    { h: "Thesis similarity", pct: 35, p: "Embedding distance between the fund's thesis text and the deck's parsed problem, product and market narrative." },
    { h: "Stage and round fit", pct: 20, p: "Hard gate on stage, then scored on how the raise size sits inside the fund's typical check and ownership target." },
    { h: "Sector overlap", pct: 18, p: "Taxonomy match on primary and secondary sector, weighted toward the fund's most recent deals rather than its stated list." },
    { h: "Traction versus bar", pct: 15, p: "Revenue, growth or usage benchmarked against what that fund has historically funded at that stage." },
    { h: "Geography and structure", pct: 7, p: "Hard gate on jurisdiction and entity type where the fund requires it." },
    { h: "Behavioral signal", pct: 5, p: "Learned from opens, passes and reasons on both sides. Grows as the graph fills in." }
  ],
  demoScore: 91,
  reasons: [
    "Thesis overlap 0.88: deck's 'compliance tooling for mid-market banks' sits inside their regulated-infra thesis.",
    "Raise of $600k fits their $250k–$750k first-check band with room to lead.",
    "ARR of $18k/mo clears their pre-seed traction bar by 1.4x.",
    "Delaware C-corp, NYC based, inside their US & Canada mandate.",
    "Gap flagged: they prefer two technical co-founders, deck lists one."
  ],
  spec: [
    { h: "Accounts and two profile types", p: "Email or OAuth sign-in, then a founder or investor profile with separate fields, permissions and visibility rules.", tag: "Auth + DB" },
    { h: "Deck upload and parsing", p: "PDF to object storage, then extraction into structured fields with a human-correctable review step.", tag: "Storage + LLM" },
    { h: "Matching service", p: "Hard filters, then vector similarity on thesis text, then the weighted score above. Recomputed nightly and on profile edits.", tag: "Vector DB" },
    { h: "Two-sided queues", p: "Ranked lists for both sides with share approvals, pass reasons, open tracking and pipeline dedupe.", tag: "API" },
    { h: "Privacy controls", p: "Field-level visibility so revenue and valuation stay hidden until a founder approves a specific share.", tag: "Policy" },
    { h: "Feedback loop", p: "Passes and opens feed back into per-fund weights so stated thesis drifts toward revealed preference.", tag: "Jobs" }
  ]
};
