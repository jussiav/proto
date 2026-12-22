# Emails and content

Transactional emails (in the codebase), marketing lifecycle emails (SendGrid and
Klaviyo, outside it), CMS copy, and copy that reaches dealerships.

### EML-01 · Marketing lifecycle emails still promise a review call
- **Status:** Reported · **Type:** Copy · **Severity:** Medium
- **Where:** SendGrid lifecycle emails to consumer sellers (draft nurture, photo tips, asking-price help, "soitamme sinulle pian"), one of them in a subject line
- **Found:** 2026-09-07, Review/No review initiative, change 5
- **Evidence:** Not in the codebase. Selective review calling means many sellers are never called, so a promised call becomes a wait that never ends. Since 2026-12-17 the funnel no longer asks for an asking price, so the asking-price help may be out of date; whether it is still sent was not checked.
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

### EML-05 · Dealer-facing asking price: the first-bid minimum still reveals it, and dealers can filter by it again
- **Status:** Reported · **Type:** UX · **Severity:** Medium
- **Where:** Dealership side: the minimum first bid shown in the bid field and its error; the search filter "Hinta" and saved searches, including the daily "new leads" email, which narrows each dealer's leads by a saved price range
- **Found:** 2026-09-23, audit for Asking price removal; dealer emails re-checked 2026-09-24
- **Evidence:** Since the 2026-11-24 snapshot a consumer listing's asking price is hidden from dealers in the UI and API: the search teaser's photo label, the listing page's figures, and sorting by it are gone for C2B, and only the seller themselves still gets the value. Since the 2026-12-03 snapshot the new-leads email no longer prints each car's asking price (it used to read "Pyyntihinta 12 000 €"), and the two negotiation emails that called the seller's counter offer "pyyntihinta" now say "vastatarjous" ("Katso vastatarjous!", "AutoVex – Myyjän lopullinen vastatarjous"). What is left: the minimum first bid is still derived from the asking price and shown to dealers unless a release flag hides it. And the same snapshot brings back the dealers' price range filter: outside the B2B active tab dealers can again filter C2B ads by asking price, labelled "Hinta" (`tender.filter.price`), as before the 2026-11-24 change; saved searches keep the range, and the new-leads email narrows its leads by it and lists it as "Hinta" among the search criteria. None of these dealer emails appears in Filament's Transactional Emails preview, which is why they were hard to find.
- **Last checked:** prod snapshot 2026-12-21, both still present. The price behind them is no longer one the seller gave: it is AutoVex's estimate (BO-02)
- **Next step:** Handed to the team 2026-09-24. The first-bid minimum is what is left of the original list; whether dealers should filter by a price the seller's ad no longer shows is for the team, as the filter was brought back deliberately.
- **Touches:** Asking price removal, dealership squad work

### EML-06 · Which auction-ended email a seller gets depends on a price they never gave
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** The three emails a consumer seller can get when their auction ends with offers. Only one is sent. The email tool shows them as one group: "Tarjouskilpailu on päättynyt. Katso saamasi tarjous!", "Tarjouskilpailu päättyi, katso tarjoukset autostasi [reg. no]!" and "[first name], tarjouskilpailusi on päättynyt! Siirry hyväksymään tarjous"
- **Found:** 2026-11-12, re-checking the email tool against the 2026-11-11 dump
- **Evidence:** The auction-ended notification compares the highest offer with the request's asking price. Under 90 % of it the seller gets "Mikäli olet tyytyväinen lopputulokseen, käythän hyväksymässä tarjouksen pian." From 90 % up they are told "sait autostasi mahtavan tarjouksen!", in two emails whose bodies are identical and whose subjects differ (just under, and at or above, the asking price). Since the 2026-12-17 snapshot no consumer seller gives an asking price: it is AutoVex's own estimate, the advisor's or the automatic one (BO-02), and no screen shows it. So whether an offer is called "mahtava" rests on a number the seller never gave and does not know. The text message that can go with a rejection (OfferRejected, OfferAutoRejected, FinalOfferRejected) uses the asking price too: it is sent only when the highest offer is at least 80 % of it
- **Last checked:** prod snapshot 2026-12-21, present, and now true for every consumer ad
- **Next step:** Decide what picks the email when the asking price is not something the seller sees: one email for every auction with offers, or a reference the seller does see. A copy and logic change, with no proposal yet
- **Touches:** Asking price removal, Informed decision (its result block judges the offer on the decision page by a different reference)

### EML-07 · The missing-photos email does not say which photos are missing
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Transactional email ":first_name, lisää vielä puuttuvat kuvat", sent when an advisor rejects with "Reject: Ad quality"
- **Found:** 2026-12-08, reading prod snapshot 2026-12-03 while planning the mandatory service book photos test
- **Evidence:** The email asks the seller to add the missing photos "asiantuntijamme kanssa käymäsi puhelun mukaisesti" and links to the photos step. Which photos the call asked for is not stored, so the email cannot name them, and the photos step does not either. A seller who forgot the call does not know what to add
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Store what the advisor asked for and name it in the email and on the photos step (with FUN-26). The mandatory service book photos test lives with this (2026-12-08)
- **Touches:** Mandatory service book photos, review call process

### EML-08 · A Klaviyo email tells sellers a counter offer does not bind them
- **Status:** Open · **Type:** Copy · **Severity:** Medium
- **Where:** Klaviyo flow "C. Auction ended", message "Email 1: Auction ended <90%" (subject "[first name], tarjous odottaa profiilissasi"), sent to a consumer seller whose highest offer is under 90 % of the asking price
- **Found:** 2026-12-09, reading Klaviyo (read only) while reviewing the asking price sunset branch
- **Evidence:** The email's counter-offer paragraph says "Vastatarjous ei sido sinua mihinkään ja aiempi tarjous pysyy edelleen voimassa" (a counter offer doesn't bind you, and the earlier offer stays valid). The second half is true; the first is not. In production a dealership can accept the seller's counter offer, which runs the same acceptance as the seller's own accept and closes the sale at the counter price. The negotiation modal says so at the moment of sending ("Autoliike voi hyväksyä vastatarjouksesi, jolloin kaupat syntyvät", `negotiation.counter_offer_outcomes`), so a seller who reads both gets two answers
- **Last checked:** Klaviyo 2026-12-09, present. Not in the codebase, so prod snapshots do not show it
- **Next step:** Marketing rewords the sentence, for example to "Aiempi tarjous pysyy voimassa, vaikka tekisit vastatarjouksen", and searches their other templates for it. Only this message was read; the flow's other branches (90-100 %, over 100 %) and its reminder emails were not
- **Touches:** Marketing's Klaviyo flows; the negotiation copy shipped with Enhanced negotiations

### EML-09 · The FAQ gives the wrong reason for the second offer
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Offers page and decision page FAQ, "Näenkö tarjoukset kilpailutuksen aikana?"
- **Found:** 2026-12-16, checking the rule for the Decision onboarding initiative
- **Evidence:** The answer says the seller may see an alternative offer "mikäli toivot auton noutoa kotoasi". The seller's wish decides nothing: `resolveSelectedOffers.js` shows the second highest offer when the highest one does not include pickup, and the second may not include pickup either.
- **Last checked:** prod snapshot 2026-12-21 (code); FAQ text as transcribed in the prototype, not re-read from the CMS
- **Next step:** One sentence in the CMS, e.g. the onboarding's "Jos siihen ei kuulu auton noutoa, näet myös toiseksi korkeimman."
- **Touches:** Decision onboarding

### EML-10 · Klaviyo is still told whether a seller gave an asking price, and no seller can
- **Status:** Open · **Type:** Cleanup · **Severity:** Low
- **Where:** The Klaviyo events sent while an ad is a draft (unfinished, waiting for review, rejected), property `asking_price_filled`
- **Found:** 2026-12-22, checking what is left of the asking price after it left the funnel
- **Evidence:** `KlaviyoHelper::prepareTenderRequestDraftItems` sends 1 or 0 for whether the draft has an asking price. Since the 2026-12-17 snapshot no consumer seller can give one, and a price sent by the browser is ignored, so the value stays 0 until an advisor prices the ad in review. A Marketing flow that splits on it, for example to remind sellers of a missing asking price, would treat every unfinished ad as missing one. Whether any flow uses it was not checked: Klaviyo was not signed in
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Marketing checks whether a flow or segment uses `asking_price_filled`; if none does, the developers drop it from the event
- **Touches:** Asking price removal, EML-01
