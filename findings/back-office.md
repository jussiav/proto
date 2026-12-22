# Back office

Filament (advisor tools), review booking, the review qualification engine, and
experiment registration.

### BO-01 · In `enabled` mode the review engine overrides the segment rules instead of refining them
- **Status:** Watching · **Type:** Defect · **Severity:** Medium
- **Where:** Review qualification engine, Filament → Tender Review Settings → Review Algorithm
- **Found:** 2026-09-07, reading the dump for Review/No review
- **Evidence:** For the live slice, `DecideViaQualificationEngine` returns the engine's answer without passing on to the legacy rules. The team's stated intent is that the filters stay in priority and the engine only adds fidelity within them. The mode and live percentage are editable in Filament by anyone with access to that page.
- **Last checked:** prod snapshot 2026-12-21, still present. Since the 2026-10-29 dump the skip-segment rule (BO-07) runs before the engine, so an ad in an active skip segment publishes whatever the engine would decide; since the 2026-12-17 snapshot an ad without a price estimate goes to review whatever any rule decided
- **Re-opens if:** someone moves the mode from `evaluate` to `enabled`.
- **Touches:** Review/No review, Seller intent phase 2

### BO-02 · Every consumer ad's price is AutoVex's estimate, and it still sets dealers' first bid
- **Status:** Watching · **Type:** UX
- **Where:** Every published consumer ad
- **Found:** 2026-09-07, reading the dump
- **Evidence:** Since the 2026-12-17 snapshot no consumer seller is asked for a price. `PublishDraft` fills an empty `asking_price` once, at publish: the advisor's estimate for a reviewed ad, the GT-X estimate otherwise, and records which (`price_type`). Before that only ads published without review got the estimate this way. An ad with no estimate goes to review instead of publishing without a price. The price no longer caps the seller's counter offer (DEC-05) and dealers do not see it as a figure, but it still sets the minimum first bid, answers dealers' "Hinta" filter (EML-05) and picks the seller's auction-ended email (EML-06)
- **Last checked:** prod snapshot 2026-12-21, widened from unreviewed ads to every consumer ad, by design
- **Touches:** Asking price removal, negotiation ceiling test

### BO-03 · Reviewable Drafts shows no plate or car
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Filament → Reviewable Drafts
- **Found:** 2026-10-22, PR 2546 Design QA
- **Evidence:** Three columns only: calls, added for review, drafts for user. Matching a row to an ad means comparing timestamps. Tender Request Drafts also opens filtered to "Status: OPEN", which hides drafts in review or queued.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Advisors may not need it (they book by queue order), so ask before changing. It mainly hurts testing.

### BO-04 · Advisors can't see what a seller edited before the call
- **Status:** Open · **Type:** Opportunity
- **Where:** Filament review page
- **Found:** 2026-10-05, out of scope for Seller edits before review
- **Evidence:** With edits before review, the ad an advisor opens may differ from the one submitted. The design spec lists showing this, ideally with what changed, as optional and outside scope. Since the 2026-12-07 build each seller save during an edit is logged with its old and new values (`LogSellerEdit`, log `seller_edit`), and the draft's history page in Filament ("Tender Request Draft History") lists it. The review page itself still says nothing, so an advisor sees the edit only by opening the history.
- **Last checked:** prod snapshot 2026-12-21, narrowed
- **Next step:** A hint on the review page that the seller edited the ad, linking the history.
- **Touches:** Seller edits before review

### BO-05 · The review decision is not re-run after a seller edit
- **Status:** Watching · **Type:** UX
- **Where:** Review routing for edited ads
- **Found:** 2026-10-05, team decision for Seller edits before review
- **Evidence:** Decided: follow the data on edited ads first, which is why every seller save after the decision is recorded. The review algorithm scores the ad as submitted, so edits bias its results (sellers fix weak photos, service history or price).
- **Last checked:** prod snapshot 2026-12-21: the edit shipped with its record (activity log `seller_edit`, old and new values per save); the decision is still not re-run
- **Next step:** The record exists since 2026-12-07. Check how many edited ads there are and whether a re-run is worth building.
- **Touches:** Seller edits before review, Review qualification engine

### BO-06 · Three experiments are registered with nothing reading them
- **Status:** Open · **Type:** Cleanup
- **Where:** `VwoExperiment` enum and `config/vwo.php`: `73_combi`, `91_combi`, `93_combi`
- **Found:** 2026-09-07, experiment review
- **Evidence:** Still registered; the only consumers copy their cookie and list them in a Filament widget. No frontend or backend check reads them. `93_combi` (remove service book upload) was registered on 2026-05-08 as a flag only, described as removing the service book upload "from the decision page" (probably meaning the funnel's photos step), and no screen ever read it. It was recorded as not progressing by the team's call on 2026-09-07, but on 2026-12-08 its status was unclear to UX: whether a VWO campaign for it ever ran, and whether it should be deleted, is a question for the developers. It tests the opposite of the mandatory service book photos idea (2026-12-08), so it should go before that test starts.
- **Last checked:** prod snapshot 2026-12-21, still present. The 2026-12-03 snapshot only registered `120_combi` (delivery vs pickup); the 2026-12-07 build removed `104_combi` and documented `91_combi` as a test and staging fixture that a unit test relies on, so that one is not unused. The other two are unchanged

### BO-07 · Skip-review segments publish ads the funnel treated as reviewable
- **Status:** Fixed (prod snapshot 2026-12-17) · **Type:** UX · **Severity:** Medium
- **Where:** Filament → Tender Review Settings → "Skipped from Review"; the price step and what dealers see for the ads it routes
- **Found:** 2026-11-02, reading prod dump 2026-10-29 while re-checking the register
- **Evidence:** A new rule, `PublishIfSkipSegment`, runs at publish before the review engine: an ad inside the Allowed for Review band that also matches an active skip segment (fuel types, model year, mileage and GT-X estimate ranges; ads without an estimate never match) goes live without a review call. The funnel's `can_review` is still computed from the older rules only, so for these cars the price step asks the optional estimate rather than the required asking price, and publishing then copies `price_estimation` into `asking_price` (BO-02). The machine estimate then sets the dealers' minimum first bid and answers their "Hinta" filter as if it were the seller's price, though the seller was never asked for one. (Dealers used to see it as the seller's "Pyyntihinta": in the UI until the 2026-11-24 snapshot, in the new-leads email until the 2026-12-03 one.) The settings ship with no segments; they are added by hand in Filament, so nothing changes until someone adds one. Each routing decision is now tracked with its reason (`drafts.review_routed`).
- **Last checked:** prod snapshot 2026-12-17: fixed by removing the price questions. The funnel no longer shows a seller whether the ad counts as reviewable, so a skip segment can no longer contradict it; the price such an ad gets is BO-02
- **Touches:** Review/No review, Seller intent phase 2, Asking price removal, BO-01, BO-02
