# Funnel

Front page hero, the ad creation funnel (equipment → service → photos → price →
contact), and the waiting and success screens after submitting. Includes
editing an ad before review (PR 2546).

### FUN-01 · Front page shows the "finish your ad" hero for an ad that is already submitted
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Front page hero for a returning seller whose latest ad is in review or waiting for email verification
- **Found:** 2026-10-22, PR 2546 Design QA
- **Evidence:** The hero reads "Laitetaan Corolla liikkeelle! Viimeistele tarjouspyyntö ja saat oikeita tarjouksia autoliikkeiltä." (Let's get the Corolla moving! Finish your listing…) with "Tee uusi tarjouspyyntö (Nykyinen tarjouspyyntösi poistetaan)" (Make a new listing; your current one will be deleted). `useExistingDraft.js` drops the stored draft only when it is `published`, expired or fails to refresh. The "will be deleted" note is not true for a submitted ad: the button only starts a new draft. Since the 2026-11-20 snapshot, a new draft for the same car is refused at creation while the first ad is in review or waiting for email verification, so following that button with the same car ends in "Auton lisääminen ei onnistunut. Tarkistathan ettei autostasi ole jo tehty tarjouspyyntöä." under the plate field.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Show this hero only for unfinished drafts, or give submitted ads their own state. The proto has a proto-only "under review" hero for this case (see `CLAUDE.md`, Review segment).
- **Touches:** Seller edits before review (an in-review ad is now editable, so "finish your listing" reads even more like a task)

### FUN-02 · Waiting-screen car card shows the make without the model right after submitting
- **Status:** Open · **Type:** Defect · **Severity:** Low
- **Where:** Waiting screen (funnel success), car card in the right column, first load after submit
- **Found:** 2026-10-22, PR 2546 Design QA
- **Evidence:** Card reads "Toyota" instead of "Toyota Corolla". `Preview.vue` looks the names up in make and model lists by id and falls back to an empty string when the model list is not loaded on that screen.
- **Last checked:** prod snapshot 2026-12-21, still present

### FUN-03 · 280 000 km is shown as an error but accepted
- **Status:** Open · **Type:** Defect · **Severity:** Medium
- **Where:** Front page hero form; the funnel's own first step and /hinta-arvio show the same error
- **Found:** 2026-10, Huutokaupat routing initiative
- **Evidence:** The browser shows `driven_more_than_max` from 280 000 up, but submit ignores client errors, and the server rule `between:0,280000` is inclusive. So at exactly 280 000 the seller sees an error and the funnel opens anyway.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Huutokaupat routing `v6` routes 280 000 and up on the front page (VWO test). The funnel's first step and /hinta-arvio are out of that scope and still need a decision.
- **Touches:** Huutokaupat routing, Price guess `v4` (hinta-arvio)

### FUN-04 · Car details card prints raw values for fuel, drive and last service
- **Status:** Open · **Type:** Defect · **Severity:** Low
- **Where:** "Avaa tiedot" (Open details) sheet from the waiting screen and the Offers page
- **Found:** 2026-09-30, aligning the proto's ad-preview sheet with prod
- **Evidence:** `CarDetailsCard.vue` prints `fuel_type` and `drive_type` untranslated, and prints `last_service_date` as its key because its translation line is commented out. The VAT line also sits above the "Varusteet" heading.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Small ticket: translate the three values the way the car card already does.

### FUN-05 · A rejected ad with missing photos still lists "your listing is being reviewed"
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Waiting screen after an advisor rejects the ad for missing photos, "Mitä tapahtuu seuraavaksi?" list
- **Found:** 2026-09, transcribing the rejected screens
- **Evidence:** In `WhatHappensNext.vue`, `rejected` returns an empty list only when no photos are missing; otherwise it falls through to the generic list, whose first step says the listing is under review.
- **Last checked:** prod snapshot 2026-12-21, still present

### FUN-06 · Editing a rejected ad takes two clicks, and the path changes after two weeks
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Offers page, rejected-ad buttons ("Päivitä tarjouspyyntöä")
- **Found:** 2026-09-30, Seller edits before review assessment
- **Evidence:** The buttons first open the waiting screen showing the rejection; the seller then presses "Päivitä tarjouspyyntöä". The funnel resumes a saved position that expires at the draft's `expires_at` (two weeks after entering review). After that, drafts not routed to a status screen restart at the funnel's first step.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** A link that opens a specific step (the design spec for Seller edits before review names it as a possible later addition).
- **Touches:** Seller edits before review

### FUN-07 · The funnel only steps back one step, and the equipment step has no back at all
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Funnel progress bar and step buttons
- **Found:** 2026-09-30, Seller edits before review assessment
- **Evidence:** `ProgressBar.vue` only allows going back to the previous step, and the equipment state has no back transition. A seller who wants to fix the photos from the price step clicks back twice.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** The proto deliberately lets sellers jump to any started step; judge editing ease with that difference in mind. Matters more now that whole-funnel edits exist (PR 2546).
- **Touches:** Seller edits before review, any funnel step work

### FUN-08 · The success screen says the auction is about to start, forever
- **Status:** Parked · **Type:** UX · **Severity:** Medium
- **Where:** Funnel success screen ("Jännittävää! Tarjouskilpailu on alkamassa.", Exciting! The auction is about to start.)
- **Found:** 2026-09-16, raised by a developer
- **Evidence:** The screen reads only the draft, which stays `published` for good, and never re-checks. Sellers reach it days later from a tab left open, a reload or bookmark, re-clicking the verification email, or the add-photos email.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Waiting on a team decision; no fix is an accepted outcome. Proposed rules: no seller-facing link lands on a page that cannot show current state; login-walled pages prompt login and continue; time-sensitive pages re-check on focus. Adding auction status to the success screen was rejected (duplicates the Offers page).
- **Touches:** Any email link work, Enhanced success page

### FUN-09 · Ask for missing photos without rejecting the ad
- **Status:** Open · **Type:** Opportunity
- **Where:** Advisor review → seller
- **Found:** 2026-10-05, out of scope for Seller edits before review
- **Evidence:** Today the only way to get photos added before review is an ad-quality rejection. With edits before review shipping, an advisor could ask for photos while the ad stays in review.
- **Touches:** Seller edits before review, back office (BO-04)

### FUN-10 · The rejected-ad screen needs its own design
- **Status:** Open · **Type:** Opportunity
- **Where:** Waiting screen in status `rejected`
- **Found:** 2026-09, Seller intent
- **Evidence:** Prod's `rejected` means "a person looked and it needs fixing". Seller intent keeps a `reject` outcome declared but unreachable until this screen is redesigned, because a low-intent decline is a different message.
- **Touches:** Seller intent phase 2, Enhanced success page

### FUN-11 · A logged-in seller's contact step also rewrites their account
- **Status:** Watching · **Type:** UX
- **Where:** Contact step for a logged-in seller starting a new ad
- **Found:** 2026-10-05, Seller edits before review
- **Evidence:** Submitting calls `completeProfile` with name and phone (plus marketing consent when set), so a phone number changed for one ad changes it for the account and every ad. Advisors book by phone number.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Re-opens if:** contact fields become editable in edits again. PR 2546 locks them.

### FUN-12 · Hotjar rating survey keeps its "Seuraava" button despite the hide hack
- **Status:** Watching · **Type:** UX · **Severity:** Low
- **Where:** Waiting screen in review, Hotjar survey at the bottom of the left column
- **Found:** 2026-10-22, from a production screenshot
- **Evidence:** `Review.vue`'s `onMounted` hides Hotjar's button and clicks it when a star is chosen. The screenshot still shows the button, so the hack probably no longer matches Hotjar's markup. Not verifiable from the dump.
- **Last checked:** prod snapshot 2026-12-21, hack unchanged; still not verifiable from the code

### FUN-13 · An edit can leave an in-review ad below the 5-photo minimum
- **Status:** Fixed (prod snapshot 2026-12-07) · **Type:** Defect · **Severity:** High
- **Where:** Edit before review, photos step
- **Found:** 2026-10-22, PR 2546 Design QA (F1)
- **Evidence:** Delete photos to 4, Jatka, "Jatka ilman kuvia": the step saves 4 photos to the in-review draft. The final save then refuses, but the 4-photo state is already stored.
- **Last checked:** prod snapshot 2026-12-09: fixed in the shipped edit. "Lisään kuvat myöhemmin" is hidden and "Kuvia puuttuu" offers no way on during an edit (`ImageSections.vue`), an edit's save takes the publish rule of at least 5 photos, and autosave stops for an ad in review
- **Next step:** Confirm fixed in the first dump containing PR 2546.

### FUN-14 · A refused final save during an edit shows no message
- **Status:** Fixed (prod snapshot 2026-12-07) · **Type:** UX · **Severity:** Medium
- **Where:** Edit before review, last step → back to photos
- **Found:** 2026-10-22, PR 2546 Design QA (F2)
- **Evidence:** `seller-edit-completions` returns 422 "Lisää vähintään 5 kuvaa" and the funnel returns to the photos step silently. The skip modal's "Tallennamme luonnoksesi, joten voit … lisätä kuvat myöhemmin" (we'll save your draft, so you can add photos later) is not true during an edit.
- **Last checked:** prod snapshot 2026-12-09: fixed. A refusal for photos returns to the photos step with "Lisää vähintään 5 kuvaa" in the red line above the sections; a refusal that names no field shows a "changes not saved" toast

### FUN-15 · "Viimeisin huolto" is not pre-selected when editing
- **Status:** Fixed (prod snapshot 2026-12-07) · **Type:** Defect · **Severity:** Low
- **Where:** Edit before review, service step
- **Found:** 2026-10-22, PR 2546 Design QA (F3)
- **Evidence:** The stored value is intact and not cleared, but no option shows as selected. Check whether a normal funnel "Takaisin" does the same; if so it predates the PR.
- **Last checked:** prod snapshot 2026-12-09: fixed in the code (the service step maps the stored value back to its option before selecting it); not checked in a running build

### FUN-16 · Locked contact fields look editable, and the heading asks the seller to check them
- **Status:** Reported (PR 2546 QA report) · **Type:** UX · **Severity:** Low
- **Where:** Edit before review, contact step
- **Found:** 2026-10-22, PR 2546 Design QA (F4)
- **Evidence:** All fields are disabled, but only phone looks greyed. The logged-in heading still reads "Tarkista yhteystietosi" (Check your contact details).
- **Last checked:** prod snapshot 2026-12-21, present in the shipped edit: name, email and the marketing switch are disabled but `fields/Input` has no disabled style (it forces a white fill), so only the phone looks greyed; the heading still follows the profile only

### FUN-17 · Reload during an edit restarts at the equipment step
- **Status:** Reported (PR 2546 QA report) · **Type:** UX · **Severity:** Low
- **Where:** Edit before review, any step after the first
- **Found:** 2026-10-22, PR 2546 Design QA (F5)
- **Evidence:** Edit mode and saved data survive; the position does not.
- **Last checked:** prod snapshot 2026-12-21, present and deliberate: a reload restarts the edit at the equipment step, and a test asserts it. Worth confirming with the developers whether it stays

### FUN-18 · Step bar on the first edit step leaves out "Hinta"
- **Status:** Fixed (prod snapshot 2026-12-07) · **Type:** Defect · **Severity:** Low
- **Where:** Edit before review, equipment step
- **Found:** 2026-10-22, PR 2546 Design QA (F6)
- **Evidence:** Shows four steps where a new ad shows five; the price step still appears later.
- **Last checked:** prod snapshot 2026-12-09: no longer an edit issue. The shipped edit uses the same step bar as a new ad; below 992px the bar's first step hides "Hinta" for a new ad too, so the four steps the QA saw are the narrow-screen layout

### FUN-19 · Clearing the make requests models for "null"
- **Status:** Open · **Type:** Cleanup
- **Where:** Equipment step, make dropdown → clear
- **Found:** 2026-10-22, PR 2546 Design QA
- **Evidence:** `GET /api/vehicles/null/models` fires (502 on preview).

### FUN-20 · Dead "Published" badge config in the funnel preview card
- **Status:** Open · **Type:** Cleanup
- **Where:** `Preview.vue`, `draftStatusConfig.published`
- **Found:** 2026-09, transcribing card badges
- **Evidence:** Untranslated literal 'Published'. Unreachable: the only path to it resolves within one state-machine step and never paints.
- **Last checked:** prod snapshot 2026-12-21, still present

### FUN-21 · A seller in review can't correct a wrong phone number before the call
- **Status:** Open · **Type:** Opportunity
- **Where:** Edit before review (PR 2546), contact step; the advisor's review call
- **Found:** 2026-11-04, a developer's question before merging PR 2546
- **Evidence:** PR 2546 locks name, phone, email and marketing permission during an edit (the design spec's open question, settled by locking). Opening the phone is not a small change: booking and the Reviewable Drafts count group a seller's in-review ads by the draft's phone number, so a changed number would split them into separate bookings and calls, and for a logged-in seller the contact step also rewrites the account's name and phone (FUN-11). Workarounds today: a logged-in seller can change the account phone in "Muokkaa profiilia", which is the number the advisor's call log shows (the draft form in Filament still shows the draft's number); an unverified seller can change their email on the waiting screen. A guest who has not verified has no way to fix a wrong phone. Email is the account's identity (the account is found by email at verification; since the 2026-11-24 snapshot the draft's name and phone fill the account only where it has none, or an invalid phone), so it stays locked regardless.
- **Last checked:** prod snapshot 2026-12-21, present: the shipped edit locks the contact step, and the server leaves its fields out of an edit's saves
- **Next step:** If it comes up, open name and phone only, and decide how booking should treat ads whose number changed.
- **Touches:** Seller edits before review, FUN-11, back office booking

### FUN-22 · Blocked duplicate-ad page says "ilmoitus" where the C2B term is "myynti-ilmoitus"
- **Status:** Fixed (prod snapshot 2026-11-20) · **Type:** Copy · **Severity:** Low
- **Where:** The page "Autostasi on jo tehty ilmoitus!" shown when a seller saves a step on a draft whose plate is already held (PR 39, double ad guard)
- **Found:** 2026-11-16, PR 39 test run on its preview (scenarios B1 to B3)
- **Evidence:** The body says "yksi ilmoitus" and "aiempaa ilmoitustasi". Marketing's C2B terminology names the seller's listing "myynti-ilmoitus". The headline stays as it is (UX decision). Corrected body: "Samasta autosta voi olla vain yksi myynti-ilmoitus kerrallaan. Pääset jatkamaan aiempaa myynti-ilmoitustasi linkistä, jonka lähetimme sähköpostiisi. Jos viestiä ei löydy, katso myös roskapostista. Jos tarvitset apua, ota yhteyttä asiakaspalveluumme."
- **Last checked:** prod snapshot 2026-11-20: the duplicate-ad page shipped with "myynti-ilmoitus" in both places of the body, headline unchanged. The proto now has the page (`duplicate-info.js`).
- **Next step:** None.
- **Touches:** Duplicate ad guard, copy terminology

### FUN-23 · Past the send limit, "Lähetä vahvistusviesti uudelleen" does nothing visible
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Waiting screen, email not verified (in review or queued for publishing): the resend link under "Etkö saanut sähköpostia?"
- **Found:** 2026-11-26, matching the proto to prod snapshot 2026-11-24
- **Evidence:** Since the 2026-11-24 snapshot every verification email a draft gets counts against three per draft and address in ten minutes (ten per address in an hour). Past it the resend endpoint answers 429 with a message only, and the waiting screen shows errors for the email field alone, so the link shows a spinner and then nothing. A seller who submitted the contact step and pressed resend twice has used the three. The refused-link page shows the same limit as a message.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Show the limit message under the link, as the refused-link page and the login page do.
- **Touches:** End of the funnel, Seller edits before review

### FUN-24 · The duplicate-ad page points to an email link that may no longer work
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** The duplicate-ad page ("Autostasi on jo tehty ilmoitus!") and the refused-link page
- **Found:** 2026-11-20, designing the refused-link page; left out of it
- **Evidence:** The duplicate-ad page tells the seller to continue their earlier ad from the link we sent. Since the 2026-11-24 snapshot that link is refused when the address changed or the link expired, and the refused-link page for an open ad offers a new confirmation email. A seller who starts a second ad for the same car from the front page meets the duplicate page again, which offers no new email itself.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Give the duplicate-ad page the same "send a new confirmation email" action, or text pointing to it.
- **Touches:** Duplicate ad guard, refused-link page

### FUN-25 · Logging in from a refused link lands on the ads page, not on the ad
- **Status:** Open · **Type:** Opportunity
- **Where:** Refused-link page, log-in version, then the login page
- **Found:** 2026-11-20, designing the refused-link page; left out of it
- **Evidence:** The page's button goes to the login page with no return address, and after login a consumer seller lands on their ads page. The email the seller came from was about one ad.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Return to the ad after login.
- **Touches:** Refused-link page, login

### FUN-26 · After a "Reject: Ad quality" call, re-publishing checks only the photo count
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** The photos step opened from the missing-photos email ("Lisää kuvat"), then Jatka or "Lisään kuvat myöhemmin"
- **Found:** 2026-12-08, reading prod snapshot 2026-12-03 while planning the mandatory service book photos test
- **Evidence:** An advisor rejects with the single "Reject: Ad quality" tag whether the call asked for service book, interior or other photos; nothing records which. From the email's link the funnel goes from the photos step straight to publishing, which skips the review (`DoNotReviewAdQualityRejections`) and validates only the five-photo minimum. A seller who already had five photos publishes the ad by pressing Jatka without adding the photos the call asked for
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Record which photos were asked for in the call and check for them before re-publishing. The mandatory service book photos test lives with this as it is (2026-12-08)
- **Touches:** Mandatory service book photos, review call process

### FUN-27 · The missing-photos upload's "done" event carries no draft id
- **Status:** Open · **Type:** Defect · **Severity:** Low
- **Where:** Analytics for the photos step opened from the missing-photos email
- **Found:** 2026-12-08, reading prod snapshot 2026-12-03
- **Evidence:** The funnel tracks `missing_image_upload` with `event: 'start'` when the link opens the step, and with `event: 'done'` on Jatka. The done event reads `props.tenderRequestDraft`, which the photos step does not have, so its draft id and status are always empty and it cannot be joined to the start event
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Read the draft from the step's own `draft` prop or the form state, as the start event does. The mandatory service book photos test lives with this (2026-12-08); return rates come from other data until it is fixed
- **Touches:** Mandatory service book photos

### FUN-28 · "Lisäsitkö…?" offers "Jatka ilman kuvia" to a seller who has added photos
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Photos step, the "Lisäsitkö kuvat huoltokirjasta?" modal and its three siblings (`ImageConfirmationModal`)
- **Found:** 2026-12-08, matching the proto's photos step to prod
- **Evidence:** The modal opens only when the seller has at least five photos but left the exterior, interior, service book or tyre section empty. Its second button reuses `images_step.continue_without_images`, "Jatka ilman kuvia", though the seller is continuing with photos, only without that section's
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** A label that names what is skipped. A fix of its own, outside the mandatory service book photos test (2026-12-09)
- **Touches:** Photos step modals

### FUN-29 · The funnel's entry page still promises a price estimate
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Funnel entry page (`/tarjouspyynto`), the "Näin se käy" steps in the cream column, step 3. Shown only when the funnel opens without a plate and mileage, and only from 992px up; a seller who starts from the front page's form skips it
- **Found:** 2026-12-09, Design QA of the asking price removal in a preview environment
- **Evidence:** Step 3 reads "Saat hinta-arvion" / "Autamme sinua hinnoittelemaan autosi." (`tenderform` lang file). Since the 2026-12-17 snapshot the funnel asks no seller about price, and only sellers who are review-called talk price with an advisor; a seller published straight away gets no estimate at all. The copy was already true only for review-called sellers before this change
- **Last checked:** prod snapshot 2026-12-21, present; the price questions have now left the funnel
- **Next step:** Reword step 3 so it promises nothing that depends on a review call, or name what every seller gets (the auction result)
- **Touches:** Asking price removal; Review/No review (the same no-call-promise rule)

### FUN-30 · Leftovers of the price questions in the draft's API
- **Status:** Open · **Type:** Cleanup
- **Where:** Consumer ad creation funnel, server side. Nothing a seller sees
- **Found:** 2026-12-17, reading prod snapshot 2026-12-17
- **Evidence:** No consumer screen reads `can_review` any more, but `TenderRequestDraftResource` still runs the review rules to add it to every response. No consumer screen sends `customer_price_estimate` either; the update request still accepts it, and the advisors' pricing tool and the review engine still read it, so both will find it empty on new ads
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Remove `can_review` from the response, and decide what the pricing tool and the engine should do without the seller's own estimate
- **Touches:** Asking price removal, review algorithm
