# Findings register

Issues, gaps and opportunities we have noticed in the product but left out of
the work at hand. They come from three places:

- **Design QA of PRs and environments**, e.g. Design QA on a preview environment
  that turns up problems outside the PR's scope.
- **Design iteration**, e.g. something an initiative deliberately leaves out of
  its design spec.
- **Reading the production codebase**, e.g. a defect or dead code found while
  transcribing prod into the prototype.

The point is to not lose them, and to fix them together with the initiative
that next touches the same area.

## Files

| File | Area | ID prefix |
|---|---|---|
| [funnel.md](funnel.md) | Front page, ad creation funnel, waiting and success screens | `FUN` |
| [offers.md](offers.md) | Offers page (the seller's listings) | `OFF` |
| [decision.md](decision.md) | Decision page, negotiation, reject flow | `DEC` |
| [emails-and-content.md](emails-and-content.md) | Transactional and marketing emails, CMS FAQ, dealer-facing copy | `EML` |
| [back-office.md](back-office.md) | Filament, review booking, review algorithm, experiments | `BO` |
| [design-system.md](design-system.md) | Shared components, colour intents, accessibility | `DS` |
| [environments.md](environments.md) | Preview and staging environments | `ENV` |
| [account.md](account.md) | Account menu, profile page, login and password reset | `ACC` |

Proto-only divergences from prod (things the prototype knowingly does
differently) are not listed here. They stay in `CLAUDE.md`.

## When to read and update it

| Moment | What to do |
|---|---|
| An initiative starts or changes scope | Read the files for every area it touches. List the entries it could fix in the initiative's notes, and say which ones it takes on. |
| A PR gets Design QA | Add anything found outside the PR's scope. Add the PR's own findings too, as `Reported`, until they are confirmed fixed. |
| A new prod snapshot (`../prod/current`; ZIP dumps before 2026-11-20) | Re-check every `Open`, `Reported`, `Parked` and `Watching` entry whose evidence points at code. Update **Last checked**, and move fixed ones to `Fixed`. Add a line to the review log below. |
| Design iteration leaves something out | Add it, with the reason it was left out. |
| Something ships | Mark the entry `Fixed` with the dump it shipped in. Never delete entries; the history is part of the record. |

## Entry format

```markdown
### FUN-01 · Short title naming the problem
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** the surface and state a seller or advisor sees it in
- **Found:** 2026-10-22, how it was found
- **Evidence:** prod file / behaviour, or the Design QA that showed it
- **Last checked:** prod dump 2026-10-15, still present
- **Next step:** what fixing it would take, or what decision it waits on
- **Touches:** initiatives or areas that could pick it up
```

- **IDs never change and are never reused.** Add new entries at the end of a
  file with the next free number, even if they belong next to an older one.
- **Status**
  - `Open`: real and unowned.
  - `Reported`: a ticket, PR comment or team thread exists. Name the place, not
    the ticket id or link (this repo is public).
  - `Parked`: waiting on a team decision.
  - `Watching`: true today, but becomes a problem if something changes. Say
    what.
  - `Accepted`: the team chose to keep it. Say why, so nobody re-raises it.
  - `Fixed`: name the dump or PR.
  - `Obsolete`: the surface no longer exists.
- **Type:** `Defect` · `UX` · `Copy` · `Accessibility` · `Opportunity` ·
  `Cleanup` (dead code or config) · `Environment`
- **Severity** (Defect, UX, Copy, Accessibility): `High` (a seller can lose their
  sale, data, or a correct picture of it) · `Medium` (confusing or misleading) ·
  `Low` (polish).

## Never write here

This folder is tracked in git and, until the repo migration is done, mirrored to
the public `jussiav/proto` repository. Keep out:

- Security findings (access control, auth, data exposure). Keep them in private
  notes and raise them with the devs directly.
- The fair-offer ratio, OKR targets, benchmarking figures, business cases, and
  results of A/B tests that are not decided yet.
- Ticket links or ids, customer data, test credentials, signed links.

## Review log

| Date | Trigger | Checked | Result |
|---|---|---|---|
| 2026-10-22 | Register created after the PR 2546 Design QA | Seeded from the PR 2546 Design QA, `CLAUDE.md` and earlier investigation notes. Code-based entries re-checked against prod dump 2026-10-15 | See each entry's **Last checked** |
| 2026-10-22 | Developer pointed out Mailpit on previews | ENV-02 | Rewritten: previews do send email, to Mailpit, but it loses mail on restart |
| 2026-10-23 | Prod dump 2026-10-23 | Every code-based entry. Entries whose evidence files changed in this dump were re-read (DEC-03, DEC-05, DEC-15, BO-02, BO-06, EML-05); the rest point at unchanged files | DEC-05 fixed. BO-02 and EML-05 rewritten: the asking price no longer caps counter offers but still reaches dealers, in the UI as well as the email |
| 2026-11-02 | Prod dump 2026-11-02 | The 2026-10-26 and 2026-10-29 dumps were never checked on their own, so this pass diffed 2026-10-23 → 2026-11-02 (11-02 itself only adds developer docs). Every code-based entry; entries whose evidence files changed were re-read (OFF-01, DEC-01, DEC-03, DEC-11, DEC-13, DEC-15, BO-01, BO-02, EML-05, ENV-06); entries without a date before (FUN-08, FUN-12, FUN-13 to FUN-18, DEC-04, DEC-10, DEC-12) got one | Nothing fixed. PR 2546 is not in a dump yet. BO-07 added (skip-review segments) and BO-01, BO-02 and EML-05 updated for it and the B2B reserve exception. DEC-16 added (counter-offer range errors still say "Pyyntihinta") |
| 2026-11-06 | Prod dump 2026-11-05 | Every code-based entry. Entries whose evidence files changed were re-read (FUN-11, FUN-12: only the email-change counter moved; BO-06: the test list is unchanged) | Nothing fixed. PR 2546 is not in a dump yet. No new entries: the dump adds step autosave in the funnel, an unchanged email no longer counting as an email change, and VWO arm storage for logged-in users, none of which opens an issue |
| 2026-11-11 | Prod dump 2026-11-11 (code from 2026-11-06) | Every code-based entry. Nine files differ from 2026-11-05: Fortify's blade login, password-reset and confirm-password views are no longer registered, five unused blade partials are gone, and developer docs changed. No entry's evidence points at them | Nothing fixed. PR 2546 is not in a dump yet. No new entries |
| 2026-11-20 | Prod snapshot 2026-11-20, the first taken from GitHub (code to 2026-11-20; previous check 2026-11-11 held code to 2026-11-06) | Every code-based entry, in all seven areas. Entries whose evidence changed were re-read; the rest point at unchanged files | FUN-22 fixed: the duplicate-ad guard shipped and the proto now has it. DEC-11 and DEC-12 narrowed: the no-offers banner is text only, with the support email. Notes added to FUN-01, EML-05 and ACC-11. No new entries |
| 2026-11-26 | Prod snapshots 2026-11-24 (two) and 2026-11-25 | Every code-based entry. Entries whose evidence changed were re-read (EML-05, BO-02: the dealer UI; FUN-21: what verification copies onto the account); the rest point at unchanged files | EML-05 narrowed: the C2B asking price is gone from the dealer UI and API, the new-leads email and the first-bid minimum remain. BO-02 and FUN-21 updated. FUN-23 added (silent resend past the new send limit). FUN-24 and FUN-25 added from the refused-link page, which shipped |
| 2026-12-07 | Prod snapshot 2026-12-03 | Every code-based entry. Entries whose evidence changed were re-read (EML-05: the new-leads email, the first-bid minimum, the negotiation emails and the dealers' search filters; BO-02 and BO-07: what dealers get from the asking price, and publishing; BO-06 and DEC-10: experiment registration; DS-03: the B2B offer card; DS-07: switch components; ACC-01, ACC-02, ACC-04, ACC-05, ACC-07, ACC-08, ACC-12: the profile page and its strings; DEC-02, DEC-03, DEC-16: the offer actions, request model and strings; FUN-11, FUN-13 to FUN-18, FUN-21: the user controller and the funnel's routes and views); the rest point at unchanged files | Nothing fixed. EML-05 narrowed and retitled: the new-leads email no longer prints the asking price and the two negotiation emails now say "vastatarjous"; the first-bid minimum remains, and dealers can filter by the asking price again ("Hinta"). ACC-01 narrowed: an email change now confirms itself with a toast. DS-03 narrowed: green accept in the B2B below-reserve flow. DS-07 narrowed and retitled: the switch atom exists, the two old switches are still in use. BO-02 and BO-07 updated to match EML-05. Publishing now claims a draft once under concurrent requests; no entry was about that. ACC-13 and ACC-14 added from the profile's email change, which shipped: a silent limit on changes, and the generic error page for an outdated link |
| 2026-12-09 | Prod snapshot 2026-12-07 (live branch deploy `feat/intent-question-rollout`, ahead of master) | Every code-based entry. The 60 commits change only the seller edit before review and the intent question; entries whose evidence touches them were re-read (BO-04, BO-05, BO-06, FUN-01, FUN-06, FUN-07, FUN-26 to FUN-28) | Nothing fixed. BO-04 narrowed (edits show in the draft history), BO-05 updated (the edit record exists), BO-06 notes that `91_combi` is a test fixture. No new entries |
| 2026-12-10 | Prod snapshot 2026-12-09 (master deploy containing the 2026-12-07 branch) | Every code-based entry. Entries whose evidence changed were re-read (ACC-02, ACC-03, ACC-13: the profile's details form, which lost the marketing checkbox; ACC-10, ACC-11: the login steps' redirect; DS-07: switch components; FUN-01: the stored-draft check; OFF-01: the offers page's sections). FUN-13 to FUN-18 and FUN-21 had kept "not in prod" though the edit shipped in the 2026-12-07 snapshot; they were re-read against it | FUN-13, FUN-14, FUN-15 and FUN-18 fixed. FUN-16, FUN-17 (deliberate, a test asserts it) and FUN-21 present. DS-07 narrowed: the profile page's marketing setting uses the switch atom. No new entries |
| 2026-12-17 | Prod snapshot 2026-12-17 (live branch deploy, ahead of master's last production deploy) | Every code-based entry. Entries whose evidence changed were re-read (BO-01, BO-02, BO-07: publishing and review routing; EML-05, EML-06: what the ad's price is; FUN-07, FUN-20, FUN-29: the step bar, the preview card and the entry page's copy; ACC-05, ACC-06, DEC-16: strings); the rest point at unchanged files | BO-07 fixed: the price questions left the consumer funnel. BO-02 and EML-06 widened and retitled: every consumer ad's price is now AutoVex's own estimate. FUN-30 added (server-side leftovers of the price questions) |
| 2026-12-18 | Prod snapshot 2026-12-18 (live deploy containing both 2026-12-16 and 2026-12-17 branch deploys) | Every code-based entry. Entries whose evidence changed were re-read (ACC-01 to ACC-06, ACC-13: the profile's details and password forms and their rules; ACC-09 to ACC-12: the login code and its limits; BO-02: what dealers get from the ad); the rest point at unchanged files | ACC-02 fixed: the profile's details show their errors under the fields. ACC-06 narrowed and retitled: the short-password message is natural Finnish (12 characters now); the current password still has an English name. ACC-15 added: a login code stops working after five tries and looks like a wrong code. ACC-16 added: the profile's terms error, now drawn, sits beside the text |
| 2026-12-22 | Prod snapshot 2026-12-21 (master deploy) | Every code-based entry. The changes are dealer-side bid data, developer docs and dependencies; entries whose evidence touches them were re-read (EML-05: the first-bid minimum and the dealers' filters; DEC-19: the cars requiring a dealer's action); the rest point at unchanged files. The asking price's leftovers were searched for on their own | Nothing fixed. EML-10 added: Klaviyo's draft events still say whether the seller gave an asking price. EML-01 updated: the asking-price reminder is now wrong for every seller |
