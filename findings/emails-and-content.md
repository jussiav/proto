# Emails and content

Transactional emails (in the codebase), marketing lifecycle emails (SendGrid and
Klaviyo, outside it), CMS copy, and copy that reaches dealerships.

### EML-01 · Marketing lifecycle emails still promise a review call
- **Status:** Reported · **Type:** Copy · **Severity:** Medium
- **Where:** SendGrid lifecycle emails to consumer sellers (draft nurture, photo tips, asking-price help, "soitamme sinulle pian"), one of them in a subject line
- **Found:** 2026-09-07, Review/No review initiative, change 5
- **Evidence:** Not in the codebase. Selective review calling means many sellers are never called, so a promised call becomes a wait that never ends.
- **Next step:** With Marketing. The brief is change 5 on the Review/No review design spec (`design-specs/review-no-review.html`).
- **Touches:** Review/No review, Seller intent phase 2

### EML-02 · Two transactional emails are only true while review works as it does today
- **Status:** Watching · **Type:** Copy
- **Where:** Email verification for a new seller ("…ja tiimimme on tarkastanut ilmoituksesi", our team has checked your listing); missing-photos reminder ("asiantuntijamme kanssa käymäsi puhelun mukaisesti", as agreed in your call with our expert)
- **Found:** 2026-09-07, Review/No review change 4, closed with no change
- **Re-opens if:** listings stop being checked before publishing (verification email), or photo chasing is automated rather than triggered by an advisor after a call (reminder).
- **Touches:** Review qualification engine (BO-01), any automation of photo reminders

### EML-03 · Rejection email's link target is unknown
- **Status:** Open · **Type:** UX
- **Where:** The email a seller gets when an advisor rejects their ad
- **Found:** 2026-09-30, Seller edits before review assessment
- **Evidence:** Sent as the Klaviyo event `TenderRequestDraftRejected`, so the button target lives in Marketing's template, not in the codebase. Wherever it points, the seller lands on the funnel's saved-position behaviour (FUN-06).
- **Next step:** Ask Marketing for the link target. It should point at the edit entry, not the list.
- **Touches:** Seller edits before review

### EML-04 · Support FAQ links the support address as a page path
- **Status:** Open · **Type:** Defect · **Severity:** Low
- **Where:** Support page (/tuki) FAQ, two answers
- **Found:** 2026-09-07, transcribing the CMS FAQ for Review/No review change 3
- **Evidence:** The CMS authors the link as `/mailto:tiimi@autovex.fi`. The leading slash makes it a relative page link, so clicking the address goes nowhere.
- **Next step:** One-character fix in the CMS entry. Re-check the live page; not verifiable from a code dump.

### EML-05 · Dealer-facing asking price: one email shows it, and the first-bid minimum reveals it
- **Status:** Reported · **Type:** UX · **Severity:** Medium
- **Where:** Dealership side: the daily "new leads" email (the only dealer email with a euro asking price), the minimum first bid shown in the bid field and its error, two negotiation emails that use the word "pyyntihinta" for the seller's counter offer
- **Found:** 2026-09-23, audit for Asking price removal; dealer emails re-checked 2026-09-24
- **Evidence:** Since the 2026-11-24 snapshot a consumer listing's asking price is hidden from dealers in the UI and API: the search teaser's photo label, the listing page's figures, and searching and sorting by it are gone for C2B, and only the seller themselves still gets the value. What is left: the new-leads email still prints each car's asking price ("Pyyntihinta 12 000 €"), and the minimum first bid is still derived from it, shown to dealers unless a release flag hides it. None of these dealer emails appears in Filament's Transactional Emails preview, which is why they were hard to find.
- **Last checked:** prod snapshot 2026-11-25. The UI and API part is fixed; the email and the minimum first bid are still present
- **Next step:** Handed to the team 2026-09-24. The new-leads email and the first-bid minimum are what is left.
- **Touches:** Asking price removal, dealership squad work

### EML-06 · Which auction-ended email a seller gets depends on an asking price they no longer see
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** The three emails a consumer seller can get when their auction ends with offers. Only one is sent. The email tool shows them as one group: "Tarjouskilpailu on päättynyt. Katso saamasi tarjous!", "Tarjouskilpailu päättyi, katso tarjoukset autostasi [reg. no]!" and "[first name], tarjouskilpailusi on päättynyt! Siirry hyväksymään tarjous"
- **Found:** 2026-11-12, re-checking the email tool against the 2026-11-11 dump
- **Evidence:** The auction-ended notification compares the highest offer with the request's asking price. Under 90 % of it the seller gets "Mikäli olet tyytyväinen lopputulokseen, käythän hyväksymässä tarjouksen pian." From 90 % up they are told "sait autostasi mahtavan tarjouksen!", in two emails whose bodies are identical and whose subjects differ (just under, and at or above, the asking price). No screen after the price step shows the consumer seller their asking price any more (Asking price removal). For a reviewed car the advisor sets it in the review call, and an ad that publishes without one gets the price estimate in its place. So whether an offer is called "mahtava" rests on a number the seller may not know, or never gave. The text message that can go with a rejection (OfferRejected, OfferAutoRejected, FinalOfferRejected) uses the asking price too: it is sent only when the highest offer is at least 80 % of it
- **Last checked:** prod snapshot 2026-11-25, present
- **Next step:** Decide what picks the email when the asking price is not something the seller sees: one email for every auction with offers, or a reference the seller does see. A copy and logic change, with no proposal yet
- **Touches:** Asking price removal, Informed decision (its result block judges the offer on the decision page by a different reference)
