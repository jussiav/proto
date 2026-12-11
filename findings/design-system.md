# Design system

Shared components, colour intents and accessibility across the seller and
dealership sides. Before proposing a change here, follow the
`shared-component-change` skill (rule 13 in `CLAUDE.md`).

### DS-01 · Three button components, two deprecated, with drifting copies of the same intents
- **Status:** Open · **Type:** Cleanup
- **Where:** `elements/Button.vue` and `ui/UiButton.vue` (both deprecated) and `atoms/AButton.vue`
- **Found:** 2026-09-17, accept-button work
- **Evidence:** `UiButton` lacks things `AButton` has (`accent` intent, `nav-cta` variant, `px-0` on icon-only buttons), and the two `success` intents now render differently (DS-02). Every intent change has to land in both until `UiButton` is gone.
- **Last checked:** prod snapshot 2026-12-09, still present
- **Touches:** Any initiative that touches buttons; prefer migrating to `AButton` over editing `UiButton`

### DS-02 · Dealership accept buttons are still lime
- **Status:** Watching · **Type:** UX
- **Where:** Dealership side: accept counter offer, delivery agreed, past delivery date confirmation
- **Found:** 2026-09-17, decided and announced to the dealership squad
- **Evidence:** All three use `UiButton` success (lime, dark lime label); the seller side moved to `AButton` success (green-400, black label). No user sees both sides, so the split is a design-system inconsistency only.
- **Last checked:** prod snapshot 2026-12-09, still present
- **Next step:** Their migration to `AButton` is not a no-op refactor: the buttons change colour. Say so in that ticket, or the change reads as a regression.

### DS-03 · B2B seller's accept is blue on the card and green in the confirmation
- **Status:** Parked · **Type:** UX · **Severity:** Low
- **Where:** B2B seller decision page, offer card accept → confirmation step
- **Found:** 2026-10-09, deferred out of Enhanced negotiations
- **Evidence:** `B2BOfferCard.vue` accept is a `UiButton` primary with no intent (blue). The shared confirmation step is green. Since the 2026-12-03 snapshot the B2B flow after an auction that ended below the reserve price is the exception: the highest offer's card there gets a green `AButton` success accept ("Hyväksy tarjous") and its own green confirmation dialog. Every other B2B card accept is still blue.
- **Last checked:** prod snapshot 2026-12-09, narrowed: green in the below-reserve flow only, blue everywhere else
- **Next step:** Move the card accept to `AButton` success when B2B decision-page work comes up.

### DS-04 · Contrast below AA in several button states and status lines
- **Status:** Open · **Type:** Accessibility · **Severity:** Medium
- **Where:** Button default (blue) intent: default hover, default active, secondary active. Decision page status lines in amber-600 and red-500 on white.
- **Found:** 2026-09-17, accept-button lab measurements
- **Evidence:** Measured below 4.5:1 for 14px text. The success intent was fixed with the green change; the rest were left alone so one status line is not fixed in isolation.
- **Next step:** One accessibility pass across every intent and status line.

### DS-05 · Red means both "expiring" and "something new" on the decision page
- **Status:** Accepted · **Type:** UX
- **Where:** Decision page: "Umpeutuu" / "Hylätty" status lines and the unread dealer-reply signal, all red-500
- **Found:** 2026-09, Enhanced negotiations
- **Why accepted:** They never collide on one card, and the notification convention is strong enough to carry it.

### DS-06 · Offer card test still stubs the old button
- **Status:** Open · **Type:** Cleanup
- **Where:** `C2BOfferCard.spec.js`
- **Found:** 2026-10-16, after the card moved to `AButton`
- **Evidence:** The spec stubs `UiButton`, which the component no longer uses.
- **Last checked:** prod snapshot 2026-12-09, still present

### DS-07 · Two old switch components are still in use beside the new switch atom
- **Status:** Open · **Type:** Accessibility · **Severity:** Low
- **Where:** Dealer side: the car pickup switch in the negotiation form (`elements/SwitchRow.vue`) and the email-notification switch for saved searches (`partials/ToggleSwitch.vue`)
- **Found:** 2026-11-11, choosing a switch for the Klaviyo consent setting on the seller's profile page
- **Evidence:** `SwitchRow` puts a `role="switch"` button inside a `role="button"` row, so a screen reader meets two controls for one setting, and the switch has no accessible name of its own. Its row has no gap and the switch can shrink: a long label squeezes it from 48px to 38px. Its `disabled` prop is typed `Number`. `ToggleSwitch` is a clickable `div` with a hidden checkbox: no switch role, no keyboard use, and its colours (`#2196F3`, `#ccc`) are not AutoVex tokens. Since the 2026-12-03 snapshot the atom this entry asked for exists: `atoms/ASwitch` is a `role="switch"` button with `aria-checked`, a fixed `h-5 w-9 shrink-0`, `bg-blue` on and `bg-slate-500` off, and a focus-visible ring. It has no label of its own, so each caller names it (an `aria-label`, or a `<label for>`). Its consumers are the new saved-search dialogs (`OSaveSearchDialog.vue` and the new branch of `SavedFiltersModal.vue`), behind the release flag "Saved searches in the filter column", which is off by default, and since the 2026-12-09 snapshot the seller's marketing emails setting on the profile page (`MarketingEmails.vue`, named by its `<label>` row). With the flag off the saved-search switches are still `ToggleSwitch` (`SaveFilters.vue` and the old branch of `SavedFiltersModal.vue`), and the car pickup switch in `NegotiationForm.vue` is still `SwitchRow`. `ASwitch` is smaller than `SwitchRow`'s switch (36 × 20 against 48 × 24), and its off state is slate-500 where `SwitchRow`'s is slate-400; both use the same blue when on.
- **Last checked:** prod snapshot 2026-12-09, narrowed: `ASwitch` is in use on the profile page too; `SwitchRow` (car pickup) and `ToggleSwitch` (saved searches with the flag off) are still in use
- **Next step:** Move the car pickup switch to `ASwitch`, and retire `ToggleSwitch` once the saved-search flag is on for everyone.
- **Touches:** Klaviyo consent (profile page), design system
