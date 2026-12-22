# AutoVex / Wheelaway — Project Context

All project context lives in `/docs/`. Read the relevant files before making decisions.

## Reference Source Locations (updated 2026-11-20)

- **Production codebase (read-only reference):** `../prod/current/`, a snapshot of the private repo `alltvex/autovex` taken from GitHub, OUTSIDE this repo (since 2026-11-20; ZIP dumps from Bitbucket before that). `current` is the newest successful production deploy from master, and the folder name says when it went live: `autovex-<live date>-<commit>`. **Production can run a branch** before it reaches master, as it did several times in December 2026; take such a deploy with `--at`. Since 2026-12-22 `current` is a master deploy again, `autovex-2026-12-21-b34832c8a2cd`, which contains those branches, and the proto is matched to it (its own changes are dealer-side only). **`--status` counts master deploys only**, so it said "live" while three branch deploys had gone out since; check `gh api 'repos/alltvex/autovex/deployments?environment=production'` before trusting it. `prod-update` keeps a `current` that already contains the newest master deploy (`../prod/README.md`). `node ../prod/bin/prod-update.mjs --status` says which snapshot it is and how far behind live; the command without options updates it and writes a private change report to `../prod/reports/`. Guide: `../prod/README.md`. **Older versions** come back with `--at <commit>`; the ZIP dumps' names (`autovex-2026-08-14-435a41f68ebc` … `autovex-2026-11-11-dc54e9a95415`) end in their commit, so each one can be rebuilt exactly. In those old names the date is the download date, not the date of the code. **`prod-watch.json`** in this repo lists which prod files each page, initiative and spec transcribes; the report sorts every change by it, so keep it current when a page or initiative starts depending on a prod file. Never copy a report or a PR title into this repo: it is mirrored publicly. Never push or edit a snapshot; nothing in the proto depends on it at run time. `Prod-codebase/` stays in `.gitignore` and `deploy-filter.txt` in case code is ever dropped in the old place.
- **Astro reference app (retired):** the Astro dev server (`localhost:4321`) no longer runs — its production copy was removed 2026-08-13. The custom proto pages/components (offers.astro, decision/, tarjouspyynto/, mocks) are archived at `../_archive-astro-proto/resources/astro/` — read the `.astro` source for structure and scenario mock data.
- All `resources/assets/js/...` paths in this file resolve inside `../prod/current/`; `resources/astro/...` paths resolve inside the archive.

## Access codes and deploys

- The site is served at https://c2b-proto.autovex.fi/. Every visitor needs an access code.
- Until the first access code is created, push `main` to both `origin` (`alltvex/c2b-proto`) and `https://github.com/jussiav/proto.git`. Before creating it, remove the `jussiav/proto` push URL (`git remote set-url --delete --push origin https://github.com/jussiav/proto.git`) and push only to `origin` from then on: `jussiav/proto` is public, and the code hashes must never reach it.
- To make a code, run `node bin/access-code.mjs add "<label>"`, adding `--from YYYY-MM-DD` and `--until YYYY-MM-DD` when the user gives dates. Commit and push `access-codes.json`. Show the user the code and the link the script prints, and tell them the code is not stored anywhere else.
- To withdraw a code, run `node bin/access-code.mjs remove "<label>"`, then commit and push. `node bin/access-code.mjs list` shows the labels.
- Never write a code or a code link into any file or commit.
- `bin/build` builds the site into `_site/` exactly as the deploy does. Files listed in `deploy-filter.txt` are never served; add new private files there.
- Every push to `main` deploys. A failed deploy leaves the last good version live; the log is in the repo's Actions tab.
- Push straight to `main`; never open a pull request for this repo. `alltvex/c2b-proto` has a "Require PR on main" ruleset that the admin role bypasses, so every push prints `Bypassed rule violations for refs/heads/main: Changes must be made through a pull request.` That notice is expected and agreed with the devs: report the push as done and do not ask about it. The same notice from `jussiav/proto` would be unexpected (that repo has no ruleset), so flag it if it ever names that repo.

**When to use docs:** Any change that is structural (navigation, layout, flow), communicational (copy, labels, error messages), or design-related (hierarchy, patterns, tone). Pure technical fixes (bug fixes, timestamps, config) don't require docs. When in doubt, read.

## Prototype Build Rules — MANDATORY

These rules apply to all new pages and components in this prototype, without exception:

1. **Never invent visual style.** Every color, spacing, shadow, border-radius, font size, and layout pattern must come from an existing source — either `design-library/tokens.css`, `design-library/tokens.js`, or by reading the equivalent production Vue component in `resources/assets/js/`. Do not guess or approximate.

2. **Never invent copy.** All labels, headings, button text, status text, error messages, and descriptions must come from the production codebase (`resources/assets/js/lang/` translation files, or directly from Vue component templates). Do not write new Finnish or English copy. The source of truth behind the generated locale file is `resources/lang/fi/*.php` (see rule 13's note on prod's component docs); cite the key from there.

3. **Never invent flows or structure.** Page structure, section order, component hierarchy, and navigation must match the equivalent Astro prototype page (archived, see Reference Source Locations) or the production Vue app. The Astro dev server is retired — read the archived `.astro` source instead.

4. **Production color scale.** The `blue-*` Tailwind scale in this prototype is overridden to match `tailwind.config.js` in the project root (e.g. `blue-50 = #EEF6FA`, `blue-600 = #0B6DFF`). Never use the CDN Tailwind default blue. All new pages must include this override in their `tailwind.config` block.

5. **Production type scale — `tw-tokens.js`.** Prod's `tailwind.config.js`
   replaces several default scales, so a class copied out of a prod component
   used to render at a different size here. Every page loads `tw-tokens.js`
   directly after its own `tailwind.config` block; it merges in prod's
   `fontSize` from `3xl` up (28/32/40/48/56/64, where the CDN defaults are
   30/36/48/60/72/96), prod's `screens` (`xxs` 360, `xs` 460, `sm` 620,
   `md` 768, `lg` 992, `xl` 1200, `xxl` 1440) and prod's half-step `spacing`.
   **Prod's `lineHeight` scale is deliberately NOT ported** — prod's `leading-5`
   is 30px against the default 20px, and the proto has ~235 uses written against
   the default meaning. Transcribe a prod leading as pixels instead
   (`leading-[30px]`). Prod's numbers: 1:16 2:21 3:24 4:28 5:30 6:36 7:40 8:48
   9:52 10:56.

   **It also injects prod's element-level heading typography** (added 2026-09-08,
   after the support banner's title was caught looking nothing like production).
   Prod styles headings as ELEMENTS in `sass/base/_typography.scss`, and
   `custom.scss` adds the family for `h1`–`h5` only. Both load after
   `@tailwind utilities`, so they beat preflight's heading reset while still
   losing to any utility on the element — which is exactly how the injected
   `<style data-proto-typography>` behaves here. Resolved values:

   | Element | Base | From `sm` 620 | From `lg` 992 | Weight | Family |
   |---|---|---|---|---|---|
   | `h1` | 32 / 36 | — | 48 / 52 | 700 | Barlow |
   | `h2` | 28 / 36 | — | 40 / 46 | 700 | Barlow |
   | `h3` | 24 / 30 | — | 32 / 36 | 700 | Barlow |
   | `h4` | 18 / 24 | — | 24 / 27 | 700 | Barlow |
   | `h5` | 18 / 21 | 20 / 24 | — | 600 | Barlow |
   | `h6` | 14 / 1.25 | 16 / 1.375 | — | 600 + `tracking-wide` | **DM Sans** |

   `h6` is the odd one out in both places: `_typography` styles it, `custom.scss`
   does not, so it keeps the body font. The `.heading-1`…`.heading-6` aliases prod
   pairs with each element are **not** ported — nothing in the proto uses them,
   every heading here is a real element the rule already covers, and as classes
   they would out-rank the utility strings rule 6 asks for. `.hero h1` likewise.

   **`p` is NOT ported, and that is an open decision.** Prod also styles the
   paragraph element (`mb-4.5 lg:mb-6 text-base leading-snug sm:text-lg
   last:mb-0 font-normal`), so bare body copy there is 16px→18px from 620px with
   an 18px→24px bottom margin. **335 of the proto's 561 `<p>` elements carry no
   size class**, so porting it would resize and re-space most of the prototype's
   body copy at once. Worth doing deliberately, with a sweep, not as a side
   effect.

   **Which headings the element rule actually reaches — and it is NOT every
   heading without a size class.** `fontSize` is ported only from `3xl` up (plus
   `2xs`), and those keys are plain strings that pair NO line-height. `xs`
   through `2xl` keep the CDN's own defaults, which DO pair one — `text-lg` and
   `text-xl` both carry `1.75rem` — and a utility out-ranks an element rule. So:

   | Heading carries | Size from | Leading from |
   |---|---|---|
   | `text-3xl`+ or `text-2xs` | the utility | **the element rule** |
   | `text-xs`…`text-2xl` | the utility | **the utility's paired default** |
   | no size class | the element rule | the element rule |
   | any `leading-*` | as above | the utility |

   That table is the whole safety story, and getting it wrong in either
   direction costs a round trip.

   **Audit BOTH size and leading — the first pass audited only size and
   weight.** That miss shipped a regression: the decision page's warm-up
   headline is `text-3xl` with no leading, so it took the element rule's
   **46px at 992px** where prod pins it back to 36px, and Jussi caught it
   against production. Prod's own markup says why —
   `<h2 class="text-3xl font-bold mt-2 lg:leading-6">` — that `lg:leading-6`
   exists precisely to undo the element rule's own `lg:leading-8`. The proto now
   carries `lg:leading-[36px]` (pixels, since prod's `lineHeight` scale is not
   ported) and reads 28/36 at every width, as prod does.

   The same miss reached the email tool: `.em-body h1` sets no line-height, and
   prod's mail theme does not either — it lets `body`'s `1.4` inherit. An
   element rule on the heading beats an INHERITED value, so those headings took
   36px on 19px text. Both guards there are now `font-family: inherit;
   line-height: inherit`, which reproduces prod's cascade instead of restating
   values that could drift from `.em-body`.

   **The method, corrected:** sweep for headings that carry a ported size
   (`3xl`+/`2xs`) **or no size at all**, AND no `leading-*`; those are the only
   ones the element rule governs. Then confirm per page in the browser at three
   widths. Current result: `email-content.js`'s 24 (guarded by `.em-body`), the
   reject survey's thank-you `h2` (bare, and correct — prod styles it the same
   way), and `mobile-upload-widget.js`'s `h1`, which now pins `line-height:1.2`
   inline beside the size it already set there. `accept-button-lab.html` and
   every `design-specs/` page do not load `tw-tokens.js` at all, and the proto
   bar is immune through its own `#proto-bar *{font:inherit}`.

   **A section title fixed in passing:** prod's `Section.vue` puts `leading-3`
   (24px) on the title span, which `offers.html` transcribed and
   `decision.html` never did — it was inheriting `text-xl`'s 28px. Now
   `leading-[24px]` on both. Unrelated to the element rules; the `h2` above it
   is a flex container, so its own leading draws no line box either way.

   **Proto-only chrome is not a place to "fix" leading.** `offers.html`'s two
   modal titles and the nine component-gallery headings are all `text-lg`, so
   they were never touched by the element rules — they keep the CDN's paired
   28px. I briefly added `leading-tight` to all eleven and reverted it: that
   would have been a real visual change to eleven surfaces, made while fixing
   something else, on the strength of an audit that had not yet distinguished
   ported sizes from paired ones.

   Fonts: prod's `<body>` is `font-body`, i.e. **DM Sans is the base** and Barlow
   appears only where a component says `font-display`. Barlow is loaded at
   400/600/700, matching prod's own faces — the proto used to load 700 alone, so
   every Barlow `font-medium` silently rendered bold.

6. **Funnel field and heading conventions, transcribed from prod.** Use these
   rather than inventing a size; each is a real prod class string:

   | Role | Prod source | Classes |
   |---|---|---|
   | Step title | `<h2 class="heading-2 font-bold">` (`ServiceInfo`, `ImageSections`, `PersonalInfo`, `EquipmentInfo`) | `font-barlow font-bold text-3xl leading-[36px] lg:text-5xl lg:leading-[48px]` |
   | Additional info step title | `AdditionalInfo.vue` — a `<div role="heading">`, NOT an `h*` | `font-dm font-bold text-xl lg:text-2xl leading-tight text-center` |
   | Group legend | `<legend class="text-xl font-bold mb-4">` | `font-dm font-bold text-xl` |
   | Field label / sub-legend | `Input.vue`, `NumberInput.vue`, `labels.rims`, `labels.maximum_distance` | `font-dm font-medium text-base leading-none` |
   | Photo section title | `ImageSections.vue` `<legend class="text-base font-medium">` | `font-dm font-medium text-base` |
   | Option card | `Chip.vue` / `RadioButtons.vue` | `outline outline-1 outline-gray-500 outline-offset-0 rounded-lg bg-white p-4`, 14px apart; selected `outline-2 outline-blue outline-offset-[-1px] z-10` |
   | Option label — heavier | `Chip.vue` `<span class="font-semibold">` inside a `font-display` label | `font-barlow font-semibold text-base text-black` |
   | Option label — lighter | `RadioButtons.vue` `<span class="ml-2 font-medium">` | `font-barlow font-medium text-base text-black` |
   | Option description | `Chip.vue` `<span class="text-sm">` | `font-barlow text-sm text-black` |
   | Text input | `NumberInput.vue` | `h-14 px-4 border border-gray-500 rounded-lg text-base` |
   | Textarea | `TextArea.vue` | `p-4 text-base leading-[21px] border border-gray-500` |
   | Info / hint line | `AdditionalInfo.vue` `<div class="text-sm">`, `ServiceInfo` tip `<div class="text-base">` | `font-dm text-sm` / `font-dm text-base` |

   **Headings are Barlow because of the tag, not a class** — and **so is their
   size and weight.** `custom.scss` applies `font-display` to `h1`–`h5` and
   `_typography.scss` applies size, leading and weight to `h1`–`h6`, which is why
   the additional info step's `<div role="heading">` is DM Sans at a size of its own while
   every step title, an `<h2>` in prod, is big bold Barlow without saying so.
   **The proto now carries both rules** (see rule 5), so a heading transcribed
   with no size or family class renders as prod's does rather than at body size.
   The explicit strings in the table above are still the convention — they say
   what the element is meant to be and they out-rank the element rule — but they
   are no longer load-bearing for the family.

   **Two option-label weights, and the difference is the component.** `Chips`
   (Barlow **semibold**) is what the funnel uses — service book, service history,
   windscreen, tyres, rims, keys, **and the seller-intent question**. `RadioButtons`
   (Barlow **medium**, which lands on 400 since prod ships no 500 face) appears
   only on `ReplacementQuestions` and `ReferralSource`, steps this proto has no
   copy of. Do not mix them within one group.

   **A new funnel question takes `Chips`, not `RadioButtons`** (corrected
   2026-10-22). This rule used to call `RadioButtons` the analogue for a new
   question, and the seller-intent options were drawn medium on that reasoning.
   Prod's own new question settles it: `AdditionalInfo.vue` renders the
   intent options with `Chips`, so `price.html` and the seller-intent spec now
   draw them semibold. AutoVex exclusive's `.vis-option` cards in `contact.html`
   (and their spec demo) had been built medium on the same reasoning and are
   semibold now too.

   Field borders are **`gray-500`** (#6B7280), not `slate-400`. **Option cards
   select with an OUTLINE, never a border width** (corrected 2026-10-22, Jussi's
   catch). Prod's `Chip.vue`, `MChip.vue` and `RadioButtons.vue` draw no border at
   all: a 1px grey outline, and a 2px blue one inset by 1px when selected. An
   outline takes no layout space, so nothing moves. The proto used to swap
   `border` for `border-2`, which grew the card 2px and nudged everything below
   it. That is not "the same result", as this rule used to claim. `details.html`
   does it with `has-[:checked]:` variants. `services.html` and `price.html`
   toggle `aria-checked` (prod's Chips markup, `role="radio"`) with
   `aria-checked:` variants, and read selection as
   `.radio-btn[aria-checked="true"]`, never a border class. Two proto-only cards
   were already shift-free and are left alone: `contact.html`'s `.vis-option`
   (inset shadow) and `hinta-arvio.html`'s `.ha-opt` (2px border with padding
   reduced by 1px).

   **Column widths.** Prod's funnel is two halves of `max-w-screen-xxl`
   (`TenderRequestDraftForm.vue`: `lg:w-1/2` each, no padding or gap on the row —
   each half carries its own). Inside the left half every step is
   `w-full max-w-md` = **448px, centred** (`flex flex-col items-center`), the
   ProgressBar is the one wider element at `max-w-lg` = **512px**, and the logo
   sits at the half's left edge. The proto reproduces this with a `.funnel-col`
   class plus `.funnel-logo` / `.funnel-steps` markers and three hand-written
   rules — utilities would mean editing ~40 direct children across six pages. The
   cream sidebar is `lg:w-[calc(50%-3rem)] lg:m-6`, which is prod's
   `lg:w-1/2 lg:p-6` around a filling card expressed on one element. Below `lg`
   the halves stack and the proto's own `px-8`/`gap-8` and `max-md:px-5` apply.

   Watch for labels that look like field labels but are group legends in prod:
   `location_title` ("Missä autosi sijaitsee?") and
   `damage_and_service_information_title` ("Korjaukset ja viat") are both
   `text-xl font-bold`, while `labels.rims` ("Vanteet (kesä/talvi)") and
   `labels.maximum_distance` are sub-labels under a legend.

   **`labels.maximum_distance` is the exception — and it is now prod.** The
   delivery-distance question renders at `text-xl font-bold`, the group-legend
   size, not the sub-label size its neighbours use. This was the **Delivery
   distance A/B test**'s global change, and **it shipped**: the 2026-08-31 dump has
   `<legend class="text-xl font-bold mb-2 required">` where 08-26 had
   `text-base font-medium`, applied outside the experiment's own `v-if` so every
   arm gets it. The proto matches. It had been reverted to the old size during a
   prod-matching sweep — worth knowing, because that revert looked correct against
   the dump of the day and was not.

7. **Production fonts.** Every page must define `font-display` (Barlow + system fallbacks) and `font-body` (DM Sans + system fallbacks) in the Tailwind config block. Apply `font-display` to all section headings (`<h2>` etc). Apply `font-body` to `<body>`. Serve pages over HTTP (`http://localhost:8080`) — Google Fonts does not load reliably over `file://`.

8. **Reference pages before building.** For any new page or component, first read the corresponding archived Astro page source and production Vue component files, then replicate. Code first, verify in browser (`http://localhost:8080`), adjust.

9. **One page, all scenarios.** Never create separate HTML files for different states of the same page. Each page handles all its scenarios via a `?scenario=` URL param — same names as the Astro prototype (e.g. `live-no-bids`, `new-offers`, `auction-live`). JS reads the param, builds mock data matching the Vue app's data shape, then drives all conditional rendering from that. Every scenario page includes a floating tester panel listing all named scenarios for that page.

10. **UiButton colors.** Default (no color prop) = blue variants: `secondary` → `bg-blue-100 hover:bg-blue-200 text-blue-800`, `ghost` → `bg-transparent hover:bg-blue-50 text-blue-600`. Slate variants only when `color="slate"` is explicit in the Vue component.

    **Button LABEL SIZE comes from the `size` prop, and only two of the four
    sizes set one** (audited 2026-09-14 against the 09-07 dump). `UiButton`'s
    base cva is `text-base leading-tight`; `sm` and `md` override it with
    `text-sm`, `lg` and `fw` do not — so **`lg` and `fw` labels are 16px** and
    `sm`/`md` are 14px. `md` is the DEFAULT, so a `<UiButton>` with no `size` is
    14px.

    | Size | Classes | Label |
    |---|---|---|
    | `sm` | `text-sm px-3.5 h-8` | 14 |
    | `md` *(default)* | `text-sm px-5 h-10` | 14 |
    | `lg` | `px-8 h-14` | **16** |
    | `fw` | `px-8 h-14 w-full` | **16** |

    The legacy `elements/Button.vue` is a separate scale: `medium` (its default)
    is `py-2 text-base`, plus a base `font-medium leading-none tracking-wider
    px-5`. `large` is `text-lg`, `small` `text-sm`.

    **Which consumer surface uses which, and what the proto had wrong:**

    | Surface | Prod | Label | Proto before |
    |---|---|---|---|
    | Decision offer card — accept, counter offer | `UiButton` `lg` | 16 | **14** |
    | Decision warm-up — `Katso tulokset` | `UiButton` `lg` | 16 | **14** |
    | Decision support banner | `UiButton` `fw` | 16 | 16 ✓ |
    | Negotiate / reject modal footers | `AButton` `lg` since the 2026-10-07 dump (was `Button.vue` medium) | 16 | matched |
    | In-thread accept (`DealerAcceptCounterOfferAction`) | `UiButton` `md` | 14 | 14 ✓ |
    | Offers page — car card CTAs, notification CTAs | `UiButton` `md` | 14 | `text-xs sm:text-sm` |

    Twelve labels on `decision.html` went to `text-base` and `vehicle-card.js`'s
    `BTN_BASE` lost its `text-xs sm:` step — **the card CTAs were 12px on a
    phone where prod is 14px at every width.** The in-thread accept keeps
    `text-sm` deliberately: it is prod's dealership component, which passes
    `size="md"`, so it is the one button on the decision page that is smaller
    than its neighbours in prod too.

    **Two divergences found in the same audit and NOT changed**, because they
    are geometry and weight rather than the label size that was asked about:

    - **`UiButton` sets no `font-weight` at all**, so prod's card and
      offers-page labels inherit the body's 400. The proto writes `font-medium`
      (500) on all of them. `Button.vue` DOES set `font-medium`, so the modal
      footers are right and only the `UiButton` surfaces are heavy.
    - **Heights and paddings.** The offers-page card CTAs are `px-4 py-2`
      (36px) against prod's `px-5 h-10` (40px). It changes layout, so it is a
      decision rather than a transcription fix.

    **The warm-up card is prod's now** (2026-12-11, for Decision onboarding's
    control): `UiButton` primary `lg` with no weight (`px-8 h-14`), the badge
    `text-xs xs:text-sm` with a 1em icon, and the wrapper `md:h-[700px]`
    (prod's `C2BDecision.vue`; it was `md:min-h-[700px]`).

11. **Accordion/FAQ.** Use the MAccordion pattern: `<details class="group peer">` + sibling content div with `grid grid-rows-[0fr] opacity-0 peer-open:grid-rows-[1fr] peer-open:opacity-100 duration-150 transition-[grid-template-rows,opacity]`. Item wrapper: `bg-white p-3 rounded-md`. Title: `text-sm text-gray-700 group-open:font-bold`. Icons: `caret-down`/`caret-up` 16×16 `text-slate-500`. List gap: `space-y-2.5`. FAQ content comes from `faq.sellers_profile_faqs` in `vue-i18n-locales.generated.js` — all items, exact HTML.

12. **Nav bar — one shared definition, `site-nav.js`.** Never inline nav markup in a page and never re-add nav HTML to `layout.js`. A page opts in with `<div id="site-nav"></div>` followed immediately by `<script src="site-nav.js"></script>` (the script must come right after the mount so the nav exists before any inline page script that reads `#nav-login-label`).

    Blue variant, matching prod `ONavigationBar.vue` with `color="blue"`: spacer `<div class="h-20 bg-av-blue">` then a single `fixed h-20 bg-av-blue z-50` header, inner `nav` at `max-w-[1440px] mx-auto px-6` (prod's `max-w-screen-xxl`; `screens.xxl = 1440px`). White logo, menu items pushed right with `ml-16`, "Aloita kilpailutus" CTA + the account menu on the right from `lg`; below `lg` a hamburger opens a drawer holding the menu, the account menu and the CTA (see **Account menu and profile page** below).

    **Scroll = headroom.** One nav, no second white nav. Pinned within the top 96px; scrolling down past that unpins it (`translateY(-100%)`), scrolling up pins it back. `transition: transform 200ms linear`. Ported from prod's `useHeadRoom.js` (headroom.js, offset 96) + `sass/headroom.scss`.

    **Funnel pages have no nav** (details/price/services/photos/contact/success) — they omit both the mount and the script. Currently on the nav: `index.html`, `help.html`, `price-guess.html`, `santa.html`, `hinta-arvio.html` (marketing), `offers.html`, `decision.html`, `profile.html` (app pages, `data-auth="required"`), `dac7.html` (app page without the flag: prod opens it from the emailed link without a login), and `login.html`, `reset-password.html` (guest pages, no menu, logged out).

    **Menu items only on marketing pages.** In prod, `ONavigationBar`'s `menuItems` prop defaults to `[]`, and only two consumers pass anything: `Header.astro` (marketing, from Contentful) and `offers/landing` — there only for B2B sellers (`isB2BSeller ? menuItems : []`). Every consumer-facing app page (`offers/decision`, `PersonalInformationPage`, `auth`, `not-verified`, `complete-profile`) passes none, so `MMenu`'s `v-if="menuItems.length"` renders nothing. A proto page opts in with `<div id="site-nav" data-menu="marketing">` — currently only `index.html` and `help.html`. The CTA and "Kirjaudu" are NOT gated: prod's default `#actions` slot renders `MMenuCTA` + `MProfileMenu` on all of those pages.

    Prod source: `ONavigationBar.vue`, `Header.astro`, `useHeadRoom.js`. As of the 2026-08-20 dump the **white variant is gone** — the `color` prop was removed from `NavigationBarProps` entirely, `navigationVariants` is a fixed `bg-blue` object, and the spacer is unconditionally `h-20 bg-blue`. Blue everywhere is now prod, not a divergence.

13. **Never invent a component, and never change a shared one without the
    inventory.** Rules 1–3 forbid inventing style, copy and structure; this is
    the same rule for components. **Preference order, and it is Jussi's:
    reuse what exists → redefine an existing token → create something new,
    last.** *"I like when we stop using deprecated components, don't like when
    we create new ones, and like aligning button styles across the app
    (seller + buyer side)."*

    **The procedure is the `shared-component-change` skill, not this file** —
    six checks to run before proposing, and the shape of the artefact that
    carries it. It is a portable procedure, so it lives in the skills layer
    where devs on other repos can use it too; this file holds only what is true
    of THIS repo. Read the skill before proposing; read the worked example
    below for what it looks like against prod.

    **Prod documents its own component structure now; read it before any
    inventory** (since the 2026-11-02 dump, by the Platform team). Start at
    `../prod/current/docs/frontend-components/README.md`, which names the
    topic file per task, the same way its skill
    (`.ai/skills/frontend-components/SKILL.md`) tells an agent to. Use the
    README's **Finding things** commands, not repo-wide grep; Platform's own
    trial found one confident false "it doesn't exist" this way. **An empty
    search result is not proof of absence**: check the command first
    (`grep -r 'a|b'` needs `-E`, `--include` does not brace-expand). What the
    docs settle, and this file no longer has to work out by hand:

    | | |
    |---|---|
    | Lanes | public marketing = Astro (`resources/astro`, Contentful) · logged-in app = Vue inside Blade · email and PDF = Blade only (`resources/views/mail`, `/pdf`). The email tool here is the Blade lane |
    | Current vs legacy | `resources/assets/app/` (`@app`, `@atoms`, `@molecules`, `@organisms`; A/M/O prefixes) is where all new components go. `resources/assets/js/` is legacy: read to reuse, never extend |
    | Dead ends | `resources/assets/js/components/ui/Ui*.vue` are shadcn-vue primitives and shadcn-vue is abandoned, which is why `UiButton` is deprecated; `components/ui/{atoms,…}` was an earlier atomic attempt, replaced |
    | Every `@app` component | ships with a `.spec.ts` and a `.stories.ts` beside the `.vue`. Missing ones are gaps, not precedent |
    | Conventions for a candidate | `AButton` is the reference: `<script setup lang="ts">`, an exported `<Name>Props`, JSDoc with `@default` on every prop (Storybook autodocs reads it), `cva` with `variant` + `intent`, `cn()` + `useClassMerging`, no `class` prop. Inside `.astro`, an inline `:style` instead of `<style scoped>` |
    | Copy | source of truth is `resources/lang/fi/*.php`; `vue-i18n-locales.generated.js` is generated, read it but cite the lang file. `resources/lang/en/` is a partial stub, which is why prod has no English for many strings |
    | Per-country values | phone numbers, social links and the like live in `config/country/finland.php`, never in components |
    | Planned tiers | Templates (T) and Pages (P) are planned, not built. A Storybook page will be "one story per state, with realistic fake data", the same idea as this proto's scenarios |
    | Marketing deploys | publishing in Contentful triggers the static rebuild (`DeployContentfulController.php`) |

    **When the docs and the code disagree, trust the code and say what
    differs**, as the docs themselves ask. `docs/frontend-components/prototyping.md`
    is Platform's guide for designing on the real code (full local stack,
    Storybook first, pick the lane); this proto is not that, but a component it
    builds as a prod candidate (`vue-tests/`) follows `building-components.md`.

    **The worked example is `accept-button-lab.html`** (2026-09-17, the
    `intent="success"` change). Everything the inventory turned up, which is
    repo knowledge and belongs here rather than in the skill:

    | | |
    |---|---|
    | Components serving this role | **three**, and **two are deprecated** — `elements/Button.vue` (15 consumers) and `ui/UiButton.vue` (68) both point at `atoms/AButton.vue` (11) — files using each, outside stories and tests, 2026-10-07 dump |
    | Consequence of the ratio | the migration has barely started, so a token change has to land in **both** `UiButton` and `AButton` until one is gone |
    | Same name, two hues | `intent="success"` is lime on the button and **`text-green-600`** in `UiIcon.vue` / `ASpriteIcon.vue`. The button is the outlier — this turned out to be the strongest argument in the whole proposal |
    | Seller side | three accepts, **one colour** since the 2026-10-15 dump: card, confirmation and in-thread are all `AButton variant="primary" intent="success"`, green-400 + black. Before: card blue (`UiButton`, no intent), the other two lime |
    | Dealership side | three accepts, all `UiButton variant="primary" intent="success"` — `DealerAcceptCounterOfferAction`, `DeliveryAgreedActions`, `PastDeliveryDateConfirmModal` |
    | All of them sit on **white** | Reveal's panel, the CallSeller card, and — for the dealer accept — the seller's own `bg-white` speech bubble |
    | Variants with **zero** consumers | `default`, `secondary`, `ghost`, `link` of `success`. Every consumer is `primary`, so today the fill is always opaque and the page background cannot affect a label |
    | Untouched by the change | `UiBadge` `lime`/`light_lime`, `OProductCard`, `OContainer`, `ReservePriceNotice`, `B2BReserveStatusBadge` — none reads a button's `intent`. **The tab's success was added to the change on 2026-10-09** (Jussi): `green-700` label and underline, `green-800` pressed; no live consumer. It shipped in the new **`ATab`** atom (`app/components/atoms/ATab/ATab.vue`); `UiTab.vue` is deprecated and was deleted in the 2026-10-15 dump |

    **And the check that cost me the argument, kept here because it is the one
    most likely to repeat:** I led with "lime fails AA in 7 of 14 states". With
    the label fixed to black, **lime passes too, and scores higher than green**
    (13.93 / 10.63 against 12.05 / 9.22 — `lime-400` is the lighter fill).
    Contrast settled the LABEL, never the hue. The skill's check 6 is this
    lesson generalised.

## Copy guidelines — seller-facing Finnish

Read before writing or changing any copy. Moved here from the untracked
`docs/copy_guidelines.md` (2026-10-19) so the team shares one copy.

**Tone.** Calm, clear, supportive. Warm without being effusive: write what a
Finnish person would actually say out loud. Explain value before asking for
action.

**Avoid**
- Pushy, urgent, sales-like tone.
- Anything that can create a negative feeling towards AutoVex at a critical
  moment (the decision page, a negotiation, a rejection).
- Words of obligation or control in anything that follows an ask: sitoumus,
  lupaus, muista, velvoite, "sinun pitää". Never remind a seller of a promise
  or check up on it. The ask itself may name the commitment plainly
  ("sitoudun…"); everything after it assumes the best.
- Over-formal or over-grateful phrasing. "Kiitos, että annoit autoliikkeille
  mahdollisuuden tehdä tarjous autostasi" is more than any Finn would say.
  Keep thanks short: "Kiitos, että odotit tarjouskilpailun loppuun."
- Referring back to a choice the seller made days ago as if they remember it
  ("Valitsit…"). If a past choice matters, say what it led to.
- Naming a benefit without its condition when the benefit depended on one.
- Promising outcomes the product cannot guarantee. Hedge with "voi"
  ("…mikä voi nostaa tarjouksia"), never "saat enemmän tarjouksia".
- Mentioning selling elsewhere, even to rule it out ("muualle" plants the idea).
- Synonyms for the same thing within one flow. Pick one term and keep it:
  lisänäkyvyys, not lisänäkyvyys in one line and "parempi näkyvyys" in the next.

**Use**
- Tarjouskilpailu, Myyjä, Autoliike.
- Valinnainen for optional, not vapaaehtoinen.
- Active, first-person answer options in the seller's own voice
  ("Kyllä, sitoudun odottamaan AutoVexin tarjoukset"), not passive states.

**Assume the best.** When the seller was asked to do something earlier, later
copy assumes they did it and thanks them, rather than reminding them or
requiring it. "Kiitos, että odotit tarjouskilpailun loppuun", not "Muistathan,
että sitouduit…". The thanks does the reminding.

**Value before the ask.** State the value before asking for any commitment. In
a question with options, the question carries the value ("Haluatko autollesi
ilmaista lisänäkyvyyttä?") and the answer carries the condition.

**One job per line.** Each line says one thing: a heading names, its line
explains the benefit, a label states the condition, a description gives scope
and period. Do not repeat in the description what the label already says.

**Writing it.** Write the Finnish first and check it reads naturally to a
Finnish speaker; an English gloss is a reading aid, not the copy. Correct
Finnish grammar over a requested literal wording, and say when you did
("…, mikä voi nostaa tarjouksia" rather than "…ja voi nostaa tarjouksia",
which makes the listing the subject).

### Terminology: C2B and B2B

Added 2026-11-05 from the team's two terminology sheets (Jussi; not sensitive,
fine in the public repo). Check every piece of copy against the table for its
side when ideating, building, writing a spec or testing: one situation, one
term. The two tables differ, so pick by who the seller is (consumer or
company), not by habit.

#### C2B (consumer seller)

| Situation | Correct term | Terms not to be used |
|---|---|---|
| Customer fills in their car details | Myynti-ilmoitus / Täytä myynti-ilmoitus | Tarjouspyyntö / lomake / hakemus |
| Customer submits their car | Myynti-ilmoitus / Julkaise myynti-ilmoitus | Jätä tarjouspyyntö / lähetä ilmoitus |
| Review call | Hinta-arviopuhelu | Tarkastussoitto / Tarkastamme ilmoitustasi |
| Car dealerships compete | Tarjouskilpailu | Huutokauppa / Tarjouskauppa |
| Offer received on car | Tarjous / Ostotarjous | Hinta |
| Accept offer | Hyväksy tarjous | Myy auto / Hyväksy osto |
| Seller negotiates offer received | Vastatarjous | Neuvottelu |
| Car dealership increase their offer | Vastatarjous | Neuvottelu |
| Car dealership gives their final offer | Korotettu tarjous | Neuvottelu, viimeinen tarjous |
| Delivery of car to car dealership | Auton luovutus | Auton jättö |
| Offer rejected | Hylkää tarjous / Tarjous raukeaa | Lopeta kauppa |
| Price reached after auction | Hinta / Paras hinta | Pyyntihinta / Hintapyyntö / minimi hinta |
| Price-estimation | Hinta-arvio | Auton hinta / Pyyntihinta / Hintapyyntö |

The table above is Marketing's corrected sheet (2026-11-06), which replaced
the first version: the review call gained its ruled-out terms and an offer now
rules out "Hinta" rather than "Auton hinta". "Hinta" appears in both columns:
correct for the price the auction reached, ruled out for an offer received.

#### B2B (company seller)

| Situation | Correct term | Terms not to be used |
|---|---|---|
| Customer fills in their car details | Myynti-ilmoitus / Luo myynti-ilmoitus | Tarjouspyyntö / lomake, hakemus |
| Customer submits their car | Myynti-ilmoitus / Julkaise myynti-ilmoitus | Jätä tarjouspyyntö |
| Car dealerships compete | Tarjouskilpailu | Huutokauppa / Tarjouskauppa |
| Offers received on the car | Tarjous / Ostotarjous | Auton hinta |
| Company accepts offer | Hyväksy tarjous | Hyväksy osto / Myy auto |
| Asking price reached | Tarjous hyväksytään automaattisesti | Tarjous voittaa automaattisesti, auto myydään automaattisesti |
| Seller negotiates offer received | Vastatarjous | Neuvottelu |
| Car dealership increase their offer | Korotettu tarjous | Neuvottelu |
| Delivery of car to car dealership | Auton luovutus | Auton jättö |
| Offer rejected | Hylkää tarjous / Tarjous raukeaa | Lopeta kauppa |
| Asking price | Hintavaraus | Pyyntihinta / Hintapyyntö / minimi hinta |
| Offer received through auction | Korkein tarjous | Auton hinta |

**How it meets prod's copy** (Jussi, 2026-11-05):

- **Prod keeps its own terms until the team changes them widely.** Prod's
  Finnish uses several ruled-out terms today: in the 2026-11-02 dump's
  `resources/lang/fi`, "Tarjouspyyntö" appears 50 times, "Neuvottelu" 34,
  "Pyyntihinta" 24 and "Huutokauppa" 9, and the contact step's submit
  (`tenderform.personal_info.submit`) is "Lähetä ilmoitus", which the C2B
  table rules out. A transcription of prod, and so the proto's control, keeps
  prod's word (rule 2). Do not "fix" a prod string to match the table in
  passing.
- **New copy: the table first, prod second.** For any new or changed copy
  (initiative arms, spec pages, user-test material, anything for the Business
  side), take the term from the table. Use prod's wording only for what the
  table does not cover.
- **When unsure which term to use, ask Jussi** rather than pick one. A new
  string that has to sit beside a prod string using a ruled-out term is the
  usual case.
- **"Hintavaraus" is already prod's own B2B label**
  (`auction.auction_details.reserve_price`).

## Findings register — `findings/`

Product issues, gaps and opportunities we notice but leave out of the work at
hand: from Design QA of PR previews, from design iteration (anything a design
spec deliberately leaves out), and from reading prod dumps. Started 2026-10-22
after the PR 2546 Design QA. `findings/README.md` holds the entry format,
statuses and review log; one file per area (`FUN`, `OFF`, `DEC`, `EML`, `BO`,
`DS`, `ENV`).

- **Read it** when an initiative starts or changes scope (every area it
  touches), and say which entries the initiative takes on.
- **Add to it** whenever something real is found outside the current scope,
  including a PR's own Design QA findings (as `Reported` until fixed).
- **Re-check it** against every new prod snapshot (`../prod/current`): code-based
  `Open`, `Reported`, `Parked` and `Watching` entries get a new **Last checked**;
  fixed ones move to `Fixed` with the snapshot's date. Never renumber or delete
  entries.
- **Proto-only divergences stay in this file**, not in the register.
- **It is tracked and mirrored publicly**, so the same exclusions as everywhere
  else apply: no security findings, no confidential figures or undecided A/B
  results, no ticket links or ids, no credentials or signed links.

## Proto bar rework — BUILT 2026-10-20, all four batches, pushed

Agreed with Jussi over several rounds; build in the batches below, one commit
each, and tick them here as they land. **Restore point: git tag
`proto-bar-before-rework`** (local, on 9b01a49) — `git checkout
proto-bar-before-rework -- proto-bar.js proto-mock.js proto-mode.js <pages>`
brings the old bar back without losing unrelated work. Commits are local until
Jussi says push.

**Target bar:** `Prototype · Mode ▾ · Scenario ▾ · Variants ▾ · Seed car ▾ ·
Events ▾ · Reset · Go to ▾`. One question per control; no page adds its own
button any more.

| Control | Answers | Holds |
|---|---|---|
| Mode | who is viewing, how to share | Dev / Test + Copy test link |
| Scenario | a pre-built situation | unchanged; must keep writing the SAME stored values the other menus control, never a competing mechanism |
| Variants | which design candidates | one select per initiative, several at once |
| Seed car | what the seller entered | the one-click seed + exceptions |
| Events | what happened since | AutoVex review, auction, dealer response, market data, system |
| Reset | start over | also forgets every remembered variant and forced outcome |

**Seed car exceptions, in funnel order:** Review (Review / No review — an
outcome override, not mileage; the proto never models the real criteria) ·
Photos (Complete / Missing) ·
AutoVex exclusive (— / Yes / No; picking Yes or No turns v2 on, other
variants untouched) · Logged in (No / Yes). Car details (Found / Partial /
Not found) was added first in the list on 2026-10-20, and Same car elsewhere
(— / review / auction, the duplicate-ad guard) before it on 2026-11-20. Each exception is one entry
in a list in `proto-mock.js` with a URL param, applied at load in test mode
too. A variant-only answer names its initiative + arm and switches it on.

**Copy test link** (inside Mode): always starts at the front page,
`mode=test` + every variant in force + only outcomes the participant cannot
produce (today: Review / No review). Seller answers are NOT carried.

**Batches:**
- [x] 1 — Variants popover (one select per initiative, "Mixed" gone, All to
  production) + Reset renamed and clearing variants
- [x] 2 — Seed car exceptions + answers that switch variants on; "Exclusive
  answer" leaves Auction settings
- [x] 3 — Events: Auction settings renamed, Advisor booking, Similar cars data
  and upload errors moved in as sections
- [x] 4 — Mode popover with Copy test link

Regression risk accepted by Jussi: team members open single deep links, so
existing URLs only need to keep resolving (param names, arm ids, scenario ids
unchanged).

## Proto Modes — dev vs test

`proto-mode.js` (loaded in `<head>` on every page) decides whether the
prototype's own tooling is visible. **The proto DEFAULTS TO DEV** — the team
uses it far more often than the roughly monthly user tests, so scenario
switchers, variant switchers and the prototype-instructions link are on unless
explicitly turned off.

| URL | Mode | Effect |
|---|---|---|
| *(no param)* | `dev` | All proto tooling visible. The default. |
| `?mode=test` | `test` | All proto tooling hidden. **Sticks** across pages and tabs. |
| `?mode=dev` or `?dev=1` | `dev` | Clears a stored test mode. |

Test mode persists in `localStorage` (`autovex_proto_mode`), not the URL, so a
moderator hands over ONE link and the participant keeps the clean view
everywhere — including links opened in a new tab, which is exactly when dev
chrome must not reappear. The cost is that test mode outlives the study, so
while it is active the console logs the exit instruction: invisible to a
participant, findable by whoever picks the machine up next.

**Mode ▾ is a popover** (2026-10-20): Dev / Test, plus **Copy test link** for a
user-test participant. The link is `index.html?fresh=1&mode=test` + every
variant in force + only the outcomes a participant cannot produce themselves
(today a forced `review=yes|no`); seller answers are never carried. The popover
lists what the link includes and shows it in a field to select by hand where
the clipboard is blocked. **`?fresh=1`** (proto-mode.js) clears the funnel,
offers and decision stores, every remembered arm and the forced review before
the link's own params apply, then drops itself from the address, so a reused
test machine starts clean and a reload mid-test does not wipe progress. For a
link to one specific view, copy the browser address as before.

Exposes `window.protoMode` (`'dev' | 'test'`), `window.protoDev` (boolean) and
`window.protoVariant(name, fallback)` — see **Initiatives** below.

**One control surface: `proto-bar.js`.** All proto tooling lives on a single
thin strip fixed to the viewport bottom — deliberately styled like browser
chrome (grey, system font, native `<select>`s) so it never reads as AutoVex UI.
Dev mode only. Present on every page, including ones with no scenarios, so the
mode is always legible. Collapses to a small corner tab; that state persists.

It replaced five inconsistent per-page drawers (offers, decision, photos,
success, dac7), the delivery-variant switcher on details, and the footer's
"Prototype instructions" link. `photos.html` also lost its `<footer>` — it was
the only funnel page with one, and it existed solely to host that drawer.

Shows, in fixed slots on every page (2026-10-20): a `Prototype` identity chip,
**Mode**, **Scenario**, **Variants** (one select per initiative), **Seed car**
(what the seller entered), **Events** (what happened since: AutoVex review,
auction, dealer responses, market data, system), **Reset**, and **Go to**. No page name, no collapse control — the bar stays
visible. The Mode row is thin value while there are only two modes; it earns its
place once there are more.

**Pending:** a dedicated scenario-reference page, with each scenario
collapsible. The old single modal listing every scenario of every page was
removed; its content is in git history (`layout.js`, before the bar-cleanup
commit) for whoever builds that page.

A page declares what it offers by setting `window.protoPage` before
DOMContentLoaded:

```js
window.protoPage = {
  scenarios: [ { group: 'Drafts', items: [ { id, label } ] } ],  // or flat
  scenarioParam: 'scenario',        // default
  scenarioExtraParams: ['copy'],    // other params an option may set
  initiatives: [ {
    slug:    'seller-intent', // the identity; name + spec come from the registry
    default: 'v2',         // what THIS page renders with no param
    variants: [ { id: 'control', label: 'Control — current design' } ]
  } ]
};
```

**Page-specific tooling lives in the Events popover, not in a button of its
own** (2026-10-20; it was a per-page button named by `panelLabel`, "Auction
settings" on decision). A page's `fields` and `actions` become sections of
Events, headed by their labels; the built-in **Review — AutoVex** section (the
advisor booking, formerly its own "Advisor booking" button) comes first:

```js
window.protoPage = {
  fieldsLabel: 'Auction — dealerships',  fields:  [ { key, label, placeholder, width, keepEmpty } ],
  actionsLabel: 'Dealer response',       actions: [ { label, title, run } ],
  actionSections: [ { label, actions: [ { label, title, run } ] } ]  // further sections, after `actions`
};
```

Current sections: decision **Auction — dealerships** + **Dealer response** +
**Market data — similar cars** (the last via `actionSections`, added
2026-10-27 because decision already used `actions`), offers **Market data —
similar cars**, photos **System — upload errors**. Older
notes in this file that say "Auction settings", "Similar cars data", "Upload
errors" or "Advisor booking" mean these sections.

`fields` are URL params the page reads at load (decision.html's offer prices),
applied together on Enter or via Apply. `keepEmpty` keeps a present-but-empty
param, which decision uses to mean "force a single offer" as distinct from the
param being absent. `actions` mutate simulated state rather than navigate
(decision's four **Dealer response** actions: reply-and-continue, close with
prod's pre-filled message, close with no message at all, and reset); picking one
closes the popover, which would otherwise sit over the result it just produced.

The two close variants exist because prod's closing `message` is
`nullable|string|max:999` and `CloseNegotiation` stores exactly what arrived —
`CloseNegotiation.vue` pre-fills `close_negotiation.message_pre_filled`, but a
dealer who clears the box closes with the amount alone. Both are what a seller
can really receive, so both are testable. A close never moves the price (it
copies `tenderOffer->amount`), and prod gates the dealer's close control on
`dealerCanSendMessage` exactly as it gates their reply, so closing is reachable
only in place of answering a counter-offer — never straight after their own
reply.

**Reset counter offers navigates, it does not clear in place.** Clearing
`NEGOTIATIONS` and re-rendering left the modal open over the thread it had just
deleted, and left the page on a negotiation-derived scenario whose cards still
said "Vastatarjous lähetetty" — which the seeding blocks would then rebuild on
the next load. Reset now drops the negotiation, returns `counter-offer-sent` /
`dealer-replied` / `negotiation-stopped` to **`seen-offers`** (the same world
without a negotiation: same request shape, offers already revealed, reaction
window open) and reloads. Any other scenario is kept — reset undoes the
negotiation, not the tester's setup.

**Picking a scenario starts that scenario's world** (2026-10-09). The saved
negotiation used to be restored for every scenario, and each negotiation
scenario seeded its thread only when none existed — so 8 of the 12 switches
between `seen-offers` / `counter-offer-sent` / `dealer-replied` /
`negotiation-stopped` rendered the PREVIOUS scenario's state (closed showed
"Vastatarjous lähetetty", and so on). Now a `?scenario=` that differs from the
saved one is treated as a pick and the saved negotiation is dropped; a reload
keeps it. Every in-page action that changes the scenario goes through
`setScenario()`, which also rewrites `?scenario=`, so a reload after a
simulated dealer reply, a sent counter offer or a reject is not mistaken for a
pick. Cost, accepted: sending your own counter offer and then picking "Dealer
replied" from the bar (or an email link) shows the seeded thread, not yours —
use Auction settings → Dealer response for that.

Inline, these were seven controls on a strip shared with every page's own rows —
decision.html alone put more on the bar than the rest of it held. The cost of
collapsing is that an override becomes invisible, so **the button reports one**:
it takes the dark chip styling plus a count, and names the values in its
tooltip. Without that a hand-written `?asking=` would be hidden behind a closed
panel.

`keepEmpty` only started working when `withParams` stopped treating an empty
string as "delete the param" — it had been deleting `second=` on every Apply, so
"force a single offer" was reachable only by hand-writing the URL. Callers pass
`null` to clear; `''` now means set-and-keep.

An item may carry `params: { copy: 'soon' }` to set more than one param at
once — `success.html` needs `scenario=` and `copy=` together for the
review-call timing states, and two items may share an `id`. Any key listed in
`scenarioExtraParams` that an option does not set is cleared on navigation, so
switching away never leaves a stale param behind.

Page links resolve against the proto root, derived from `proto-bar.js`'s own
`src`. Guessing from the path would break on `design-specs/` pages, and
assuming `/` would break wherever the proto is served under a subpath.

**Scenario vs Variant are separate rows, deliberately.** Scenario = a state of
the world a real seller could be in. Variant = a design candidate that exists
only because we are proposing it. `details.html`'s delivery selector was a
variant, not a scenario, while it was being tested.

## Initiatives — every variant belongs to one

A variant exists because some **initiative** proposes it. The bar has ONE
**Variants** row per page and groups its options under the initiative's name —
the same shape the Scenario row already uses for grouped states. One row scales
as initiatives accumulate, where a row each would push the bar off the screen,
and the grouping keeps every arm traceable, which a flat "Variant 1 / Variant 2"
list drawn from several initiatives could never be.

**The registry in `proto-mode.js` (`INITIATIVES`) is the single identity.** Each
entry is `{ slug, name, spec, prodArm }`; the slug is the URL param AND the
design-spec filename, so one grep finds every trace of an initiative. A page
declares only its own business — `{ slug, default, variants }` — and never
repeats the name or the spec path. Arm ids are `control` (today's design) and
`v1`, `v2`, … Scenarios an initiative introduces use the bar's `group:` support
with the initiative name as the optgroup label.

Registering matters twice over: an arm param is remembered the moment it appears
in any URL, not only on the pages that read it (otherwise a link to the funnel's
first step could not pin an arm for a change landing three steps later), and
selecting one variant can clear the others, including initiatives whose pages
you are not currently looking at. Add an entry when an initiative is created,
remove it when its winning arm is promoted.

**`prodArm` is not the same as a page's `default`.** `prodArm` is the arm that
matches production; `default` is what a page renders unasked. Every live
initiative currently defaults to its `prodArm`, so with no selection the whole
proto renders production — which is the state a user-test participant must land
in. The distinction is kept because an initiative may need to default to a
candidate while it is being demoed; choosing a page's default in the Variants
popover forgets the arm, so "nothing remembered" stays the page-default state.

**Several variants at once, one per initiative** (2026-10-20, replacing "one
variant at a time"). The **Variants ▾** popover has one select per initiative on
this page, then **In force on other pages** (each switchable back to production
from anywhere), then **All to production**. Changing one initiative leaves the
others alone; the button reads `Variants (N on)` with the arms in its tooltip.
"Mixed" is gone: it existed only because one select could not show a
combination. URLs did not change — each `?<slug>=<arm>` still pins that one
initiative — and **Reset** now forgets every remembered arm, so it always lands
on production.

**Arms are sticky, via `window.protoVariant(name, fallback)`** in
`proto-mode.js`. An initiative usually spans several funnel steps, and funnel
navigation is a plain `window.location = 'contact.html'`, so a URL-only param
would die at every step boundary. Same precedence as the mode: param wins and is
remembered (`autovex_proto_variant_<slug>`), then the remembered arm, then the
page's default. It lives in `proto-mode.js`, not the bar, because the bar is
dev-only while arm links must work in test mode — that is how a moderator pins a
participant to one arm. A remembered non-default arm is logged to the console on
load, same escape hatch as test mode; picking `— none —` on the bar forgets it.

**Pages normalise what gets remembered.** A legacy alias or a typo'd arm
(`?enhanced-negotiations=bogus`) would otherwise stick in
localStorage and leave the bar's row on `— none —` while the page rendered
something else. A page maps or clears it with `window.protoVariantSet(name,
value)` (`null` forgets), and the bar only ever selects a value the initiative
actually declares.

**The Enhanced negotiations spec is written for ticket-writing, not for
reading as an argument.** Its change log is `# | Change | Where | Scenario` — a
dev needs the surface (negotiation modal · decision page card · decision page
hero · emails) and the state that reaches it. Each section leads with **What
changes** as a spec list, carries a small HTML mock of the affected block built
from the same tokens the proto uses, links to the exact prototype URL for that
state (`../decision.html?scenario=…&enhanced-negotiations=v1`), and ends with one
small-print **Why:** line. Finnish copy carries an English gloss — the devs do not
read Finnish. **No production file names, component names or translation keys
appear on it**; colour tokens and copy do. Section titles name the solution
("3 — Negotiation modal header"), never the reasoning.

**Copy changes carry a diff, and it is a convention now.** `.av-del` (error-700,
line-through) is text that goes, `.av-ins` (success-800 on success-100, bold) is
text that arrives — colour is never the only signal, so the marks survive
greyscale and colour-blind reading. **Deletions live in the "Today" line and
insertions in the "After" line**, never mixed, and each quoted string carries a
grey English gloss (`.av-gloss`) underneath, labelled as a reading aid rather
than copy. The devs do not read Finnish, so a truncated `…` quote or a diff
without the surrounding sentence is not reviewable: **quote the whole sentence,
or the whole paragraph if a sentence is being deleted from it**, and state what
stays untouched. Review/No review's changes 3 and 4 were rebuilt this way — six
FAQ edits and three emails, one card each rather than a four-column table, since
a full sentence pair plus two glosses does not fit a table cell.

**Name an email by its subject line.** Change 4's rows used to say "Email
verification", which does not identify anything in a mailbox. Each email now
leads with subject + greeting + when it is sent + which block changes, and
`[square brackets]` mark a send-time value. Prod file names, component names and
translation keys still never appear.

**Change 4 is CLOSED with no change to any transactional email** (2026-09-07).
It had been "Ongoing work" with two approved copy edits; reading all three
candidates against the actual trigger closed it instead, and the initiative now
reads `3 ready to build · 1 reviewed, no change · 1 later, with Marketing`. The
three decisions, each turning on the trigger rather than the wording:

| # | Email | Why it stays |
|---|---|---|
| 4.1 | Email verification, new seller | **It promises no call.** "…ja tiimimme on tarkastanut ilmoituksesi" says the team CHECKS the listing, which is a different claim from phoning the seller — it commits us to nothing the seller then waits for, so a no-call publish does not contradict it |
| 4.2 | Missing photos reminder | **Every recipient really has been called.** Only an advisor can trigger it, and they trigger it during or after the review call, so "asiantuntijamme kanssa käymäsi puhelun mukaisesti" is true by construction |
| 4.3 | Auction ended · no offers | Honest, usually the real reason, and the only part of that email that answers the seller's question — softening it would cost the seller the explanation to spare us the awkwardness |

**The distinction that closed it: a promise of a CALL is the problem, a mention
of a review is not.** The initiative exists because sellers wait for a call that
never comes. Copy that says we look at the listing carries no such wait, and it
stays broadly true while any share of listings is reviewed.

Both `v1` overrides, both `initiative` links and the one `unchanged: true` are
gone from `email-content.js`, so the tool shows every one of these emails with no
badge and offers no arm — an arm that renders identically to control reads as
"the change is in and it looks the same". `emails.html` keeps its generic
per-email arm machinery; **Enhanced negotiations' change 7 is now its only
consumer**, and that one swaps a link target rather than copy, so the
`active.v1.body` branch of the variant label is currently unreached.

The spec section survives as a **recorded decision**, following 4.3's own
pattern: slate `Decided · no change` chips, "Nothing to build here", each email
quoted with *why it was considered* and *why it stays*, and a **What would
re-open this** card — because two of the three rest on how the email is
triggered, not on the wording. If photo chasing is ever automated, 4.2 becomes
untrue; if listings stop being checked before publishing at all, 4.1 does. The
numbering is deliberately NOT shifted: the team has the page, Change 5 stays 5.
`Ongoing work` as a status is still the right chip for something specified and
agreed but not yet scheduled — it just no longer applies to anything here.

**All the remaining email work is Change 5**, the Marketing-owned lifecycle
family, which is where the actual call promises live (one in a subject line).
The hero paragraph says "our marketing emails" rather than "the emails" for that
reason.

**Two markers keep the tool honest about copy it is showing, and NEITHER is in
use.** `draft: true` on a `v1` renders "placeholder copy, not approved" in the
list badge, the bar's variant label and the meta panel — without it a green
`v1 differs` asserts an approval nobody gave. `unchanged: true` on a STATE
renders a slate `unchanged` badge instead of `candidate`, for a mail whose
initiative reaches only some of its states — Review/No review's verification
email was the one user, marking the returning-seller version as deliberately
untouched, and it went with change 4. Both renderers stay: the next initiative
that wants something to react to before sign-off, or that touches one state of a
conditional email, needs them and they are already wired.

**The bar now shows arms in force on OTHER pages even when this page proposes
nothing.** `elsewhere` in `proto-bar.js` used to be computed inside the branch
that runs only when a page declares an initiative, so a page with none rendered
a disabled `none on this page` while a remembered arm was pinned for the whole
prototype — the exact invisibility that group exists to prevent. It is hoisted
above the branch, and (since 2026-10-20) the popover's **All to production**
clears every remembered arm from any page. Found because this spec page's own
change-4 link carried `&review-no-review=v1` for an email that had no override:
the link silently pinned the arm for `price`, `contact` and `help` while the
email tool correctly showed production copy.

**Change 5 is parked, not pending, and it is the one section written for
ANOTHER TEAM.** The SendGrid lifecycle emails are Marketing's, so its change-log
status is `Later · with Marketing` rather than an amber `Needs an owner` — amber
read as work waiting on us — and no wording is proposed for emails another team
owns.

Rewritten (2026-09-07) as **a brief Marketing can act on**, because the previous
version was written for a dev reading a spec: it opened with meta-commentary
about why the section was on the page at all, and a reader had to work out what
they were being asked to do. The shape now is: an **In short** card explaining
selective review calling in three short paragraphs (what is changing, why the
communication has to change with it, what we need from them), a one-line
**Who does what** strip, then three plainly-titled blocks — *The emails we know
about* (subject lines with an English gloss, worst first, plus the one that was
checked and needs nothing), *What to look for* (five patterns, each with an
example Finnish phrase and the consequence), and *How to fix a line* (delete it,
or make it conditional with the support pages' own `tarvittaessa` /
`tapauskohtaisesti` — and avoid a soft "saatamme soittaa", which still creates a
wait). It ends with the three-senders warning, which Marketing needs and a dev
does not.

**The rule this establishes: a spec section addressed to a non-dev team drops
the spec conventions.** No Where/Scenario chip pair, no acceptance criteria, no
prototype link, no reasoning about which branch fires — an overview of the
change, examples, a checklist, and what to do about each hit. The audience is
named in the heading (`(for Marketing)`) and in the first chip
(`For Marketing · not a dev task`) so a dev skims past it.

**Both spec pages now share that shape.** `review-no-review.html` was given the
same treatment — a Where/Scenario chip pair under each heading, a short
**What changes** card before the detail, and a prototype link per change (its
long "what must be true afterwards" lists became **Acceptance criteria**, so the
short card is not read as a duplicate). Its change log gained a Scenario column
to match. Use this shape for the next spec page rather than inventing a third.

**It is numbered 1–16 in BUILD order**, which is not the order the work happened
in — change 1 is the help block because changes 2, 3 and 9 put copy inside it, and
the thread and its first bubble sit together. Two of the old numbers are gone: the
"binding" change folded into change 2's sentence pair, and "standing offer visible
while typing" folded into the auction-result bubble. The deadline is out of the
numbered list entirely and sits in its own section, now **The dealership's
deadline** (anchor still `#open-questions`). It was "Needs a decision before
build" until 2026-10-09, when the team decided to state it in the waiting hero
(change 16) as "(viim. 24 h kuluessa)" — see PR 2526 below. The batch history lives here in CLAUDE.md instead.

**The spec page lists five changes, numbered 1–5** — price step, contact step,
support FAQ, transactional emails, SendGrid lifecycle emails. It was cut from 942
lines to ~490: the sections explaining why the initiative exists, how to try the
arms, the data contract, the post-submit routing (no code change), the copy
cleanup (done), the already-correct-in-prod list, the audit and the candidates
all came out, along with every prototype file name and arm id. It is a list of
what production has to change, nothing else — the proto-side detail lives here in
CLAUDE.md instead. Two of the old numbers no longer have a section, so the
numbering shifted: old Change 4 (support FAQ) is now **3**, old Change 6
(transactional emails) is now **4**, and the SendGrid family was promoted from a
sub-heading to **5** so it appears in the change log as work with no owner.

**Live initiatives:**

| Initiative | Stage | Slug / param | Page default | Prod arm | Pages | Spec |
|---|---|---|---|---|---|---|
| Seller file upload | Live | `seller-file-upload` | `control` | `control` | `photos.html` | `design-specs/seller-file-upload.html` |
| Informed decision | **`v6` is the next step: a VWO A/B test, production vs. `v6`** (build brief and snippet `vwo/informed-decision-v6.js`, 2026-11-19): the PM's Nettiauto comparison content in page styling, for every seller who can still reject. Not started: the VWO campaign is a draft (checked 2026-12-11). **`v1`–`v5` left the prototype on 2026-12-11** (Jussi: only tested arms stay) and live on only in the spec's "Not part of the next step" band: `v5`, the `Tarjouskilpailun tulos` block alone, is **assumed, not verified**, to be the VWO test that ran from 5 to 24 November 2026 ("Educational graph replacement") and is paused; `v1`–`v4`, the earlier Nettiauto / triage / warm-up designs, were never tested. Restorable from the git tag `proto-bar-before-cleanup` | `informed-decision` | `control` | `control` | `decision.html` | `design-specs/informed-decision.html` |
| Huutokaupat routing | **Decided: `v6`** (2026-10-12), **running as a VWO A/B test** (checked 2026-12-11), ~99 % variant / 1 % control; control mirrors prod's 280 000 bug | `huutokaupat-routing` | `control` | `control` | `index.html` | `design-specs/huutokaupat-routing.html` |
| Similar cars | **Paused** (Timo, 2026-12-11): the production A/B test that ran from the 2026-12-09 build is stopped, no result read, no arm promoted. Why it stopped stays out of this repo (Jussi). With the test off, production shows no list, as `control` does. The test was server-side, 50/50 per seller, the group saved on the draft and carried to the account at verification: control vs `v5`, the table with highest offers (offers page 3 rows, decision page 3 → up to 20) and the submit loader's average; copy as approved. `v5` now transcribes production's build (2026-12-10). Earlier: built by the developers from the 2026-11-27 decision. The prototype has only those two arms; `v1`–`v4` and `v6` are earlier iterations on the spec, restorable from the git tag `similar-cars-arms` | `similar-cars` | `control` | `control` | `offers.html`, `decision.html`, `submit-loader.html` (block is `similar-cars.js`, host-agnostic) | `design-specs/similar-cars.html` |
| AutoVex exclusive | **Ready to build** (2026-12-07): `v2`, copy approved, no open questions — required yes/no on the contact step + thanks on the decision page's warm-up and hero; ships together with the buyer side (its own ticket; tag only while the auction runs, shared data contract on both specs, 2026-12-11); `v1`/`v3` concluded no-go and removed | `autovex-exclusive` | `control` | `control` | `contact.html`, `decision.html` | `design-specs/autovex-exclusive.html` |
| Informed ad creation | **Draft** (2026-10-15) — `v1` "what the ad needs" panel under the details step's subtitle, in prod's `ContextHelp` (the photo tips' component); copy is Claude's draft, Jussi iterates | `informed-ad-creation` | `control` | `control` | `details.html` | `design-specs/informed-ad-creation.html` |
| OP routing | **`v8` (2026-12-22) is the design to build, if a new test is built**: an "AutoVex-etu" coupon with the Pohjola Vakuutus logo and the 2027 offer visible without a click; not approved yet, copy is a draft. **`v6` (2026-12-18) is an earlier version**, replaced by `v8`: an "AutoVex-edut" perk that hides the offer behind "Näytä etu" and opens `v3`'s block with the 2027 offer in a modal; two goals (perk opened, OP clicked), so interest in AutoVex-edut and OP's own conversion (against openers) read apart; no A/B/C test (Timo, 2026-12-18); copy is a draft. `v3` is back as its reference, with the 2027 offer. **`v4` in a Wingify (VWO) A/B test against control** (Jussi, 2026-12-08). **`v5` (2026-12-08) is an update to that running test on 1.1.2027**: `v4`'s banner with OP's 2027 copy; owner for the switch not named, button link and parameters to confirm with OP. Earlier (2026-11-17): two designs, two placements, one VWO test across both pages. `v3` AutoVex's dashed coupon block (OP accepted the design) and `v4` OP's own banner "Muista vakuuttaa uusi autosi" built as HTML (which copy to use, OP's approval and the OP Chevin web-font licence are open). Both on the success page (verified, in review or published) and on the decision page after an offer is accepted or the offers rejected, linking OP's per-placement `cmpid` URLs. Emails removed: Marketing handles them. `v1`/`v2` retired 2026-11-12; **`v3` left the prototype on 2026-12-11**, since the test runs `v4` alone against control (its code and spec section stay as the record) | `op-routing` | `control` | `control` | `success.html`, `decision.html` | `design-specs/op-routing.html` |
| Price guess | **Ideation** (2026-10-20) — not meant for the funnel. `v1` adds a front-page section linking to `price-guess.html`, a slot-machine "hinta-arvaus" that lands on a deliberately cheap number, then "Haluatko tietää autosi oikean arvon?" into the funnel with the car already found. `v2` (2026-10-21) is the same design as **Arviokone**, an estimate machine, after the team found "guess" offered no value to someone looking for an estimate. `v3` (2026-10-21) is a Christmas campaign on its own page, **Kirje Joulupukille**: the wish is a letter, Santa replies with the estimate; copy is Claude's draft. `v4` (rebuilt 2026-10-23) replaces prod's `/hinta-arvio` on its own page, `hinta-arvio.html`: a **car value tracker** modelled on Motorway's, value + history after an email-link login, then an estimated auction result into the funnel; copy is Claude's draft. `v5` (2026-11-18) is the same page as an email sign-up, from Marketing's review of `v4`: no tracker, the estimate shown after the email step (marketing consent there) and in a mocked welcome email; copy is Claude's draft. `v6` (2026-11-19) is `v5` after Legal's ruling that marketing consent cannot be a condition of the service: the funnel's contact step (name, phone, email, terms, optional consent), a verification link, then the estimate on the logged-in pages' blue and as a transactional email; only consenters join Klaviyo; copy is Claude's draft, built on the free, authentic **AutoVex-arvio** | `price-guess` | `control` | `control` | `index.html`, `price-guess.html`, `santa.html`, `hinta-arvio.html` | `design-specs/price-guess.html` (v6; v1–v5 collapsed) |
| Hero theme | **Ideation** (2026-10-22) — seasonal decoration on the front page hero, all of it inside the hero section. `v1` **Syksy**: ruska leaves falling (birch, aspen, Norway maple), a birch on the left (from 992px) and a rowan branch with berries top right (from 1200px); narrower heroes get drooping birch twigs and a rowan sprig in the top corners instead. Fly agarics, chanterelles, lingonberries and fallen leaves in the bottom corners at every width. No copy | `hero-theme` | `control` | `control` | `index.html` (drawn by `hero-theme.js`) | none |
| Seller protection | **Running as a VWO A/B test** (checked 2026-12-11): it started as control + `v1` + `v3`; `v1` is now switched off, so control (50 %) runs against `v3` (50 %). VWO names them Variation 1 and 2; that they are `v1` and `v3` is an **assumption, not verified** (from the build brief's order). **`v2` left the prototype on 2026-12-11**, never tested (its code, spec section and live preview stay). `v3` is `v1` with Jussi's body copy naming what the help covers. `v1` a plain white "AutoVex-turva" card under the offer cards in two halves: a slate logo panel (shield + name + "Ilmaiseksi sinulle") left, the text right. `v2` an "AutoVex-turvattu" row (v1's shield) in each acceptable offer card that opens a modal: what the service is, five topics we help with, a link to the "Tarvitsetko apua?" banner, and "Ilmaiseksi sinulle" last. Copy is Claude's draft | `seller-protection` | `control` | `control` | `decision.html` (runs `vwo/seller-protection-v1.js` / `-v3.js`) | `design-specs/seller-protection.html` |
| Decision page survey | **Live in production** (2026-12-01): VWO campaign #124 inserts an empty `#c2b-decision-page-survey` above the FAQ while a consumer offer card shows an accept button and sends the Contentsquare event `c2b-decision-page-survey`; a Contentsquare **Inline** survey with one optional open question renders inside it. No app code. `v1` runs the live VWO code with a mock survey | `decision-page-survey` | `control` | `control` | `decision.html` (runs `vwo/c2b-decision-page-survey.js`, mock `decision-survey.js`) | `design-specs/decision-page-survey.html` |
| Dealer impressions | **Scope agreed with the team, A/B test pending** (2026-12-01): hypothesis that sellers who see how many dealers saw their car accept offers more often. Part 1 (everyone, stays, team decision): one figures-row component replacing the legacy rows on the offers page's live auction box and both decision pages (consumer, business). Part 2 (test variant, consumer sellers): third figure "Nähneet ostajat", real impressions (unique dealer users who saw the car card), prod's `eye` icon; business sellers never see it (their third cell is "Hintavaraus", `cash` icon). Whether the figure shows live on the offers page is open. Arms: `v2` = the test's control (aligned row, two figures), `v1` = its variant | `dealer-impressions` | `control` | `control` | `offers.html`, `decision.html` | `design-specs/dealer-impressions.html` |
| Mandatory service book photos | **Flow agreed with the PM (2026-12-11), copy is a draft**; scope decided 2026-12-09: an A/B test making service book photos required to publish. `v1` = change 1, the 5-photo minimum stated on the photos step and in "Ohita kuvien lisäys?", for every consumer seller before the test (its own ticket; the test's control). `v2` = the test variant: a seller whose service book is on paper, or both paper and digital, cannot publish without at least 1 photo in the Huoltokirja section; the refusal and its toast name what is missing. Rule in `photo-rules.js` | `mandatory-service-book-photos` | `control` | `control` | `photos.html`, `success.html` (rule also read by `contact.html`, `funnel-guard.js`, `submit-loader.html`) | `design-specs/mandatory-service-book-photos.html` |
| Decision onboarding | **Running as a VWO (Wingify) A/B test since 2026-12-22, `v5` against the warm-up card, 50/50** (campaign #129, started by Timo; snippet `vwo/decision-onboarding-v5.js`, the same code as in Wingify). Awaiting results; design and copy accepted by the stakeholders, no open questions (Jussi, 2026-12-22). `v4` was the brief for half a day and must not be built. Started 2026-12-11 from Timo's Slack thread: an onboarding in place of the decision page's warm-up card, explaining the offers, what happens after accepting (handover, a remaining loan) and how negotiating works. `v1` is Timo's sketch as-is (three steps, "Ohita"); `v3` (2026-12-15) is three full-screen slides from Jussi's brief, one topic each, a grey × to skip. **`v4`** (2026-12-16) is `v3`'s design with Timo's content, after his feedback on `v3`: the results, counter offers, accepting last. **`v5`** (2026-12-16) is `v4` with its texts as bullet points, after Timo's next feedback. The earlier `v2` and `v4` left the prototype on 2026-12-15 (tag `decision-onboarding-v2-v4`). Jussi's direction: ship starter content that applies to everyone, then A/B test content | `decision-onboarding` | `control` | `control` | `decision.html` (runs `vwo/decision-onboarding-v5.js`) | `design-specs/decision-onboarding.html` |
| Decision rejection survey | **Design done** (2026-12-21): `v1` replaces today's C2B survey for every consumer seller once it is built and has passed Design QA (not an A/B test); small copy changes may follow. Consumer side only: any dealer-side change is Business Squad's, with its own design ticket. Started 2026-12-15 from Timo's artifact "Offer rejection survey": `v1` replaces the reject flow's survey step with Timo's two-step model (main reason, then one follow-up; "other" opens a text field), in prod components, no face rating. The last pick enables prod's red "Hylkää tarjous" rather than submitting (Jussi). Re-picking the selected answer moves on (Jussi's fix to the artifact). Dealership side unchanged: it reads one stored reason code, and the final offer depends on it | `decision-rejection-survey` | `control` | `control` | `decision.html` | `design-specs/decision-rejection-survey.html` |

**Completed initiatives:**

| Initiative | Outcome | Spec |
|---|---|---|
| Delivery distance A/B test | **Variant 1 promoted, October 2026** (VWO `105_combi`): +9 % relative (not percentage points) average offer acceptance rate on the decision page, breakdown not analysed yet. `details.html` renders what ships (Jussi, 2026-10-19, initiative closed): V1's plain km field (no default, `50–500` placeholder) with the label **"Kuinka kauas voit tarvittaessa toimittaa auton?"** and V2's info line (`deliveryImpactNote`, black like prod's inherited text). `deliveryRangeNoteCurrent` is gone from `translations.js`; the spec's tested-arm demos inline their old copy. Registry entry and `?delivery=` are gone. **V2 was recorded as the winner on 2026-10-12 by mistake and corrected 2026-10-16**; the −/+ stepper survives only on the spec's retired V2 demo. **Rollout confirmed in the 2026-10-23 dump**: label and info line match prod's `maximum_distance` / `maximum_distance_tip` word for word. The same pass aligned the field to prod's `EquipmentInfo.vue`: a 64px input (`h-16 py-4`), the field 16px under the question and the info line 8px under it, the "Arvo korjattiin välille 50–500 km." notice in slate-500 and only when a value is pulled into range (snapping to 10 km stays silent), and an empty field at Jatka marked on the input itself (red border, `bg-red-500/10`) with prod's "Pakollinen tieto" (`err.mandatoryInformation`). Prod also validates 50–500 server-side now; since the 2026-11-20 snapshot the server also accepts 0 km for pickup-only ads, which the seller's field never offers. All three arms are restorable from the git tag `delivery-distance-arms` | `design-specs/delivery-distance.html` |
| Enhanced negotiations | **All 18 changes shipped, October 2026** (1–8 and 17 by the 2026-10-07 dump, 9–16 and 18 in the 2026-10-15 dump, from PRs 2526 and 2543). No arms remain — `decision.html` and the email tool render the shipped design unasked, and the registry entry is gone. The `v1`-only message placeholder was dropped, not shipped | `design-specs/enhanced-negotiations.html` |
| Review/No review | **Changes 1–3 shipped, September 2026**; change 4 closed as no change; change 5 still with the PM, Marketing-owned. No arms remain — `price.html` and `contact.html` render the shipped design unasked, and the registry entry is gone. Its price step is "Lisätiedot" since 2026-12-17 | `design-specs/review-no-review.html` |
| Seller intent | **`v6` shipped to every seller, 2026-12-07** (live branch deploy, snapshot `autovex-2026-12-07-3907e63abf37`); VWO `104_combi` removed. Production's copy differs from the `v6` brief: the question keeps the old test's word order ("Mikä kuvaa tilannettasi parhaiten?"), the two purchase answers say "hankkinut" (Eemeli's wording), the fourth reads "Olen myymässä autoni hankkimatta toista tilalle", the last "Jokin muu", and it shows to every seller, not only in the review segment. **Since the 2026-12-17 build it is the only question on its step**, which is called "Lisätiedot" (see **Additional info step** below). Stored as `user_intent: { variant: 'selling_situation', value }`, value null for a skip. `price.html` renders it unasked with prod's keys (`intent.options.*`); arms, registry entry and the `v1`–`v6` copy are gone, restorable from the git tag `seller-intent-arms`; the spec inlines the retired copy | `design-specs/seller-intent.html` |
| Seller edits before review | **Shipped, 2026-12-07** (live branch deploy, same snapshot): both changes as designed, the toasts word for word. Production settled the open question by locking the contact step during an edit (name, phone, email shown disabled, terms hidden, marketing disabled; the completion ignores them) and added: a third toast "Muokkaus ei ole enää mahdollista." when the ad left the edit window, a "changes not saved" error toast, a hard photo minimum during an edit (no "Lisään kuvat myöhemmin", no skip in "Kuvia puuttuu"), no QR box while editing, and no `TenderRequestDraftUpdated` Klaviyo event for an edit's saves. The proto renders it unasked (offers, success, funnel); registry entry gone, restorable from the git tag `seller-edits-before-review-arms` | `design-specs/seller-edits-before-review.html` |
| Klaviyo consent | **All three changes shipped, December 2026**: the email change (2 and 3) in the 2026-12-03 build, the marketing emails setting (1) in the 2026-12-09 build, copy word for word. Production built the setting with its own switch atom (`ASwitch`, 36 × 20, blue on, slate-500 off, slate-300 while saving), not the dealers' car-pickup switch the design drew; the complete-profile page keeps its checkbox and saves it to Klaviyo with its own save. `profile.html` renders it unasked; arm and registry entry gone. Still open: Klaviyo is not told about an email change | `design-specs/klaviyo-consent.html` |
| Refused link page | **Shipped in the 2026-11-24 snapshot**, with the change that ties email links to the address they were sent to. Same three versions as the design (log in, new confirmation email, new ad), picked by the ad, with the page's copy word for word. What production decided where the design left it open: the send button stays, plate and mileage show wherever the server still has the ad, and the limit is three emails per ad and address in ten minutes. `refused-link.html` now transcribes prod; the registry entry and the bar's two "Jaakko's call" toggles are gone, restorable from the git tag `refused-link-draft`. The profile email-change version stays, marked design only: the email change shipped in the 2026-12-03 snapshot without it, and its refused link opens the generic 403 error page | `design-specs/refused-link.html` |
| Asking price removal | **Shipped in two parts: the decision page, September 2026, and the ad creation funnel, 17 December 2026** (Timo's announcement the same day). Decision page (`103_combi`'s insights arm): the consumer page shows two figures and no dashed asking-price line, which `control` already rendered. Funnel: no consumer seller is asked for a price; the required asking price and the optional estimate are both gone, the ad's price is filled from AutoVex's estimate at publish, and the step is "Lisätiedot" (see **Additional info step** below; the spec's change 3). Its remaining ask, one shared figures row on both pages, became **Dealer impressions part 1**. Left the prototype on 2026-12-11 (Jussi); restorable from the git tag `proto-bar-before-cleanup`. The three auction-ended emails no longer link it; their asking-price rule stays findings EML-06. Still open around it: the auction-ended emails' rule (EML-06), the Klaviyo flag on draft events (EML-10), the funnel entry page's copy (FUN-29) | `design-specs/asking-price-removal.html` |
| DAC7 login | **Not pursued: production chose an empty form instead** (prod snapshot 2026-12-18). The arm modelled a login in front of the DAC7 page (decided with the PM on 2026-12-10, reopened the next day). Production keeps the emailed signed link working without a login and shows none of the seller's earlier details: every field starts empty, the henkilötunnus included, so `dac7.html` lost its returning-seller prefill and masked henkilötunnus. Arm and registry entry gone; restorable from the git tag `dac7-login-arm` | none |
| Enhanced success page | **Not pursued.** Its `v1` (a receipt, then what is missing, in place of the publish step's refusal) was never taken forward, and nothing builds on it: Mandatory service book photos changes production's refusal screen, not this arm. Left the prototype on 2026-12-11 with its four draft strings; restorable from the git tag `proto-bar-before-cleanup` | `design-specs/enhanced-success-page.html` |

**Running in production, read from Wingify on 2026-12-11** (read only; no
result figures here; Decision onboarding `v5` joined on 2026-12-22 as #129,
beside Seller protection on the same page, with Informed decision `v6` still a
draft): Seller protection (control against one variation, the
other switched off; assumed `v3` and `v1`), OP routing (`v4` against control), Huutokaupat routing (`v6`), the decision
page survey (campaign #124, a placement, not a test) and production's own
Delivery vs Pickup test (`120_combi`, no proto arm). Drafts, not started:
Informed decision `v6`, Informed ad creation and Dealer impressions. Paused:
a decision-page test from 5–24 November 2026, assumed (not verified) to be
Informed decision `v5`. The Seller protection mapping is assumed the same way. Similar cars was a server-side
test from the 2026-12-09 build until Timo stopped it on 2026-12-11 (see
**Similar cars** below), and the first not run through VWO: a server-side flag
(`SimilarCarsAnchor`) split sellers 50/50, saved the group on the draft (or the
account) and carried it to the account when the email was verified. Seller
intent (VWO `104_combi`) was the one before: its test was removed and `v6` shipped to every seller in the
2026-12-07 build. (Delivery distance, VWO `105_combi`, was decided in October
2026.) While an initiative is in a production test its `prodArm` and page
default stay `control`: that is what the proto renders unasked, which is what a
user-test participant must land in, and it is the arm the result gets read
against. Nothing gets deleted until one is promoted.

**The rest of prod's experiment list, as of the 2026-09-07 dump.** Worth keeping
straight, because two of them have decided initiative scope and a stale reference
to a discarded one dates a comment badly:

| Test | State | Bearing on the proto |
|---|---|---|
| `105_combi` delivery distance | **concluded, Variant 1 won** (October 2026); rollout in the 2026-10-23 dump | Promoted in the proto; see Delivery distance under Completed initiatives |
| `106_combi` counter-offer ceiling | **concluded, promoted** (2026-10-23 dump) | The proto renders it with a stand-in ceiling; see the `106_combi` note under Enhanced negotiations |
| `103_combi` hide expected price | **concluded, split** | Promoted for the insights block, discarded for the negotiation modal — see Asking price removal below |
| `100_combi` verified service history | **discarded** | Constant and component both deleted. Was paused by a hotfix in the 08-31 dump; that is resolved, no owner needed |
| `93_combi` remove service book upload | **status unclear** — recorded as not progressing (team's call, 2026-09-07), but Jussi did not know its status on 2026-12-08 | Registered 2026-05-08 (Justin) as a flag only; no screen ever read it, so it writes assignments for nobody. Its description says "from the decision page", probably meaning the photos step. Ask the developers whether a VWO campaign ever ran and whether to delete it. Opposite of the mandatory service book photos test, so it should go before that one starts |
| `92_combi` label-less estimate field | **discarded** | Gone from the enum. The field itself left the funnel in the 2026-12-17 build |
| `89_combi` delayed negotiation CTA | live, **to be revisited later** | Sends a nudge email to a seller with offers and no negotiation. Overlaps Enhanced negotiations; deliberately not reconciled yet |
| `73_combi`, `91_combi` | registered, no consumer | Cleanup only |
| Offer expiry reminder SMS (`OfferExpiryReminderSms`, 2026-11-24 snapshot) | internal A/B test, **not VWO**: half the C2B requests get an SMS three hours before their offers expire, half are the control. Off until the Filament SMS setting turns it on | None in the proto's pages; the email tool lists the two texts under Text messages |
| `120_combi` Delivery vs Pickup (2026-12-03 snapshot) | registered for Filament's experiment indicator only (`config/vwo.php`): half the sellers see a Delivery/Pickup selector in the funnel, and a pickup-only ad is stored as delivery distance 0 (accepted server-side since the 2026-11-20 snapshot). No app code draws the selector, so the variant lives in VWO | None: the proto's details step renders control, and the variant's design is not in the code |

**Seller arms reach the dealer side since the 2026-11-20 snapshot.** The dealer's
request page publishes the seller's stored VWO arms (`*_combi`, the draft's first,
then the user's) as `window.autovexSellerVwoExperiments` and the
`autovex:seller-vwo-experiments` event, so a dealer-side VWO test can follow the
seller's arm. Relevant to AutoVex exclusive's buyer-side visibility. No new
experiment was registered in that snapshot.

**Never cite a VWO number in a proto comment to explain prod behaviour that is
now unconditional.** A discarded test's number makes a true statement read as
provisional, and the next person greps for a flag that no longer exists. Describe
what prod does; mention the test only where an arm is still live.

**ENHANCED NEGOTIATIONS IS COMPLETED (2026-10-16).** Everything below is the
record; the proto has no `v1` arm any more. The 2026-10-15 dump carries the rest
of the spec (changes 9–16 and 18, PRs 2526 and 2543), and `decision.html`'s
default view was matched to it:

| Part | Shipped, and now the proto's default |
|---|---|
| Waiting modal, round 1 | one paragraph, the hero's sentence: "Liikkeet vastaavat arkisin klo 10–16 (viim. 24 h kuluessa). Voit hyväksyä nykyisen tarjouksen myös neuvottelun aikana." (`negotiation_round_one.text`) |
| Reject-banner form's waiting branch (unreachable) | prod kept the old "Useimmiten saat vastauksen saman päivän aikana (arkisin kello 10–16 välillä)." alone, support email gone |
| Reject confirmation, no negotiation | support sentence deleted; footer row `sm:gap-2` (was `sm:gap-0`) |
| Hero | two new post-auction statuses, `negotiation_counter_offer_sent` and `negotiation_dealer_replied`, after `negotiation_stopped` in prod's precedence; both reuse the price tiers' warm-up and banner. `postAuctionStatus` carries them, `heroCopy` picks the replied body by the seller's rounds used. Informed decision's `DECISION_OPEN` lists both so its blocks still render during a live negotiation |
| Closed hero | "…voimassa olevan tarjouksen." (change 18) |
| Card | accept `AButton` primary success, negotiate `AButton` secondary, both with no font weight (400); red status line and count; no info icons; status order is prod's `getOfferStatus` (expiry before final/negotiation unless a counter offer is pending) |
| Success colour | `ABTN_SUCCESS` is green-400 + black everywhere (card, in-thread, confirmation) |
| Auto-close | `auto_close_negotiation_reply` |
| Emails | the two dealer-replied emails, negotiation-closed AND the delayed-negotiation email (`89_combi` treatment only) link to the decision page; final-offer keeps the list |
| Dropped | the message placeholder "Jos haluat, perustele tässä vastatarjouksesi." (never specced, prod has none) |

`AButton` sets no font weight, so every proto surface transcribing it is 400:
the card's two buttons, the modal footers, the in-thread accept, the front
page's two turquoise CTAs (`LandingPageForm`) and the nav CTA (`MMenuCTA`).

**Enhanced negotiations** made the negotiation's own mechanics legible in the
modal, where today none of them are. Almost half of all offers reach a
negotiation and the usual reason one fails is the seller asking too much — and
every fact that would tell them what is reasonable exists but is off-screen when
they type. **Built in batches**, one arm (`v1`) carrying all of them:

| Batch | Changes | State |
|---|---|---|
| 1 | standing offer by the field · offer can only rise · counter offer is binding · 24 business hours + auto-close | in the proto |
| 2 | the dealership's thread component · in-bubble accept · rounds on the send button | **thread + in-bubble accept shipped** (2026-09-24 dump); rounds on the send button still `v1` only |
| 3 | findability — email link target and the open-thread affordance · the auto-close's own voice | in the proto |
| 4 | the modal's own presentation — header, contained guidance, hint badge, card affordance, required-error copy | auction-result bubble **shipped** (2026-09-24 dump); the rest `v1` only |

Three findings from prod hold the design up, all verified against the 2026-08-31
dump. **A counter offer is binding**: `DealerAcceptCounterOfferApiController`
runs the same `AcceptOffer` the seller's own accept does, so the sale closes at
the counter price with no further step — the hesitancy sellers report is correct,
and the copy says so rather than soothing it. **A dealer's offer can only rise**:
`DealerNegotiationMessageAmount` rejects any reply below the standing amount and
`CloseNegotiation` preserves it, so "up or unchanged" is a mechanic, not
reassurance. And **the two sides ran different thread components** — the seller
was on the legacy `partials/Negotiation.vue` while the dealership had
`partials/negotiations/NegotiationMessage.vue`, with in-bubble accept,
`Avaa neuvotteluhistoria` on a closed negotiation, and a height-capped thread.
Batch 2 was that swap, which is why it was reuse rather than design — and it is
the part that shipped first (below).

**SHIPPED IN THE 2026-09-24 DUMP: changes 4 and 5 of the spec** (batch 2's
thread swap and in-bubble accept, batch 4's auction-result bubble). What prod
now does, and therefore what `control` renders:

| Part | Prod, 2026-09-24 |
|---|---|
| component | `partials/Negotiation.vue` is **deleted**. `Negotiate.vue` and `QuickNegotiate.vue` render `NegotiationMessage` with `point-of-view="seller"` and `:collapse-when-stopped="false"` |
| bubbles | a new molecule, **`MNegotiationBubble`** (`app/components/molecules`), carrying the classes that used to be inline in `NegotiationMessage` — own `border-blue-300 bg-blue-50`, other `border-gray-200 bg-white` |
| first bubble | `auctionResult`: `offer.auction_amount ?? offer.amount`, labelled `offer_card.first_place` ("Korkein tarjous"), timestamped `auction_ends_at`. **It renders with no negotiation too** — `Negotiate.vue` dropped its `v-if="negotiation"`. `auction_amount` is the offer's last auction revision, a subquery in `TenderOfferApiController`, not a column — `bid`/`auto_bid` until the 10-05 dump added `step_up` (`TenderOfferRevision::AUCTION_BID_TYPES`) and an `id` tie-break |
| accept | inside the **last** message when it is the dealership's, `AButton variant="primary" intent="success" size="md"`, label `accept_highest` ("Hyväksy korkein tarjous"), `:disabled` = `loading \|\| buttonDisabled`. Shown on a stopped negotiation too |
| footer | `OfferActions.showAccept` is now `action === 'Accept'` alone, so **the negotiation modal has no footer accept at all** |
| unchanged | header, tips, the blue last-round block, `Lähetä`, the contact-info paragraph, the support lines, error copy — everything else on the spec |

**So the in-thread accept is LIME in prod today** — it is the first seller-side
consumer of `AButton`'s `success`, which has not had its green change yet.
Control reproduces that; `v1` keeps `acceptCls()`, which is what that button
becomes once the token change lands. The spec marks 4 and 5 **Shipped** and
leaves change 15 (the green) open.

**Change 17 is the reject entry reading as a choice** (2026-09-02, from the
team walkthrough). Two halves of one problem. The title gains a **question
mark** — "Tee vielä vastatarjous autoliikkeelle?" — because a seller who pressed
"Hylkää tarjouskilpailu" and got a counter-offer form reads the statement as
though rejecting is no longer available; the reviewer's instinct and the user's
own first reaction agreed on that. And the footer **stacks below prod's `sm`
(620px)**: change 6 put the rounds left on the send button, and
"Lähetä vastatarjous (2 jäljellä)" collides with "Hylkää tarjous" beside it on a
phone, which squeezes the seller's own choice. `flex-col-reverse` keeps prod's
DOM order while rendering the primary action on top, both buttons `w-full
sm:w-auto`; the row returns at 620px. v1 only.

**It covers TWO footers, and only two.** A sweep of every state found one other
pair: the reject confirmation's `Tee vastatarjous` + `Hylkää tarjous`. It was
first measured as 296px in a 296px row at 360px, but that used the proto's old
40px buttons; with prod's legacy buttons (2026-10-06) both labels wrap onto two
lines at 375px and both buttons grow to 64px, so prod's row is already broken.
It stacks the same way. There the DOM already leads with the primary button,
so plain `flex-col` is enough, and it applies only when both buttons are present
(`showNeg`). Every other state ends with a single button: prod's negotiation
modal has no footer accept at all since the 2026-09-24 dump, so accept + send
never share a row.

**`stackCls` has to be declared before the buttons are assembled.** It was
written next to the footer markup at first, which is BELOW the button strings —
`var` hoisted it as undefined and "undefined" landed in the class attribute. The
footer's variables are built in order: `disabledCls`, then the buttons, then the
wrappers.

**The negotiation modal has TWO entry points, and the spec now says so.** The
reject banner's "Hylkää tarjouskilpailu" does not go to the reject survey while
the highest offer is still negotiable and not final — prod's
`handleRejectAllOffers` routes to **QuickNegotiate**, the same modal, asking for
a counter offer with "Hylkää tarjous" still beside it. So most of this
initiative's presentation changes land on the reject flow too, whether or not
that was the intent: 1, 3, 4, 5, 6 and 7 in full; 8 only for the deadline (this
entry point has **no message field** — prod pre-fills the message — so there was
never a contact-info paragraph to move); 14/15/17 only on the send button, since
QuickNegotiate never shows Accept; and 2 deliberately NOT, because the seller
here is being asked to reconsider rather than briefed on how a negotiation
works. The routing and every string in it are prod's, verbatim — the titles, the
two messages chosen by offer count, and the pre-filled message to the
dealership. Documented as its own section on the spec page rather than a
seventeenth change, since it is coverage rather than new work.

**QUICKNEGOTIATE'S TWO BODY COPIES ARE CHOSEN BY THE BIDDER COUNT, AND THE
PROTO HAD THAT WRONG SINCE THE INITIAL COMMIT** (found by Jussi 2026-09-24,
fixed the same day). `QuickNegotiate.vue` picks between
`negotiation.quick_negotiation.one_offer_message`
("Autostasi ei valitettavasti syntynyt tarjouskilpailua…") and
`more_than_one_offer_message` on `offersLength === 1`. Both strings are
production's and **neither has changed in any dump back to 2026-08-14**, so
this was never a copy regression — only a gate the proto could not reproduce.

**In production the gate cannot lie, because both numbers come from one
collection.** `AuctionResultController` returns
`'buyers' => $tenderOffers->count()` beside
`'offers' => SellerTenderOfferResource::collection($tenderOffers)`, unlimited
and unfiltered — one `tender_offers` row per bidding dealership. So
`offersLength === buyers`, and "no auction happened" can only appear when one
dealership bid.

**The proto's `data.offers` is a SAMPLE of that collection, and that is the
whole bug.** It seeds two rows against `buyers: 25`, and it is trimmed to one
in two unrelated situations — the highest offer carrying `car_pickup`
(`selectOffers`, prod's own rule) and the bar's single-offer setting. Keying
the modal on its length produced
*"Autostasi ei valitettavasti syntynyt tarjouskilpailua"* on a page whose
result block said **25 autoliikettä / 138 tarjousta**, two screens apart.

**The rule this establishes, and it is general:** in this prototype **the
length of `data.offers` answers "how many cards" and never "how many
dealerships bid"**. Anything transcribed from prod that reads `offers.length`
has to be re-pointed at `auctionCounts(req).bidders` here, because the two are
the same number in prod and deliberately are not here. The variable is now
named `bidderCount` at both call sites — the modal body and the pre-filled
seller message — so re-introducing it means writing the wrong word.

**A `Dealerships` field joined the bar's Auction settings with the fix**, and
it had to: no scenario seeds fewer than three bidders, so after re-pointing the
gate the one-bidder copy — a real production state — would have become
unreachable. `?buyers=` is world state, which is why it sits beside the prices
rather than becoming a scenario, and **it beats the offers-page pin** inside
`auctionCounts`: the pin keeps two pages telling one story, but a tester naming
the count is saying what the world is. Setting it to 1 also trims the offer
array to one row, which is the one case where the proto's sample and prod's
full collection agree.

Verified after the fix: one card with 25 bidders (`?second=`) now renders the
more-than-one copy; `?buyers=1` renders the one-offer copy, drops the verdict
block through `VERDICT_MIN_BIDDERS` and falls back to prod's own stats labels.

**One thing the fix exposes and does NOT solve:** `idShow` gates the Informed
decision sections on `fair_offer` alone, so at `?buyers=1` the triage still
renders and its `low` branch still says
`Autoliikkeet perehtyivät autoosi ja korottivat tarjouksiaan` — false in a
one-bidder auction. That is the already-recorded "thin-auction version of this
block is not designed" gap, now reachable in one click rather than in theory.

**Change 9 now means EVERY state, and change 3 reaches the reject
confirmation.** Both were widened after the reject flow was written up
(2026-09-02). The modal routes the seller to customer support in three places
and none of them survive: the waiting state's support-email bullet and
QuickNegotiate's own (both **replaced** by `acceptAnyTime` — the standing offer
is still theirs while they wait), and the reject confirmation's closing
"Asiakaspalvelumme auttaa myös mielellään tarvittaessa", which is **deleted**
rather than replaced because the sentence before it already says what to do
instead. The `Reject` step also had no header at all — prod's whole
confirmation is one `text-sm` paragraph with the question and the advice run
together — so v1 promotes prod's own question to the title row and puts the
advice in the help block. `hasNeg` keeps prod's shorter variant a bare title
with nothing under it. No new copy: one sentence split, one deleted.

**The spec page names the two entry points and nothing more.** The reject-flow
section is a short reminder — one sentence plus a card each for "Tee
vastatarjous" on the card and "Hylkää tarjouskilpailu" in the banner — and it
says every change applies to both unless its own section says otherwise. The
routing conditions, the per-change coverage table and the dead-state note were
all removed (2026-09-02): a dev reading a spec should see what has to change,
not reason about which branch fires when, and legacy they can find for
themselves. **The rule for these pages: no dead prod copy, no routing
derivations.** The two decisions that lived only in that table moved into the
changes they belong to — change 2 does not apply to the reject entry (that
seller is being asked to reconsider, not briefed on negotiation mechanics), and
change 8's label-row move has nothing to move there because prod pre-fills the
message. Everything else below stays here rather than on the page.

**"Eikö autoliike ole ollut yhteydessä?" is DEAD in prod — not a proto gap.**
Worth knowing before anyone tries to reproduce it. `QuickNegotiate.vue`'s
`!sellerCanSendMessage && negotiationRounds == 1` branch needs the reject banner
and a negotiation awaiting the dealership's reply at the same time — but
`C2BDecision.vue` hides that banner while `negotiation && waitingForDealer`,
which is exactly that state, and once the reply lands `dealerCanSendMessage` is
false so `handleRejectAllOffers` routes to `Reject` instead. The two conditions
cannot both hold, and `offerAction = 'QuickNegotiate'` has exactly one caller.
It is styled and specified with the rest so nothing is left behind if that
banner rule changes, and recorded on the spec page as needing no test.

**One reject-all routing divergence left alone, and the team has confirmed it
stays** (2026-09-02) — simplicity beats fidelity here. Prod skips the
`amount > asking_price * 0.75` threshold when there is exactly ONE offer
(`hasSingleOffer && dealerCanSendMessage`); the proto applies the threshold in
both cases. So a lone low offer routes to `Reject` here where prod would offer
QuickNegotiate — reachable with `?second=` empty plus a low `?highest=`. Every
other state agrees, because the proto's `!hasNeg` gate and prod's
`dealerCanSendMessage` differ only in states the hidden banner makes
unreachable.

**Batch 2 is four prod patterns, no new component.** `NegotiationMessage.vue`
declared `pointOfView` with `'seller'` already an accepted value, so the swap was
a prop flip — **now made in prod, see SHIPPED above**: bubbles go from the legacy solid-blue fill plus a
rotated CSS tail to bordered cards — own `border-blue-300 bg-blue-50
rounded-tr-none ml-auto`, other `border-gray-200 bg-white rounded-tl-none
mr-auto` — in a `max-h-[325px] overflow-y-auto` list. From the same stack:
`NegotiationForm.vue`'s `label – <b>amount</b>` shape for change 1's standing
offer, `tender.button.deal.reply_to_negotiation`
("Lähetä vastatarjous (:roundsLeft jäljellä)") which puts the rounds on the
action and **replaces change 6's own string entirely** — the blue
"Vastatarjouksia ei tämän jälkeen tehdä enempää" block goes with it — and
`app.negotiations.counter_offer_message` as the textarea placeholder.

**The accept button moved into the dealership's last message**, per the same
component, so it sits where that amount was offered instead of restating it in
the footer. Both arms now, since prod shipped it; the footer accept and its
`acceptIsInThread` fallback are gone. It is keyed on the thread's last message
being a **dealer** one, which is what caught a seeding bug: the proto's
`negotiation-stopped` thread ended with a seller message, which prod cannot
produce, because `CloseNegotiation` always appends a dealer message
(`close_negotiation.message_pre_filled` when the dealer sends none). Fixed in the
seed.

**Batch 3 is a link target.** Every FI seller email in the dump points at
`route('user.offers')` — the LIST — including both dealer-replied emails and the
negotiation-closed one, so the seller lands on the offers page and has to find the
car and then work out that the reply is behind a secondary button.
`route('user.offers.decision', $tenderRequest)` already exists and takes the
request, so `v1` lands there — and **stops there**, with **no copy change in any
of the three emails**. An auto-open (`?negotiation=open`, read at boot) was built
and removed: the seller should see the page they arrived at and choose what to
open. `final-offer-sent` keeps the list target deliberately — a final offer is
`FinalOffer` raising `tender_offers.amount`, not a negotiation message, so there
is no thread to open.

The proto's email tool was **pointing three of those at `decision.html` already**,
which read as prod behaviour and would have made change 7 look like a no-op.
Control now transcribes prod, and `btn()` carries the prod route beside the proto
target so the meta panel states which one it is. `emails.html`'s arm handling was
keyed to the single slug `review-no-review`; it now reads **the arm of whichever
initiative the open email declares**, and an override may carry `cta` alone
(`armCta`) rather than subject/body — change 7 changes no copy.

**Change 9 came out of reading the auto-close.** `negotiations:auto-close` runs
`->at('12:00')->weekdays()` and closes anything past `auto_close.at` — the SLA in
`addOpenHours(..., HOLIDAYS_ARE_CLOSED)`, then `+1 day` at 12:00, skipped forward
off non-business days, which is where change 5's "24 tuntia arkiaikaa" comes
from. But the command passes **`buyer_close_negotiation_reply`** — the
DEALERSHIP's pre-filled message — so a negotiation nobody answered ends with
"Hei ja kiitos viestistäsi…", written as though they had replied. The honest
string `auto_close_negotiation_reply` ("Neuvottelu on nyt päättynyt. Viimeisin
tarjous odottaa päätöstäsi.") exists and is what the sibling `AutoCompleteRequirements`
sends — and that command is **scheduled nowhere in the dump**. So the swap is one
line at the scheduled call site with no new copy. The bar's **Auction settings**
gained an `Auto-close (deadline passed)` action to demonstrate it; it goes through
`dealerCanReply` like the others, which is right — auto-close only fires while the
dealership owes a reply.

**Batch 4 is presentation, and one wrong error string.** All of it is prod
patterns applied to a modal that had none of them:

| Change | What | Source |
|---|---|---|
| 10 | `Kenttä Pyyntihinta vaaditaan.` → `Pakollinen tieto` | `tenderform.*.mandatory_information` |
| 11 | the tips move into a contained help block at `text-sm` | `DeliveryDateModal.vue` |
| 12 | title row at `text-xl font-bold text-slate-900` | same modal |
| 13 | standing offer becomes the thread's first bubble | the thread itself |
| 14 | chats icon in the reply button; the pulsing "1" stays | the card's own status line |

**These are the BATCH numbers, not the spec's.** The spec was renumbered 1–16 in
build order for ticket-writing (see below); this section keeps the build history
in the order it happened. Map by name, not by number.

Change 10 is a real prod defect, not a preference: the message is Laravel's
`required` rendered against the attribute name **Pyyntihinta** — the asking price
— on a field labelled **Vastatarjous**, so it names a field that is not on the
screen. Spec'd as its own change so it is not read as styling.

**THE MODAL SHELL ITSELF WAS NARROWER THAN PROD, AND A DEV SPOTTED IT**
(2026-09-16). Prod's `Reveal.vue` sizes its container `max-w-4xl` — 56rem,
**896px** — because `wideContainer` defaults false and `OfferActions` passes no
`containerClass`. Prod's `maxWidth` override is under `extend`, so `4xl` keeps
Tailwind's own value. The proto had `max-w-2xl`, **672px**: 224px narrow at
every width above 704px.

Three more shell divergences came out of the same comparison, all now matching
prod's `Reveal`:

| Part | Prod | Proto was |
|---|---|---|
| container | `max-w-4xl` (896) | `max-w-2xl` (672) |
| body padding | `p-4 lg:p-6 lg:pt-12` | `p-4 lg:p-6 pt-12` |
| close button | `-top-0.5 -right-0.5`, `h-12 w-12 sm:h-16 sm:w-16`, `text-2xl sm:text-4xl` | `top-0 right-0`, `h-12 w-12`, `text-2xl` |
| overlay | `overflow-y-auto overflow-x-hidden` | `overflow-y-auto` |

**The padding one was INVERTED, and it cost height on the surface change 18
fought over.** Unprefixed `pt-12` beat `p-4`'s top below `lg` and then LOST to
`lg:p-6` above it, so the proto rendered 48px of top padding on a phone and
24px on a desktop — exactly the opposite of prod's 16 / 48. Measured after the
fix: 16px top at 375px, 48px at 1024px, panel 896px at 1024 and 343px at 375,
close button 48px/24px text on a phone and 64px/32px from `sm`. `text-4xl` is
**32px** here, not the CDN's 36 — `tw-tokens.js` ports prod's `fontSize` from
`3xl` up.

**Change 8's measured figures on the spec page predate this** (`763px → 665px`
for the modal body at 375px) and did not reproduce in a spot check of the
before-sending state, which now reads 408 control / 410 v1. The shell fix takes
a flat 32px off every state below `lg`, but the base pair is older than several
copy passes. **Re-measure in a named state before quoting those numbers again**
— they were left untouched rather than silently adjusted.

**A measuring trap worth knowing: arms are sticky, and Informed decision forces
`EN_V1` on.** Loading `?enhanced-negotiations=control` while `informed-decision=v1`
is still remembered renders the v1 modal and reports the arm as `control`, so
control and v1 measure identically. Clear it — `&informed-decision=control` —
before measuring anything in this modal.

**`DeliveryDateModal.vue` is the find worth remembering.** It is the only
consumer modal that builds a real header inside the same `Reveal` shell the
negotiate modal uses: a title row (`flex items-center gap-3`, title
`flex-1 text-xl font-bold font-body text-slate-900`) and then its guidance in a
peach block (`text-sm text-slate-600 bg-[#FAEADA] border border-[#FAEADA] p-4
rounded-md`). `Reveal` itself renders no header at all — every consumer of it
supplies its own, and the negotiate modal's is an `h2 text-lg leading-4` running
straight into a bulleted list. The proto keeps the Reveal's own × rather than the
header icon that modal draws for itself (it passes `:show-close-button="false"`).

**SHIPPED IN THE 2026-10-07 DUMP: changes 1, 2, 3, 6, 7, 8 and 17** (PR 2493,
Design QA in its preview on 2026-10-06). The proto's `control` now renders all of
them, so they look the same in both arms. What prod does:

| Part | Prod, 2026-10-07 |
|---|---|
| component | new `NegotiationGuidance.vue` (`pages/offers/components`): title + guidance, used by `Negotiate`, `QuickNegotiate` and `Reject` |
| title | `h2 text-xl leading-4 font-bold text-slate-900 pb-2 pr-12 sm:pr-16`, so Barlow (the h2 element rule) at **27px** (prod's `leading-4`). The PR preview had dropped `leading-4` and showed 46px; that was fixed before merge |
| wrapper | `mb-4 lg:-mt-6`, deliberate: its own comment says it offsets Reveal's `lg:pt-12` so the title lines up with the close button |
| guidance | one string = `p text-sm text-slate-600`, several = `ul list-disc pl-4 space-y-1` |
| titles | before sending `Tee vastatarjous` / `Tee uusi vastatarjous`; waiting `Hyvä! Nyt odotellaan…`; closed, and both rounds used after the dealer's reply, `Neuvottelu päättyi` + `Hyväksyttyäsi tarjouksen…`; reject entry `Tee vielä vastatarjous autoliikkeelle?`; reject confirmation `Oletko varma…` with the advice as guidance |
| copy | `counter_offer.send_button` "Lähetä vastatarjous (:rounds_left jäljellä)", `amount_required` "Pakollinen tieto" (now the `amount.required` message), `message_no_contact_info` beside the label via `TextArea`'s new `labelNote` (`ml-2 inline-block text-xs text-slate-500`). The blue last-round block and the three tips are gone |
| footer | every `OfferActions` button is `AButton` `lg`: send and Tee vastatarjous primary, Hylkää tarjous `default` + `destructive` (outlined red), accept step `primary` + `success` (**still lime**), survey submit `primary` + `destructive` (red fill), Sulje `default` + `neutral`. Below `sm` the QuickNegotiate footer and the paired reject confirmation stack, primary on top |

**Everything else shipped in the 2026-10-15 dump** — see the completion block
at the top of this section.

**PR 2526 (Design QA in its preview 2026-10-09) builds changes 10, 12, 13 and 16**; all
four matched `v1`. Two decisions came out of the test, both Jussi's:

- **The waiting hero keeps "(viim. 24 h kuluessa)"**, which the PR had added
  beyond the spec: "Liikkeet vastaavat arkisin klo 10–16 (viim. 24 h kuluessa).
  Voit hyväksyä nykyisen tarjouksen myös neuvottelun aikana." The proto and spec
  now carry it. It is knowingly inexact across weekends (the dealership's 24 h
  is business time), and the team keeps it for now. On 2026-10-15, after PR
  2543 built it, the modal's waiting line got it too.
- **The help lines under the card's two buttons stay as they are**, even though
  on the last round "…vaikka tekisit vastatarjouksen" sits beside a hero saying
  no more counter offers can be made. Both lines (under accept and under the
  negotiate / Näytä vastaus button) get rewritten together in a later
  optimisation, not in this initiative.

**Change 18 (2026-10-09) drops "…tai jatkaa myyntiä kanssamme" from the
closed-negotiation hero** in `v1` (`HERO_NEGOTIATION.stopped` via `heroCopy`):
"Autoliike on päättänyt neuvottelun. Voit edelleen hyväksyä voimassa olevan
tarjouksen." A seller phoned support to ask what the clause meant; nothing in
that state continues a sale. The string is prod's
`auction.auction_hero.negotiation_stopped.text`, older than the initiative, so
control keeps it until prod ships. Sent to the PR 2526 dev as finding F3.

**One prod oddity reproduced, not reported yet:** in the paired reject
confirmation from `sm` up, "Hylkää tarjous" and "Tee vastatarjous" sit in a row
with **no gap** between them (the row is `sm:gap-0` and the only spacing class is
on the second div's own children). Worth raising with the devs.

**What went with it in the proto:** `legacyBtn()` and `.legacy-btn` (the
2026-10-06 transcription of `elements/Button.vue`, now unused), the `EN_V1`
branches for every shipped change, and three `EN_COPY` keys. The modal title and
wrapper are hand-written CSS (`.neg-guidance`, `.neg-guidance-title`) because
the class `leading-4` means 16px on the CDN's scale, and the markup carries
`leading-[27px]` for the record.

**`106_combi` (`COUNTEROFFER_CEILING`) was PROMOTED in the 2026-10-23 dump,
and the proto now renders it.** The ceiling (`counteroffer_ceiling`, computed by
`ResolveCounterofferCeiling`) no longer reads the asking price. The red line
under the field is `auction.auction_details.counteroffer_ceiling_warning`,
"Korkein suositeltava vastatarjous on [amount].", and the server error is
`validation.negotiation_amount_cannot_exceed_counteroffer_ceiling`, "Autoliikkeet
pyrkivät tekemään jo huutokaupan aikana kilpailukykyisiä tarjouksia.
Vastatarjouksesi tämän hintaluokan autossa voi olla enintään [amount] €."
"Pyyntihintasi oli" and the old asking-price error are gone from prod and the
proto. **The formula is pricing logic and stays out of this public repo**, so
`decision.html` uses a stand-in: the highest offer plus a fixed
`MOCK_CEILING_MARGIN`, which only keeps it above the highest offer as prod's
always is, and `?ceiling=` (Events → Auction — dealerships → Counter-offer
ceiling) sets an exact value. Never replace the stand-in with prod's rule.

**The closed state is where change 12 earns its place.** Control says only
"Voit hyväksyä tarjouksen" at `text-sm` — the modal never states that the
negotiation is over, and that line says nothing about what the offer is still
worth or what the alternative is. v1 takes the decision page's own hero for the
same state: **"Neuvottelu päättyi"** as the title, its body
("Autoliike on päättänyt neuvottelun. Voit edelleen hyväksyä voimassa olevan
tarjouksen tai jatkaa myyntiä kanssamme.") as the help text. Both strings exist;
only the placement is new, and the seller now reads the same sentence on the page
and in the modal.

**The dealership's collapse is deliberately NOT taken — and prod agreed**: the
seller's modals pass `:collapse-when-stopped="false"`. `NegotiationMessage`
hides a stopped thread behind `negotiation.open_message_history`, which buys back
room on a screen where the negotiation is one panel among many. The seller's modal
is only the negotiation, so a closed thread stays open — they opened it to read
the messages. The dealership's other close signal, removing the reply button,
happens here anyway.

**Change 13 landed on its third shape, and that shape shipped** (2026-09-24
dump, prod's `auctionResult` bubble). A `text-base` line above the field (the
dealership's own form) read as a second heading; a grey `UiBadge` hint fixed the
weight but still sat beside the form as a separate widget quoting a number the
thread was about to quote again. It is now the thread's **first bubble** — the
auction result is what the dealership said first, so the negotiation continues
from it, labelled with prod's `offer_card.first_place`. Consequences worth
knowing: the thread renders even when there is no negotiation yet, the bubble
never carries the in-bubble accept (`isAuctionResult`), and it reads `offer.amount`
— which stays the auction result, because the proto keeps dealer replies in the
thread rather than overwriting the offer.

**Change 14 keeps prod's pulsing "1"** — replacing it with an icon alone was
weaker, not stronger. The signal's weight comes from the colour instead: the count
and the status line above it are both red-500. Two things were tried and dropped —
a lime button (tied the button to the reply signal and put a third colour on a
card that already had two meanings for blue) and a chats icon inside the button
(the line above already carries that icon, and the label already says a reply
arrived). The button keeps prod's secondary fill and its plain label.

**Change 15 is the colour system the rest of the batch exposed.** Accept is
primary blue on the card and green-600 in the modal — the same act in two
colours — while the modal's own pair is green accept + blue send, so the card
teaches one meaning for blue and the modal teaches another. v1 fixes the meaning,
not the shade: **green accepts, blue negotiates, amber says something new
arrived.** Card accepts (both the highest and the lower offer) take green-600;
every other button keeps the colour it had.

**A state is written in its action's colour**, which is what settled the two
status lines. "Liikkeeltä on tullut vastaus" and the count on the button are
**both amber-700** — the disc is FILLED with the colour the line is written in,
because amber-400 over amber-700 text read as a yellow dot next to a brown
sentence rather than as one signal. "Odotetaan liikkeen vastausta" leaves amber
(otherwise the two negotiation states read alike) and goes **blue-800**, the text
colour of the "Vastatarjous lähetetty" button directly under it. Slate was tried
there and severed the pair: the state read as switched off while its own button
did not.

**Change 17 is one function, `acceptCls()`,** because accept appears on the card,
in the modal footer, inside the dealership's last bubble and on the accept
confirmation step, and the four have to agree. It is **`green-400` with a black
label**, hover `green-500` — DARKER on hover, like every other button on the
page (blue-600 → blue-700, blue-100 → blue-200); lighter-on-hover read as the
button switching off.

**That pairing is forced by contrast, not chosen.** The label is 14px medium, so
WCAG 2.0 AA wants 4.5:1 and the large-text allowance does not apply. White text
cannot get there on a green bright enough to read as the primary action: prod's
own accept green is **3.30:1**, and `green-500` — the first attempt here — is
**2.28:1**. Both failed. Moving the contrast into the label rather than darkening
the fill keeps the button bright: green-400 on black is **12.05:1**, AAA. A text
shadow, border or glow changes none of those numbers — the ratio is text against
background, full stop.

**`accept-button-lab.html` is where that was decided**, and on 2026-09-17 it was
**repurposed** — the 22-candidate palette sweep is gone (git history has it) and
the page is now the brief for the `success`-intent change, written for devs and
the dealership-side designer. It still measures every ratio from the rendered
pixels, which is the part worth keeping: each state is rendered as its own static
tile and the page reads its computed colour against its own computed background,
walking up to the first opaque ancestor so ghost and link measure too. It is
linked from nowhere and loads no `tw-tokens.js`.

**What it now establishes, and the numbers are the deliverable:**

- **There are THREE button components, two deprecated**, which is the thing that
  gets described wrongly. `elements/Button.vue` (15 consumers, a `color` prop
  taking `'blue' | 'red' | 'green-600' | 'transparent'`) AND `ui/UiButton.vue`
  (68 consumers) both carry the same JSDoc pointing at `atoms/AButton.vue`
  (11 consumers, 2026-10-07 dump). So the lime `success` definition is **duplicated byte-for-byte
  in UiButton and AButton**, and a colour change lands in both until one goes.
- **The seller's three accepts are two different colours today** (2026-10-07
  dump). The decision page's card accept is `UiButton variant="primary"
  size="lg"` with **no intent at all**, so it renders blue-600/white. The
  accept confirmation step (`OfferActions.vue`, moved off the legacy
  `Button color="green-600"` by PR 2493) and the in-thread accept are both
  `AButton intent="success"` — lime. So the card is the last seller accept to
  migrate.
- **The dealership's three accepts ARE the shared intent** — lime, via
  `UiButton variant="primary" intent="success"`:
  `DealerAcceptCounterOfferAction`, `DeliveryAgreedActions`,
  `PastDeliveryDateConfirmModal`.
- **`intent="success"` already means `text-green-600` in `UiIcon.vue` and
  `ASpriteIcon.vue`.** Same intent name, two hues, one design system — so
  greening the button makes it agree with the icon rather than introducing a
  new meaning. This is the strongest single argument and it is not a taste one.
- **Lime fails AA in 7 of its 14 states.** default active 2.98 · primary hover
  4.42 · secondary rest 4.28 / hover 3.82 / active 3.31 · ghost active 2.98 ·
  link active 3.09. The three that are **not transient** — primary hover and
  secondary rest/hover — are the defensible ones; an `active` state is held only
  while the pointer is down and how strictly WCAG applies there is arguable.
  **Say that rather than counting all seven as equal.**
- **A straight lime → green swap fixes primary and nothing else.** `green-700`
  on green-200/300/400 fails exactly as `lime-700` does. The proposal therefore
  deviates from the mirror in **three** places, each forced by a number:
  primary label **black** not green-900; secondary label **green-900** not
  green-700; default/ghost/link active **keep green-700** instead of lightening
  to green-600. With those, all 14 states pass.
- **THE PAGE CARRIES THREE SETS, NOT TWO, AND THE MIDDLE ONE UNDOES HALF THE
  ARGUMENT** (2026-09-17, asked for by the dealership-side designer). His
  question was the right one: the proposal changes the hue AND the label at
  once, so which is doing the work? Answer — **the label**. Apply the same three
  corrections to lime and it passes everywhere too, and **scores higher than
  green** at rest and hover (13.93 / 10.63 against 12.05 / 9.22), because
  `lime-400` is a lighter fill than `green-400`. **Contrast settles `lime-900`
  and white out of the running; it does not choose between lime and green.**
  Do not carry an accessibility argument into that conversation as though it
  does. What survives for green: the icon components already resolve `success`
  to `green-600`, and Jussi's own view that lime does not read as an accept.
- **green-950 is the tinted alternative to black** and survives the whole ladder
  (8.55 / 6.54 / 4.52) where green-900 dies at hover (5.23 / **4.00** / **2.76**).
  Worth offering if a fully neutral label reads as too hard.
- **The default (blue) intent fails three of its own states too** — default
  hover 4.13, default active 2.67, secondary active 3.41. So the honest ask is
  *success is the worst of them and it is the one we are opening anyway*, not
  *lime is uniquely broken*. A pass across every intent is separate work.
- **Lime does not leave the product.** `UiBadge`'s `lime`/`light_lime`,
  `OProductCard`, `OContainer`, `ReservePriceNotice` and
  `B2BReserveStatusBadge` are untouched — none reads a button's `intent`.
  Whether status lime should follow is a separate decision. The tab's success
  joined the change on 2026-10-09, matched to the button's text greens.

**Section 4 opens with a two-box impact strip, and that is the point of the
page for a reader in a hurry.** The change reads as a seller-side tidy-up and is
not: **seller side = component alignment, no visual change to the intent;
dealership side = colour change, no component change** (their three buttons
already use the shared intent, so only what it renders moves). Closing line:
*one button component and one success colour across seller and dealership,
instead of three components and three colours for the same act.* Jussi asked for
this explicitly — without it a dealership-side designer skims past a page that
looks like it is about the seller's funnel.

**One build trap it cost a round trip:** the variant tiles were measured inside
the loop that creates them, before the grid was appended — `getComputedStyle` on
a **detached** element returns empty strings, `parse()` returned null and the
whole IIFE died on `rgb[0]`. Measurement runs as a second pass over
`.readout[data-measure]` once everything is in the document.

**DECIDED AND ANNOUNCED, 2026-09-17.** Green-400 + black, and the rollout shape
is the substance of the decision — it was posted to the dealership product team
(Business Squad) in Slack, so treat it as committed rather than proposed.

**The plan: change `AButton` ONLY, and let each side arrive on its own ticket.**

| | |
|---|---|
| Consumer side | migrates its accept buttons onto **`AButton`**, off `elements/Button.vue` and `ui/UiButton.vue` |
| `AButton`'s `success` | lime → **green-400, label black**, all five variants |
| `ui/UiButton.vue` | **NOT touched** |
| Dealership side | unchanged today. Their three accepts stay lime until they migrate to `AButton` on a ticket of their own, at which point they turn green |

**Why this shape rather than editing both files.** Three reasons, and the second
is the one that makes it safe:

- **`AButton`'s only `success` consumers are two seller accepts** (the
  in-thread accept and the accept confirmation, 2026-10-07 dump), so the colour
  edit changes exactly those buttons, in the intended direction, and nothing on
  the dealership side. Every other change arrives with its own migration, one
  at a time.

  **The exact class strings live on `accept-button-lab.html#classes`**
  (2026-10-09, after a dev's artifact asked the same questions again): all
  five variants, with the three contrast deviations — primary label `black`,
  secondary label `green-900`, default/ghost/link active label kept at
  `green-700`. Change 15 on the spec links there. `UiButton` stays lime.

  **The page was rewritten the same day as a dev brief** (Jussi: "answers he
  can take action on that carry a UX decision"): decisions first, the seller's
  three accepts before/after, the five variants lime vs green measured, the
  tab (then `UiTab.vue` lines 93/100/147, shipped as `ATab.vue` 79/86/133 → `green-700`/`green-800`, underline
  measured at 3:1), and a file checklist incl. `AButton.spec.ts` 74–75 and the
  card's `UiButton` → `AButton` swap. The lime+black option, the green-950
  ladder, the three-set scorecard and the dealership migration notes are gone
  (git history has them); the reasoning above stays here.

  **Shipped in the 2026-10-15 dump, and the page now says so** (2026-10-16):
  status chip, Before/Shipped labels, `ATab.vue` in place of `UiTab.vue`, and
  the checklist turned into a "What shipped" list. One leftover recorded there:
  `C2BOfferCard.spec.js` still stubs `UiButton`, which the card no longer uses.

  **Goal, in Jussi's words: no blue accept button on the consumer side once
  Enhanced negotiations is done.** `C2BOfferCard.vue` draws one accept with
  three labels (highest, lower, final), so its swap to `AButton` covers all of
  them; its spec stubs `UiButton` and moves to `AButton`. **B2B is deferred**
  (2026-10-09): `B2BOfferCard.vue`'s accept stays a blue `UiButton` for now,
  while the shared confirmation step turns green — blue + green for a B2B
  seller until a later ticket.
- **No user sees both sides.** A seller never opens the dealership UI, so the
  interim lime/green split is a design-system inconsistency, not a user-facing
  one. That is what makes waiting cost nothing — do not restate it as a UX
  problem.
- It gives Business an **easy path** rather than an obligation: nothing to do
  now, and the colour comes free with a migration they want anyway.

**The trap to put in the dealership's ticket when it comes.** Migrating those
three components is **NOT a no-op refactor** — the buttons change colour. Scoped
as "swap the component, should look identical", the change reads as a regression
and gets reverted. It is small otherwise: 3 files, ~6 button instances
(`DealerAcceptCounterOfferAction`, `DeliveryAgreedActions`,
`PastDeliveryDateConfirmModal`), and the icon props carry over unchanged —
`check-bold` and `flag-checkered-fill` are both in `resources/assets/icons/`,
which feeds the sprite both components read.

**What they also gain, and it is the argument for the migration itself:**
`UiButton` is missing three things `AButton` has — the `accent` (turquoise)
intent, the `nav-cta` variant, and `px-0` on `iconOnly`. `AButton`'s own source
names the last as a defect in `UiButton` ("leaving px-8 fighting w-14 at lg").
The deprecated file has already drifted, which is what a duplicated cva does.

**AN ERROR OF MINE REACHED A DRAFTED SLACK POST, AND IT IS THE REASON RULE 13's
FIRST CHECK EXISTS.** I reported that the dealership "already uses the shared
`intent="success"`" without saying in the same breath that `UiButton` is
deprecated too. Jussi reasonably read that as *they are already on the component
we want* and drafted an announcement on it — which would have told another team
their UI was changing when it was not. He caught it himself, asked the right
question ("if they are not using AButton, nothing changes for them, right?"),
and appended a correction note to the post. **When reporting where a component
sits, state its deprecation status in the same sentence.** A component's
location is not a fact on its own.

The in-message accept also carries the card's exact label,
**"Hyväksy korkein tarjous"**: it needs no amount, since the figure is the bold
number at the top of the same bubble and the button's placement is what says
which price it takes. Naming it made the two accepts read as different actions.

**The brand teal was built as `v2` and dropped.** It is the marketing accent,
reserved for the front page's single CTA; it carries no yes/confirm meaning of its
own; and beside the amber reply signal it competed rather than layered. Removing
it took the arm with it — but `emails.html` keeps what the experiment exposed:
its `ARMS` list is what decides whether a remembered arm is legitimate, and an
unknown one is CLEARED, so with `v2` selected merely opening the email tool would
have forgotten the arm and reset the whole initiative to control. It now lists
`v2`, tests `!== 'control'` rather than `=== 'v1'`, and names the actual arm in
the meta panel. **Any future arm has to be added there too.**

**Amber is the status, red is the notification — and the amber is prod's, kept.**
`Odotetaan liikkeen vastausta` stays `text-amber-600` in BOTH arms: it reads well
and needed no change, so the initiative deliberately leaves it alone. Only
`Liikkeeltä on tullut vastaus` changes, because once it is unread it stops being
a status and becomes a notification: it and the count on the button are both
**`red-500`** (UiBadge's own `red`), the convention every phone has taught.
Control has that line lime, which reads as decorative. So amber = your
negotiation is running, red = something here you have not seen.

An earlier pass moved waiting to `amber-700` to match the offers page's
`Neuvottelut käynnissä` tag, and to `blue-800` before that to pair it with its
own button. Both were reverted — **the tag alignment is not worth a change to a
line that already works.** The waiting amber is ~3.4:1 against white and stays
that way knowingly: so are this page's other status lines (`Umpeutuu`, `Hylätty`
in red-500), the accept button was the one worth fixing because it is the
decisive action, and fixing one status line of several would leave the set
inconsistent. Recorded in the spec as work for an accessibility pass across all
of them.

**Known overload, accepted deliberately:** red-500 is also the page's expiry
colour (`Umpeutuu:`, `Hylätty`), so two cards can show red for two different
reasons. They never collide on the same card, and the notification convention is
strong enough to carry it — recorded in the spec so it is a decision, not a slip.

**A copy pass after change 18 rewrote most of the modal's own strings**, and two
of them changed what the modal SAYS, not just how long it says it:

| Was | Is |
|---|---|
| "Autoliikkeen tarjous voi vain nousta tai pysyä ennallaan." + a separate binding line | "Autoliike voi hyväksyä vastatarjouksesi, jolloin kaupat syntyvät. Se voi myös nostaa tai pitäytyä tarjouksessaan." — changes 2 and 3 in one sentence pair, so the pre-send block is a single paragraph, not a list |
| "Vastausaika on 24 tuntia arkiaikaa. Sen jälkeen neuvottelu päättyy…" | "Voit hyväksyä tarjouksen myös neuvottelujen aikana." |
| "Useimmiten saat sen saman päivän aikana (arkisin kello 10–16 välillä)." | "Liikkeet vastaavat arkisin klo 10–16." |
| "Autoliike on päättänyt neuvottelun. Voit edelleen hyväksyä…" | "Hyväksyttyäsi tarjouksen, autoliike ottaa sinuun yhteyttä." |

**Change 5 therefore has no copy in the UI any more.** The deadline was the
waiting state's second line and that line now says something else. The mechanic
is unchanged and change 9 still rests on it. The 24 hours came back on
2026-10-09, in the waiting HERO rather than the modal (change 16, PR 2526). The in-message
accept also lost its checkmark icon.

**Change 19 puts the negotiation in the hero.** The copy under the round photo
already has its own version for no offers, expired, accepted, rejected, a final
offer and a CLOSED negotiation — a live one is the gap, and prod shows the
auction-ended "Nyt on aikasi toimia!" through both the waiting and the replied
state. v1 adds three: waiting, replied-with-a-round-left, replied-on-the-last-
round (the same distinction the send button carries). Placeholder copy, pending
review. `postAuctionStatus` is NOT touched — it stays a transcription of prod's
predicates and also drives the warm-up card and the bottom banner; a separate
`heroCopy(pas, offers)` swaps only the hero, and only in v1.

**Change 18 is about height, on a phone.** The guidance block and the
contact-info warning together pushed the thread below the fold. Three moves, no
fact lost: prod's `contact_info_not_allowed` paragraph under the textarea becomes
the label row's hint beside **Viesti** — **"(Älä lisää yhteystietojasi)"** after
two revisions (`Älä jätä yhteystietoja` → `(Ei yhteystietoja)` → this, which the
team picked when the initiative was presented on 2026-09-02; measured at 138px,
one line at 360px); the **deadline leaves the pre-send block** and stays only in the
waiting state, where change 5 already puts it and where it is the seller's actual
question; and the two remaining facts lose a redundant negation and a redundant
object. Measured at 375px the block goes **194px → 110px** and the modal body
763px → 715px, with `.modal-help` padding dropping to 12px below 620px.

**The card's counter-offer button is prod's `secondary` fill.** A white,
blue-outlined version was tried twice — first as a hierarchy fix (it read as
disabled next to the green), then to give the count a white field (red carries
itself on pale blue, so it did not need one). The secondary is the quieter, less
busy option, with the green accept as the only filled button that matters. The
lime reply button from the first pass at change 14 stays dropped.

**Three proto-only bugs fixed with it**, none of them design:

- **The thread never scrolled to the newest message.** `NegotiationMessage.vue`
  scrolls its list on mount and on every new message; the proto had transcribed
  the capped list without the scroll, so the seller landed at the top of a
  height-capped box with the newest bubble — the one they opened the modal to
  read — below the fold and no scrollbar in view. `scrollThreadToEnd()` runs after
  each render AND after the reveal is shown, because a `display:none` element
  cannot be scrolled any more than it can take focus (the same reason
  QuickNegotiate's focus call sits in `openModal`).
- **Pinning the thread needed three attempts, and the middle one is instructive.**
  Detecting "did the seller scroll?" as *is it no longer at the bottom* is wrong
  here: the list keeps growing after we pin it, so our own position stops being
  the bottom, the handler read that as a user scroll and switched pinning off —
  which is how the last bubble ended up cut off on a phone. It now compares
  against the position we last set. A `ResizeObserver` would be the right tool
  for the growth and **does not fire at all in this environment**, not even the
  initial callback the spec promises on observe, so the pin polls every 100 ms
  until the height is stable for half a second.
- **The Play CDN generates JIT classes asynchronously.** `max-h-[325px]` and
  `bg-[#FAEADA]` are injected by JS, so their rules landed a tick AFTER the
  render: the peach block painted transparent, and the thread was briefly
  uncapped, which left the scroll with nothing to scroll. Both are now
  hand-written CSS (`.modal-help`, `.neg-thread`, `.neg-hint`) with the utility
  classes kept on the element for the record. The scroll also re-pins across two
  frames and once more at 150 ms, and stops as soon as the seller scrolls
  themselves — bubble heights keep changing while late utilities arrive. **This is
  the general rule, restated: any arbitrary-value Tailwind class in JS-built
  markup needs a hand-written rule.**
- **A simulated dealer reply could come in BELOW their own standing offer.**
  `computeDealerReply` did `min(proposed, counter)`, and the seller may counter
  below the standing offer (validation caps only the upper bound), so the proto
  produced a reply prod's `DealerNegotiationMessageAmount` would have rejected.
  Now `max(min(proposed, counter), floor)`, and `meets` is `>=` rather than `===`
  so the clamped case reads as the dealer accepting the ask.

Batch 1's copy is **inline in `decision.html`, not in `translations.js`** — that
page has no `data-i18n` at all and hardcodes its Finnish, so one arm's strings in
the corpus would be the only translated copy on it. All of it is a draft pending
approval except the standing-offer label, which is prod's own
`offer_card.first_place` ("Korkein tarjous") with only its placement new.

Two bullets are **removed and not replaced**: "Tee vastatarjous eniten
tarjonneelle" restates the action already taken, and "Vastatarjouksen avulla
päästään usein kauppoihin" is encouragement — and more counter offers is
explicitly not the goal. Half of offers already reach negotiation; the initiative
is judged on ask quality and acceptance, never on counter-offer volume.

Deliberately out of scope, each for a reason worth keeping: any "most deals close
within X%" band or suggested value (a nudge towards a number, and it would have
us setting the price); warning that the dealership may close the negotiation
(reads as a threat, and presents a mitigation for over-asking as a rule of the
game — change 2 does the same work from the reassuring end); the **four-or-more
offers signal**, which belongs to steering the seller towards *accepting* and to
later initiatives, since inside the modal it would steer them away from an action
they have already chosen; the seller's own estimate or asking price; a seller
confirmation when the dealership accepts; and the two-round structure itself.

**Asking price removal is completed** (see Completed initiatives); the notes
below are its record. **Asking price removal** took the asking price off the decision page's insights
block, and unifies that block with the offers page while it is there. Change 1
replaces the three-column `dl` (`Tarjousta` / `Autoliikettä` / `Odotettu hinta`)
with the two-column stats grid `Timer.vue` already draws for a live auction —
`auction.landing.auctions_in_progress.total_bids` / `.bidders`, the same icons
(`ph-bold-chart-bar`, `ph-bold-users-three`), the same bordered and divided
frame — inside the decision page's existing white card. The asking price leaves
with the third column, and the plural-aware labels go with it: Timer's strings
have no singular form. Change 2 drops the chart's dashed asking-price line and
its left-hand price box; the bid line, its fill, the highest-bid label and the
date row stay.

**`103_combi` CONCLUDED, and the result was SPLIT** (seen in the 2026-09-07
dump). The flag is gone from the enum and from every consumer:

| Arm | Outcome | What the code looks like now |
|---|---|---|
| insights block | **promoted** | `hideExpectedPrice` is replaced by a plain `showAskingPrice` prop, `default: false`. `C2BDecision.vue` passes nothing, so the consumer page shows **two cells and no dashed line**. `B2BDecision.vue` passes `:show-asking-price="true"` plus the `reserve_price` label |
| negotiation modal | **discarded** | The hide-gate came OFF `Negotiate.vue`/`QuickNegotiate.vue`, keeping the red warning, and the ceiling-skip came OUT of `StoreNegotiationFormRequest`, restoring the block |

So **change 2 is shipped and the removal half of change 1 is shipped.** What is
left is the part the test never touched — replacing the row with the shared
component. `Timer.vue` is unchanged, so nothing has been extracted yet.

**The proto's `control` arm was moved onto prod's new baseline** rather than kept
as a museum piece: two cells, no dashed line, no left-hand price box, and the
chart's `yMax` off the bids alone (it used to be `max(asking, highest)`, which
matched prod only while prod drew the line). `v1` is unchanged — AuctionStats
plus `border-b`. So the switcher now compares the two things still in question:
the old `dl` against the shared grid. One prod leftover NOT reproduced: the
hidden y axis still reads `askingPrice` in its `stepSize`.

**The removal created a problem it did not solve, and its own A/B test solved it
(2026-10-23 dump).** Until then the asking price still decided what a seller
could counter-offer (the red `asking_price_error` line and the server-side
ceiling) while appearing nowhere the consumer could read it. `106_combi` was
promoted: the ceiling no longer reads the asking price (see the `106_combi`
note under Enhanced negotiations). The asking-price spec records it as
*Resolved · October 2026* under *Where the ad's price is still used*, which
also lists the dealer side and B2B. Since the 2026-11-24 snapshot dealers no longer see a
C2B listing's asking price in the UI or API (search teaser label, request page,
search filter and sort are gone for C2B, `shouldHideC2BAskingPriceFromBuyers`).
The 2026-12-03 snapshot moved it both ways: the new-leads email no longer
prints it, but the search filter on it came back, labelled "Hinta" (outside
B2B's active tab), and saved searches and the new-leads email narrow by that
range. The minimum first bid is still derived from it (findings EML-05, BO-02).

**The block is not a component in prod.** It is markup inside `Timer.vue`, which
also draws the progress bar, end date and reg badge — so the spec asks for the
two-column grid to be **extracted** into something both pages use, rather than
copied across. That ask is the whole point of the change; copying would drift.

**The proto did the extraction, so the shape is settled before prod opens the
file.** `AuctionStats.vue` is a real component in `vue-tests/`, built to
`dist/auction-stats.js`, and **both pages mount the same bundle** — offers.html
in every arm (since 2026-12-01 with `data-layout="today"`, prod's own Timer
look, unless Dealer impressions' aligned arms are on) and decision.html in
`v1` only, so the bar's switcher still shows a real
before/after. It mounts into any `[data-auction-stats]` element and reads
`data-offers` / `data-bidders`, with a `MutationObserver` for both the attributes
and the DOM: both hosts rebuild their markup after load, and `dataset.vueMounted`
is what stops a re-render stacking apps on one node. Its two icons
(`ph-bold-chart-bar`, `ph-bold-users-three`) joined `iconRegistry.js` with path
data verbatim from prod's own SVGs — the users-three source wraps its path in a
clipPath covering the whole artwork, which clips nothing and is dropped.

**B2B shows the same row with a THIRD column, and it must survive this change.**
`B2BDecision.vue` renders the same `AuctionInsights` and passes
`:price-label="t('auction.auction_details.reserve_price')"` — **Hintavaraus** —
with the same `auctionResults.asking_price` the consumer page passes. So prod
already parameterises that column; only the word differs, and there is no
`reserve_price` DB column. That gate is now the plain
`showAskingPrice` prop and **B2B is the only caller that turns it on**, which is
what the promotion did and is correct — a B2B reserve price binds the seller when
a bid meets it, so it is a live feature, not a field being sunset. Flagged on the spec page in its own amber notice so nobody tidies it
away. **Surfaces, checked:** `AuctionInsights` has exactly two consumers, both
decision pages; the two-figure block (`AuctionsProgress` → `Timer`) is imported
by `C2B.vue` only, so the **B2B offers page shows neither block** and nothing
there is affected. FI only — `lang/en/auction.php` has no `auction_details`
block at all.

**`AuctionStats` therefore takes an optional third cell.** `price` (null hides
it, and the grid drops to `grid-cols-2`) plus `priceLabel` defaulting to prod's
`reserve_price`. Its icon is **`ph-fill-coins`** — Phosphor FILL, like the other
two, rather than the stroked `cash.svg`: `UiIcon` renders a plain filled path,
so a stroke-only outline comes out as a solid blob. No prototype surface passes
a price (there is no B2B seller here), so the cell is previewed in the gallery
only — a third example beside the two-cell and both-null ones.

**AuctionStats stacks to rows when its container cannot hold a row** — three
cells below 320px, two below 220px, the dividing rule turning horizontal with
them. A **container** query, not a media query: the same viewport gives this
component wildly different widths depending on the host (a page card, a gallery
panel), so the viewport cannot answer the question. Four gotchas, one build each. A
container query **cannot match the element that declares the containment**, so
the markup is a `.av-stats` wrapper around a `.av-stats-grid`. The rule is
**injected once from the component module** rather than written as an SFC
`<style>`, because every Vite lib config here emits its own `dist/style.css`
into one `dist/` and they overwrite each other. The injected CSS is a JS
**template literal**, so a backtick in a code comment inside it terminates the
string — quote CSS identifiers plainly there. And **Tailwind's `divide-x`
out-specifies a naive override**: its selector is
`.divide-x > :not([hidden]) ~ :not([hidden])`, worth three classes, so
`.av-stats--3 > * + *` lost and the `border-left-width` calc survived — drawing
a vertical rule AND a horizontal one, and shifting every cell after the first
1px right. Matching its shape and adding the grid's own two classes wins without
`!important`. `row-gap` also goes to 0: 8px is right between side-by-side cells,
but stacked it detached each row from the frame and from its own divider.

**What actually caused the clipping was the GALLERY SHELL, not the component.**
`components.html` was a flex row of a fixed 224px sidebar plus `main`, which
never stacked — at 390px that left the preview panel **18px** wide, so every
component card was squeezed, not just this one. Below `lg` the shell now stacks
(sidebar full-width and capped at `max-h-52` above the panel, `main` gets
`min-w-0` and lighter padding), which took the same container from 18px to
266px. Worth remembering when a preview looks broken: **measure the container
before blaming the component** — and an earlier reading of `containerW: 0` was
dismissed as a hidden panel when it was this bug all along.

**Two refinements went in with it, and they make the offers-page swap
VISIBLE.** The icon moves to the LEFT of the value instead of being pushed to
the right edge, and the value is `font-bold`. Both pages share the component, so
the offers page changes too — it is no longer the invisible refactor change 1
originally claimed, and the spec now says so rather than leaving a dev to
discover it. Verified at a real 328px container: three cells at 103px each, no
label clipped. (The gallery's own panel measures zero-width below `lg`, so
measuring the preview there reports nonsense — measure against a page-width
container instead.)

**The chart's top rule goes with the new row.** prod's canvas is
`my-3 py-3 border-y border-slate-200`, which is right while the row above has no
frame — but `AuctionStats` brings its own, so the hairline lands 12px under it
and reads as a doubled line. `v1` renders `border-b`; control keeps `border-y`.
Same edit in `AuctionInsights.vue`, which shows the end state.

**`AuctionInsights.vue` now renders the end state of BOTH changes**, per the
team's call: it contains `AuctionStats` instead of its own three-column `dl`, and
its chart lost the `Asking price` dataset along with the `askingPrice` prop. So
the gallery shows what is being proposed, not what prod does today — a
deliberate choice, and the reason the spec links both cards. Gallery, COMPONENTS.md
and components.html were updated in the same change, as the component process
requires.

**Two things left out on purpose.** The negotiation modal's asking-price
warning and its counter-offer ceiling: `103_combi`'s arm for those was
**discarded**. The ceiling was then settled by its own test, `106_combi`,
promoted in the 2026-10-23 dump, and neither reads the asking price any more.

**SELLER INTENT IS COMPLETED (2026-12-09).** `v6` shipped to every seller in
the 2026-12-07 build, with production's own wording (see Completed initiatives),
and the proto has no arms any more. Everything below is the record.

**Seller intent** asks one question per arm on the price step, below the
estimate field, to learn how ready the seller actually is to sell — today the
review call is decided from the car alone (`can_review`), so two identical cars
get identical treatment whether the seller is handing the keys over next week or
idly curious. `control` asks nothing.

**Next round (2026-12-03, Jussi): the team chose `v6`.** The proto still has
`control`, `v3`, `v4`, `v5` and `v6`; the bar lists `v6` first as chosen and the
other three as "Not chosen". Before the decision Jussi had proposed `v3`.
`v1` (handover timing, options) and `v2` (the same question as a date field) are
gone from `price.html`; an old `?seller-intent=v1|v2` link renders control. The
new answer set is fixed (it is being built into the backend): "Olen myymässä
autoani ja ..." with four follow-ups that complete its sentence (bought / found
but not bought / still looking / not buying a replacement), "Haluan vain
tutustua palveluun", and "Jokin muu". The arms share it and differ only in
layout:

An option with follow-ups or a text field is one card: its own row on top and
what belongs to it inside, indented to the label, with the card drawing the
outline (Jussi likes the follow-up embedded in the main-level selector). The
follow-ups are a weight lighter than the answers: RadioButtons.vue's
`font-medium` (Barlow 400 on screen) against Chip.vue's `font-semibold`, the
one place the two option weights meet, on Jussi's call.

- **`v3`, reveal (Jussi's proposal)**: "Olen myymässä autoani ja ... (valitse)"
  and its four follow-ups, which appear inside its card once it is selected,
  the way prod's ServiceInfo.vue reveals follow-ups. "Jokin muu, mikä?" opens
  an optional free-text field (placeholder "Kerro lyhyesti") inside its card.
- **`v4`, as Eemeli described**: the same card with the four follow-ups
  visible from the start. The selling line is still a selectable option, and
  picking a follow-up selects it too. Eemeli's reason: with a reveal, a seller
  trading their car in may not read "Olen myymässä autoani" as them and never
  see the follow-ups that fit. Its "Jokin muu" keeps the plain label.
- **`v5`**: `v3` without the free-text field, because the backend spec stores
  no text; its option reads plain "Jokin muu", since "mikä?" asks for text it
  cannot take.
- **`v6`, Timo's one-level list**: "Mikä kuvaa parhaiten tilannettasi?" (his
  word order) with seven plain answers, no follow-ups, no text field. A
  different answer set from the backend's: it adds "Haluan vain selvittää
  autoni arvon" and splits the selling answer into four answers of their own.

Store: `sellerIntentQuestion` (`selling-situation-followups` for v3,
`selling-situation-grouped` for v4, `selling-situation-followups-no-text` for
v5, `selling-situation-flat` for v6), `sellerIntentAnswer`,
`sellerIntentFollowUp`, `sellerIntentText`; changing the top-level answer drops
the other two. FI copy is Jussi's (v6's Timo's); EN a working translation.

**The spec page is `v6`'s build brief** (rewritten again 2026-12-03 after the
decision): what to build, behaviour, the seven answers with ids, what is
stored, copy, try-it links and open questions (how it ships, the metric). It
says the backend's answer set has to change, since the backend was being built
for `v3`–`v5`'s set. A muted "Not chosen" band at the bottom holds `v3`–`v5`
(replicas, their answer set) and the live `104_combi` test, both collapsed,
with "Do not build from this part". The old `104_combi` copy is inlined there;
its keys (`intent.timing*` and the old `situation*` options) are gone from
`translations.js`.

**Its own initiative, not an arm of Review/No review, because it ships first.**
It therefore does NOT hide `#price-what-happens-next` and does NOT change the
contact step's submit copy — both belong to that initiative, both stay exactly as
prod has them on every intent arm. Folding the question into `review-no-review`
would have made the first thing out of the door depend on changes that land after
it, and would have collided with promotion: arms are deleted per initiative, and
these two have different winners.

**Phase 1 is inert, deliberately.** The answer is stored and nothing branches on
it: every seller who sees a question is still review-called, exactly as control.
Which answers should downgrade a seller is what the A/B exists to learn, so
guessing the mapping now would bake the guess into the result. `deriveOutcome({
inSegment, intentAnswer })` in `price.html` is the single place phase 2 edits; it
ignores `intentAnswer` today. Its three-valued return (`review` | `publish` |
`reject`) keeps `reject` declared and unreachable — the rejection path is parked
until the `rejected` success screen is redesigned (a later initiative), and prod's
`rejected` status today means "a human looked and it needs fixing", which a
low-intent decline is not.

The question is asked **only inside the review segment** — a car outside it is not
review-called either way, so `?scenario=asking-price` renders no question on any
arm. It is **optional and marked so** by an info-icon line under the answers
(`intent.note`), the same treatment the estimate field above uses for its own
note — not a suffix on the question label; a skip is treated exactly like never
being asked. Answers
are stored **by stable id**, `sellerIntentQuestion` + `sellerIntentAnswer`
(`seller_intent_question` / `seller_intent_answer` in the dev contract, both
nullable) — not by label text, which is what `services.html`'s `radioGroups`
does and why its mock data has to match rendered copy character for character.
Switching arm or leaving the segment clears the answer: an answer exists only
where the question was asked.

**Prod's live test stores it differently, and that is NOT a divergence to fix.**
VWO `104_combi` writes `user_intent: { variant, value }` into its own side table,
with option keys matching PHP enums. That shape exists because the test is
temporary; if the data proves valuable and collection continues outside an A/B,
the answer moves into the draft proper — which is the shape the spec and the proto
describe. So the spec documents the intended end state, deliberately, and neither
it nor the proto should be rewritten to match the scaffolding. Nothing about the answer reaches the ad preview
sheet or the car card; it describes the seller's situation, not the ad. All FI/EN copy is
exactly what the live production A/B test is running — FI as specified by the
team, English a working translation. The proto and prod are in step on this copy;
if one changes, change the other.

Two presentation details. The step's headings sit one Tailwind notch above where
the proto had them — `#price-headline` at `text-3xl leading-9`, which matches
prod's own `lg:text-3xl` (`PriceInfo.vue` is `text-2xl lg:text-3xl`), and the
intent section header at `text-2xl leading-8`, keeping it one step below the
page's own question. And **the date field's Finnish placeholder is drawn by the
page**: a native `<input type="date">` takes its hint text, month names and
picker buttons from the BROWSER's locale, not the page's `lang`, so
`.intent-date:not(.has-value)::-webkit-datetime-edit` hides the field's own text
while empty and a span shows `pp.kk.vvvv` over it. The picker popup itself stays
browser-locale — nothing on the page can reach inside it.

**Review/No review** made funnel communication match whether the seller's car
is in the review segment. **PROMOTED 2026-09-16: changes 1–3 have shipped and
the proto now renders them unasked.** The arms, both page declarations and the
registry entry are deleted, `nextSteps.*` is out of `translations.js`, and
`contact.submitBtn` now holds the neutral copy with `submitBtnNeutral` gone.
Change 4 was closed as a no-change and its spec section removed; change 5 stays
open with the PM. Everything below is the record of what shipped and why.

Change 1 removed the "Mitä tapahtuu seuraavaksi?" component from the price step:
prod's `WhatHappensNext` never sees `can_review`, so at that step it promised the
review call to every seller, including the ones being asked for an asking price
*because* they are outside the segment. The component is **deleted**, not hidden.
On desktop the cream column keeps its size and its save-draft mount and is
otherwise empty — a deliberate divergence, since prod's `Sidebar.vue` keeps
`VehicleMetrics` there. Below 768px the column (`#price-sidebar`) is hidden
outright, matching prod's `shouldShowSidebarOnMobile`, which is driven by
`WhatHappensNext`: stacked under the form an empty column is just a 64px strip of
cream padding. That rule is hand-written CSS rather than `max-md:hidden` — the
Tailwind Play CDN only generates utilities present at first paint. The numbered
step badges went with the component: `STEP_BADGES` and `renumberSteps()` existed
only to renumber a list that no longer renders. See the Review Segment section
above for the `can_review` chain this is about.

The four post-submit landings were walked
organically (price → contact → submit → verification link) and match prod's own
routing — `waitingForReview` → `Review.vue` for a review-called seller either side
of verification, `waitingForEmailVerificationBeforePublishing` →
`PublishQueue.vue` for a no-call seller who has not verified, `success` →
`Success.vue` once they have. The pairing worth remembering: **no-call +
unverified lands on the queued screen, which mentions no call at all**, and the
page badge and card badge agree. A copy cleanup deleted the strings that promised the call
and rendered nowhere — the old `success` confirmation set (including a stale
duplicate of the price step's next-steps list, and a duplicate `step1*` pair that
silently shadowed itself) plus `dac7.step2*`, 53 lines across both languages.
`nextSteps.*` stays until `v1` promotes. `dac7.html`, which had no `data-i18n` at all,
is now wired to its namespace — 23 attributes covering headings, field labels,
placeholders, the FAQ bodies and the submit-time "Täytä tämä kenttä" message,
which the page's own handler now reads through `t()`. Its dead keys went with it
(a completed screen and a next-steps list the page does not have), and where a
never-rendered key disagreed with the copy the page was actually showing, the
page won: `pageTitle`, `intro2` and `submitBtn`.

Change 2 takes the promise out of the **contact step's submit button**:
prod's `personal_info.submit` reads "Lähetä tarkastukseen" with no `can_review`
branch, which is already false outside the review segment and becomes false
inside it once a seller-intent answer can downgrade someone. The step now renders
`contact.submitBtn` ("Lähetä ilmoitus") for everyone — **one copy, no outcome
branching**, because three outcome-specific copies would leak the decision a step
before we state it. On promotion the neutral string took over the `submitBtn` key
and `submitBtnNeutral` was deleted. `contact.html` still sets the label from JS
rather than `data-i18n`, which is what keeps a language switch from overwriting
it.

**The "Valmis" the proto used to show on the offers-return path was INVENTED
copy, and it is gone** (2026-09-07, from a dev's question about when that label
appears). It appears nowhere in prod: `PersonalInfo.vue` passes
`:continue-label="t('tenderform.personal_info.submit')"` with no ternary,
`personal_info` holds exactly one submit key, and that is the ONLY
`continue-label` passed anywhere in the funnel — so no other step could swap it
either. `StepNavigation`'s own fallback, unreachable here, is
`tenderform.continue` = "Jatka". The only three `Valmis` strings in the dump are
`pickup_readiness_title` ("Valmis noudettavaksi") and `ready_to_sell`
("Valmis myytäväksi") ×2, all B2B status labels. The offers-return path is the
proto's own convenience with no prod equivalent, so it now renders the same label
as every other path and the arm applies to it.

**The near-miss that probably prompted the question:** the step DOES branch on
`hasUserCompleteProfile`, but only for its heading and intro —
`title_for_login_user` ("Yhteystiedot") and `fill_your_info_for_login_user`
("Tarkista yhteystietosi"). The button never branches, so a logged-in seller
reads "check your details" over a "send for review" button. Change 2 fixes that
by accident. And the DAC7 form on the offers side
(`legalities/PersonalInfo.vue`) submits with
`legalities.personal_info.form.buttons.confirm` = "Vahvista" — a different form,
easy to mistake for this one when grepping for a second submit label.

**Change 3 SHIPPED to the CMS on 2026-09-07, and the published copy differs from
what the spec proposed in all five answers.** It reached the **support page's
FAQ**, not the app: five items presented the review call as something every
seller gets. The proposal made each conditional with one word — `tarvittaessa`,
or `tapauskohtaisesti` where the sentence was about our own process. What
actually went live is weaker and better:

| # | Answer | What shipped instead |
|---|---|---|
| 3.1 | Miten myyntiprosessi etenee? | `mahdollisesti`, not `tarvittaessa` — and the step's own HEADING went conditional too (`Asiantuntijan mahdollinen yhteydenotto`). The `<ol>` also became numbered heading/body paragraph PAIRS with the numbers typed into the copy |
| 3.2 | Miten AutoVexiin saa yhteyden? | `tarvittaessa` as proposed, moved before `lomakkeelle`. The only one that shipped essentially as written |
| 3.3 | Miten tiedän autoni arvon? | `Saatat saada` (a possibility) rather than `Saat tarvittaessa` (an entitlement with a condition), plus an added capacity sentence |
| 3.4 | Miten saan autoliikkeet kiinnostumaan…? | asking-price sentence deleted as asked; consultation also gained `ja ilmoituksen laadusta`, plus a capacity sentence. One unrelated word rode along: `tehdä **hyvä** tarjous` |
| 3.5 | Miksi ilmoitukseni on tarkistuksessa? | **Rewritten, not qualified.** The `Siksi käymme…` sentence and the whole price-estimate paragraph are GONE, the call is `Mahdollisuuksien mukaan`, `otamme` → `pyrimme ottamaan`, and a closing sentence says outright that some listings reach the auction with no contact. Four paragraphs to three |

**The pattern in what the CMS chose: "this may happen", not "this happens when
needed".** `mahdollisesti` / `Saatat saada` / `Mahdollisuuksien mukaan` all
decline to promise; `tarvittaessa` still implies we judge and then act. And
three answers now say out loud that we cannot call everyone, which the proposal
had deliberately avoided saying. **The earlier decision that 3.5 keeps all four
paragraphs did not survive the rewrite**, and the shorter answer is the strongest
statement of this initiative anywhere in the copy.

**So `faq-content.js`'s `a` IS the revised copy now, and every `v1` is gone** —
FI and EN, ten overrides in total. `help.html` lost `REVIEW_NO_REVIEW_ARM`, its
`armAnswer` helper and its whole `protoPage` declaration: a switcher whose two
options render identically reads as "the change is in and it looks the same".
The `v1` mechanism stays documented in the file header for the next initiative.
Changes 1 and 2 kept their arms until they shipped too; all three are now promoted.

A sixth item ("why wasn't I called?") was considered and dropped: once nothing is
promised, there is no broken expectation to explain.

**A live CMS defect found while transcribing, unrelated to this change.** Two
support answers author their support-address links as `/mailto:tiimi@autovex.fi`
— a leading slash, which makes them relative page links rather than mail links,
so clicking the address goes nowhere. Flagged on the spec page as a one-character
fix. The proto keeps a working `mailto:`, which was already a documented
deviation.

**How the transcription was verified, and it is the method to reuse:** all 36
live answers were pulled from the rendered page, normalised to plain text and
compared by LENGTH against the proto's own 36. Five differed by more than a
whitespace character, which is exactly the five this change touched — proof that
nothing else in the CMS entry moved. A sixth answer differed by 6 characters
("Lomakkeen täyttäminen ei onnistu") and that is markup, not copy: the CMS types
its step numbers where the proto uses an `<ol>`, so the rendered reading is the
same.

**Enhanced success page was not pursued** and left the prototype on 2026-12-11;
the notes below are its record. **Enhanced success page** existed because the proto had been showing an invented
screen unconditionally, found 2026-09-07 when the team compared the proto against
a preview environment. **Skipping photos and submitting does NOT reach a success
page in prod.** `Publish.vue`'s `hasImageErrors` branch refuses to publish and
renders its own screen: a left-aligned `heading-2`
("Lisää vielä kuvat autostasi"), a `p-6 border border-red-500 rounded-xl` notice
whose first line is `font-semibold` and second `block mt-3`, and a full-width
primary button ("Lisää kuvat"). Every string is prod's
`images_step.missing_photos*`, with `:min` interpolated.

**The draft stays `open`**, so its card reads `Keskeneräinen` (paperclip, slate)
— `DRAFT_BADGES.open` already had it. The proto was showing
`Tarkastus käynnissä`, because `currentDraftStatus()` fell through to its
`in_review` default; it now returns `open` whenever photos are incomplete and no
scenario is forced. **That fix is arm-independent** — the enhanced design changes
what the page says, not what the draft is.

**And prod draws no illustration and no next-steps list here — but it DOES draw
the cream column and the car card in it.** Getting that wrong was the first
mistake in building this: the column was hidden outright, and the user caught it
against a preview environment. `Sidebar.vue`'s `shouldShowWhatHappensNext` lists
six states and `publishingDraft` is not one of them, so the STEPS go — while
`canPreviewDraft` DOES include it, so `shouldShowPreview` is true and the CARD
stays. **The right column is the card alone, not nothing.** Control hides
`#success-next-steps-title` and `#success-steps` and leaves the column standing.
`shouldShowSidebarOnMobile` is false too, so the column drops below 992px through
the page's existing `html[data-success-sidebar="empty"]` rule — prod compensates
there by rendering the card inside the left column
(`<Preview class="mt-8 lg:hidden">`); the proto keeps its single card in the
sidebar rather than mounting a second one.

**The lesson, and it is the second time this month:** two sibling predicates on
one component can disagree, and reading the one that answers "is there a list"
does not answer "is there a card". Check every gate on the surface, not the one
that explains the thing you noticed.

**Control is its own block, not a restyle of the shared headline.** The success
page's headline section is centred at `text-2xl`; prod's is left-aligned at
`heading-2`. `#success-photo-error` carries prod's markup and the shared
headline/illustration/email card are hidden, which is cheaper than fighting the
centred layout and keeps prod's structure legible.

**`v1` is the screen the proto had**: illustration above a headline that
acknowledges receipt, a subtext naming the five-photo minimum and which angles,
"Lisää puuttuvat kuvat", and the three-step list. Four strings are invented and
**stay marked as a draft** — `headlineMissingPhotos`, `subtextMissingPhotos`,
`addPhotosBtn`, `missingStep1Body`. The other two step bodies are real prod
strings from `WhatHappensNext`, just never shown on this screen in prod.

**TWO missing-photos screens exist in prod, and only one is in scope.** The other
— reviewed, then bounced back for photos asked for on the call — is
`waitingForReview` + `rejected` + `missing_images`, and the proto **already
transcribes it faithfully** as `?scenario=rejected-missing-images`:
"Huomio! Tarvitsemme sinulta lisätietoja.", the red `Tietoja tarvitaan` pill, and
a danger `Notification` reading "Lataa kuvat jatkaaksesi". Do not merge the two.
That screen also carries a genuine prod quirk, reproduced: `rejected` +
`missingImages` falls through every branch of `WhatHappensNext`'s computed to
`allNextSteps.slice(1)`, so it shows a 4-step list that still says the listing is
under review.

**It has its own Scenario option, `photos-missing`** ("Photos missing — publish
refused", listed first as the earliest ending the funnel has). Without it the
state was reachable only by walking the funnel and skipping photos, or by
emptying `store.photos` by hand — so it would have been the one ending nobody
demoed. It is NOT a draft-status branch like the rest of that menu, which is why
it gets a group of its own rather than joining `Rejected`: prod refused to
publish, so there is no listing yet. Mechanically it rides the existing
fall-through — `renderForcedScenario` returns false for an id it does not know,
so `updateContent` reaches the organic branch, and the only additions are
`photosOk` being forced false for that id and `SCENARIO_DRAFT_STATUS` mapping it
to `open`. One renderer, both routes, so they cannot drift. Scenario picks the
state and the Variants row picks the arm, which is the documented split.

**The initiative is named for the surface, not the fix**, so later work on the end
of the funnel joins it rather than starting a page — Enhanced negotiations' batch
pattern. Its arm is declared unconditionally on `success.html` even though it only
bites on the photos-missing path, because that path is store state rather than a
`?scenario=` option; the switcher simply does nothing on the other endings.

**An audit of every `success.*` string went with it.** Invented, and NOT part of
this initiative: `emailToastTitle` / `emailToastView` (a proto-only device that
nudges a tester towards the email tool, like the bar) and `backToHome` (an
`aria-label` on the logo). Everything else on the page is prod's.

**Seller file upload** adds a documents section to the photos step — **PDF only**
as of 2026-09-03, the team's decision; Word and images were accepted while the
shape of the feature was open. Files are listed by filename with no thumbnails,
each linking to the file in a new tab. `accept=".pdf,application/pdf"`,
`FILE_TYPES` is one entry and `FILE_EXTS` one extension, the hint and `errType`
name one format, and **Seed car** loads two PDFs (`huoltokirja.pdf`,
`vahinkotarkastus.pdf`) rather than a PDF and a .docx. The extension fallback in
`fileTypeOk` stays — a browser can still hand over an empty mime type. `photos.html` gates the section on `html[data-files-arm="v1"]`, stamped in
`<head>` so control never paints it.

**Listing files on the ad-preview sheet is gated on `v1`** (2026-09-30). It
used to be unconditional, on the reasoning that there is nothing to A/B about
showing someone what they attached — but Seed car writes two PDFs in every
state, so control showed a block production cannot have. The sheet is now
prod's `CarDetailsCard`, and in `v1` a `Muut dokumentit` block follows its
two-column grid: filename links, a new tab each, no delete, no edit links. And
**the car card shows nothing** — prod has no file concept there.

The add control on the photos step is a **text link with a plus icon**, not a
filled button — a full-width blue block read as equally important as the
step's own "Jatka", more attention than an optional section should draw. The
hint and the size/count limits are one combined paragraph, not two, for the
same reason: the section should read as a footnote next to the photo sections
above it. The section sits INSIDE the photo-sections wrapper (not after it) so
it is spaced like every photo section (24px since 2026-12-08, prod's `mb-6`).

Each file row uses the paperclip icon prod already gives a draft's `open`
status (`DRAFT_ICON_PAPERCLIP`, prod's `ph-bold-paperclip`) rather than a
second document glyph, shows no file size, and deletes with the EXACT button a
photo thumbnail uses — a `bg-gray-100` square with a bold "+" rotated 45°,
prod's own `.remove-button` technique (`ImagePreview.vue`), not a redrawn SVG X
— one delete affordance and one "there is an attachment" icon across the step,
not component-specific ones.

**The whole photos step's baseline styling was brought in line with prod**
(`ImageUpload.vue`/`ImagePreview.vue`/`ImageSections.vue`) at the same time,
since the documents section needed an accurate foundation to sit on, not a
foundation that itself diverged from prod. Empty/placeholder cells:
`bg-gray-100 border rounded shadow-md` (prod's dummy-slot card), not the
proto's old `bg-slate-100`/`rounded-md`/custom drop-shadow. Uploaded photos:
`border-transparent` once accepted — prod drops the border rather than ringing
it, so the blue `ring-2 ring-av-blue` the proto used to add on upload is gone.
The outer dashed container is `border-2 border-dashed border-gray-500` (prod's
`ImageSections.vue` wrapper), not `border border-slate-400`. The "add more"
cell lost its own dashed box and centered outline plus — it is now styled
exactly like every other empty cell, with the same small top-right filled-black
plus icon the silhouette placeholders already used (prod's `.upload-button`
plus, corner-positioned), rather than a second, differently-drawn plus.

**A second pass matched tile proportions, spacing, and photo fill.** Tiles are
`aspect-[2/1]` sized from their own width, not a fixed `h-20` — prod's
`ImagePreview.vue` has no height utility at all, only `aspect-ratio-2/1`, so
every tile's height now follows its width the same way. Uploaded photos are
`object-contain`, not `object-cover`: prod shows the whole photo letterboxed
inside the gray card rather than cropping it to fill, and the tile's own
background is what shows in the letterboxed margins. Spacing: the outer
container is `p-4` and `.photo-grid` is `gap-4`, both landing on 16px — prod
gets that same 16px two ways (its own `p-2` wrapper plus each cell's own `p-2`,
stacked), which this reproduces as one padding/gap value each rather than
adding a real per-cell wrapper div, since nothing here depends on that
wrapper existing. **Delete button position:** prod's own `-top-2 -right-2`
button also carries `p-4` padding around a smaller inner box; the padding
pulls the *visible* square back in more than the negative offset pushes it
out, landing it ~8px inset from the corner — which is what both the prod and
proto screenshots actually show, not a button hanging off the edge. `top-2
right-2` on the single visible element reproduces that exact net position
directly, without also copying a hit-target padding this static prototype has
no touch-target reason to need.

**A tile-width mismatch broke wrapping.** The tile-width formula changed from
`calc(50% - 5px)` to `calc(50% - 8px)` when the gap grew from `gap-2.5` to
`gap-4` (see above), but that edit matched only the HTML `style="width:..."`
attribute form — `makeThumbnail`/`makeRestoredThumbnail` set their width via
`div.style.width = '...'` (a JS property assignment, different string shape),
so those two kept the old, now-too-wide value. Two tiles at the old width plus
the new 16px gap summed to just over 100%, which is enough for `flex-wrap` to
push the second tile onto its own line — and once one tile wraps, everything
after it cascades onto its own line too. Only visible once a row actually
contained one of the two dynamically-created tile types (an extra photo
beyond the required slots, or one restored from storage on reload) next to a
placeholder-slot or add-slot; a row of only static tiles never exposed it,
which is why it survived the earlier verification pass. Fixed by updating
both JS assignments to match.

Files never touch the photo rules: not counted toward the 5-photo minimum, never
completing or blocking the step, even when the file is an image.

**The byte unit is a translation key, not a string in the formatter.** Finnish
abbreviates megatavu/kilotavu as `Mt`/`kt`, so `files.unitMb`/`files.unitKb`
carry it per language and `fileLabel()` concatenates whichever is current. The
unit fills `{size}` in both `files.description` and `files.errSize` — the only
two places the seller reads the limit — so hardcoding `MB` would leak English
into Finnish copy there. `renderFiles` is already bound to `av:langchange`, so
the description re-renders with the right unit on a language switch. English
doc prose on the spec page still says "1 MB"; that is documentation, not copy.

**Upload failures reuse `ImageUpload.vue`'s model whole, because it already has
one.** Prod keeps a LIST of errors, one per failed file — `bg-red-300 p-4 mb-2
relative text-red-950`, filename semibold, its own close button, several at once,
persisting until dismissed rather than a toast — and four strings:
`images_step.filesize`, `.format_error`, `.timeout`, `.file_read_error`. Two
details are the substance of it: **format and corrupt are ONE message** ("ei ole
tuettu tai kuvatiedosto voi olla vioittunut"), and **`onerror` and `ontimeout`
share the `timeout` string**, so a dropped connection and a slow one read alike.
Corruption is caught by CONTENT: `getMimeType` reads the first 12 bytes and
matches magic numbers, so a renamed or damaged file fails on its signature, not
its extension. There is no retry, and the failed tile is dropped after 500 ms.

The documents section now does the same: per-file dismissible banners with prod's
classes, a `%PDF` signature check on an ArrayBuffer read before the data-URL read
that stores it, an empty-read check, and `files.errTimeout` added to translations
in prod's own wording. The 500 ms tile removal has no analogue — a document only
gets a row once it is stored. **The bar's "Upload errors" panel** raises each
state through the real renderer, since none of them can be produced on demand;
the corrupt case is also genuinely testable by renaming any non-PDF to `.pdf`.

Two proto-only mechanics worth knowing. The bytes are stored as data URLs in
`localStorage`, which is why the cap is 1 MB per file / 5 files — base64 inflates
by a third and the photo data URLs are already in there; production should allow
far more, and the spec carries that as an open question. And links are built as
**blob URLs at render time**, because Chrome refuses to open a `data:` URL as a
top-level document; they are revoked on re-render. Quota failures are caught and
shown as an error rather than swallowed by `setStore`, since a silently dropped
file looks uploaded until the next reload.

Shipped alongside it: the proto's Huoltokirja section used to accept
`application/pdf` with a "kuvia tai PDF-tiedostoja" hint, which prod's
image-only `ImageUpload.vue` never did. Both arms now use prod's exact accept
list, so the PDF capability belongs to v1 alone — and the hint line is gone
entirely, since prod's `ImageSections.vue` renders no description under a section
title (`photos.serviceBookHint` was deleted with it).

**Empty photo slots carry prod's hover copy.** `ImagePreview.vue` scales an
unaccepted slot (`hover:scale-102 transition hover:shadow-lg`) and puts
`t('tenderform.add_image')` on the upload button's `title`. Both are reproduced —
`photos.addImage` holds prod's exact "Lisää kuva" — plus one deliberate addition:
a `.slot-add-label` span that fades the same copy in on hover, because a native
tooltip is delayed and invisible on touch. It is hand-written CSS, not utilities,
since the label is injected by JS and the Play CDN only generates classes present
at first paint; `syncSlotTitles()` keeps both the title and the label in step with
the language. **All FI/EN copy for this initiative is a draft pending approval** — prod
has none, since the feature does not exist there.

### Initiative lifecycle

**The bar carries only arms that are or were in a test** (Jussi, 2026-12-11).
A test that is running keeps control and its tested variants on the bar; an
arm that was never tested comes off it, and a completed or dropped initiative
comes off entirely. Spec pages and VWO snippet files stay, so the spec's live
previews and build code still run; only the bar entry, the page code that drew
the arm and its links go. Initiatives that are still ideas, with no test yet
(Price guess, Hero theme, Seller file upload and the like), keep their arms.
Read Wingify (read only) to know what runs. The cleanup on that day removed
Asking price removal, Enhanced success page, Informed decision `v1`–`v5`, OP
routing `v3` and Seller protection `v2`; the git tag `proto-bar-before-cleanup`
has every one of them switchable.

1. **Live** — spec page status chip says *ready to build* / *in test*; the arms
   are switchable from the initiative's bar row.
2. **In production A/B test** — the arms are running against real sellers and the
   initiative is waiting on results and a decision. Chip says *running as an A/B
   test in production — awaiting results*. Nothing about the proto changes: the
   arms stay switchable and `control` stays the default, because a user test still
   has to start from one known state. What DOES change is what "production
   behaviour" means — prod is now serving several arms at once, so the bar's
   `— none —` option and the registry's `prodArm` both mean *the arm matching
   production's control*, not *what a given seller sees*. Say which when it
   matters. Do not delete anything at this stage; a losing arm is still needed to
   read the result against.

   **A test can be paused before any decision** (Similar cars, 2026-12-11).
   Nothing is deleted, `control` stays the default (it is what production shows
   while the test is off), and the initiative's row, section and spec say it
   is paused and when. Why a test stopped goes in private notes unless Jussi
   says it may be public.
3. **Promoted** — the winning arm becomes the only code. Delete the losing arms,
   the page's `initiatives` declaration AND the registry entry (the option group
   disappears, the param stops being read), plus any copy nothing renders any
   more. **Review/No review is the worked example** (2026-09-16): promoting it
   took out two arm readers, two `initiatives` declarations, the registry entry,
   the `data-rnr-arm` stamp and its CSS, the whole `nextSteps` namespace from
   `translations.js` — `price.html` was its only consumer — and one copy key that
   existed only to hold the arm's string. **One trap it exposed: the spec page's
   "Today" mock was rendering the removed copy through `data-i18n`, so deleting
   the namespace blanked it to em-dashes.** Copy a promotion deletes has to be
   INLINED into any spec-page mock that still shows it — the record outlives the
   product string.
4. **Completed** — the spec page stays, its chip changed to *completed — `<arm>`
   promoted, `<month year>`* with a line naming what shipped, and the row above
   moves to a **Completed initiatives** list here. The record survives; the
   switch does not.

**When an A/B test is decided, do all of this in one change** (Delivery distance,
2026-10-12, is the worked example for a tested initiative; Review/No review is
the one for a shipped one):

- **Tag first:** `git tag -a <slug>-arms` on the last commit that still has
  every arm switchable, and push the tag. The losing arms then come back with
  one checkout instead of an archaeology session. Name the tag on the spec page.
- **Promote** (stage 3): the winner is the page's only code, and the losing arms'
  markup, CSS, handlers, copy keys, `initiatives` declaration and registry entry
  go. A stale `autovex_proto_variant_<slug>` in someone's localStorage is
  harmless once the slug is unregistered — nothing reads it.
- **Turn the spec page into the record:** a **Result and decision** section
  first (the figure, the decision, what is not analysed yet, and the team's
  explanation **labelled as a hypothesis** until the analysis backs it), the
  status chip to completed, losing arms kept as static replicas marked
  *Retired* / *not chosen*, live arm links (`?<slug>=…`) removed, and any
  deleted copy key shown statically. Result figures DO go on the spec page:
  the team decided (2026-10-12) that a decided test's figures belong in the
  record, since the public `jussiav/proto` mirror will be removed after the
  migration. This does not extend to the fair-offer ratio, OKR targets or the
  benchmarking figures, which stay out.
- **Move the row** to Completed initiatives, and mark the VWO test concluded in
  the experiment table.
- **Re-check against the next prod dump** that contains the rollout — prod's
  build of the winner may differ from the proto's arm in copy or detail, and the
  proto follows prod from then on.

**The bar scrolls sideways.** It carries a dozen controls and a phone is 375px,
so `#proto-bar` is `overflow-x:auto` with `#proto-bar > *{flex:0 0 auto}` —
nothing shrinks, the row just runs off the edge and is swiped. The scrollbar is
hidden (`scrollbar-width:none` + the WebKit pseudo-element): at 30px tall it would
eat half the bar. `.pb-spacer` keeps `flex:1 1 auto` and still pushes **Go to**
right whenever the row fits.

**Below 620px it collapses to the chip.** Sideways scrolling keeps every control
reachable but a phone shows about two at a time, so under prod's own `sm`
breakpoint `#proto-bar` takes `.pb-mobile`: everything but the `Prototype` chip is
hidden, and tapping the chip adds `.is-open`, which turns the bar into a capped,
scrollable column with one full-width control per row. The chip carries
`role="button"`, a caret, and Enter/Space. Open state persists
(`autovex_proto_bar_open`) so switching scenario — which navigates — does not
close the bar the tester is working in, and the page keeps its 30px of padding
either way: the open bar overlays the page rather than reflowing it.

The layout is re-synced on the media query's `change` AND on `window.resize` —
the query's own event does not always arrive when the viewport is resized by
tooling rather than by a user, which leaves the bar stuck in its phone layout on
a desktop-width window. (The in-app browser pane resizes without dispatching
either, so dynamic resize cannot be verified there; the load-time path can.)

**Popovers had to become `position:fixed` for that to work.** An absolutely
positioned panel inside a horizontal scroller is clipped by it — setting
`overflow-x` makes the other axis compute as `auto` too — so the panel would have
been unreachable. Fixed escapes any ancestor's overflow (the bar sets no
transform), and `makePopover`'s `place()` sets `left` from the button's rect,
clamped 8px inside the viewport, on open and on every resize or bar scroll. That
clamp is also what keeps a 300px panel on screen when its button sits near the
right edge of a phone. It sets `bottom` from the button too, not from the bar:
once the bar opens into a column its rows sit at different heights, and a panel
pinned to the bar's top edge would cover the control that opened it.

## Hotjar rating survey — `success.html`

Added 2026-10-22 from a production screenshot. Prod embeds Hotjar's survey
into `<div id="hotjar-survey" />`, the LAST child of `Review.vue`, so it closes
the left column on every `waitingForReview` screen and nowhere else:

| Screen | Survey |
|---|---|
| in review, verified or not, every call timing | yes |
| rejected, either reason | yes |
| published (`Success.vue`), queued (`PublishQueue.vue`), photos missing (`Publish.vue`) | **no**, none of them has an anchor |

The anchor is unchanged since the 08-14 dump. The proto follows it with one
flag, `hotjar: true` on four `SUCCESS_SCENARIOS` entries, read by
`setHotjarSurvey()`; widening it is a one-word change per state. It shows in
every arm wherever its state has it, in test mode too (it is prod UI), and with
OP routing in review it sits BELOW the OP block, which the OP spec now says.

- **Static.** The copy ("Kuinka helppoa asiointisi oli?", "Ei kovin helppoa",
  "Hyvin helppoa", "Seuraava") and the survey's second step live in Hotjar, not
  in the codebase, so nothing is clickable and the copy stays Finnish in EN.
- **Not tokens.** `.hj-*` is hand-written CSS measured from the screenshot at
  1440px: 320×196 card, 6px radius, soft 36px shadow, system font, title
  16/20 black, five #848697 stars in 56px cells, labels 13px #464646, a
  disabled 90×32 "Seuraava" in #EFF1F3 / #A9ADB0, 46px below the block above.
- **One prod discrepancy, kept as the screenshot shows it.** `Review.vue`'s
  `onMounted` hack hides "Seuraava" (`button[kind]`) and clicks it when a star
  is chosen, so a seller would never see the button. The screenshot shows it,
  so the hack did not run there (Hotjar's markup may no longer match). Not
  verifiable from the dump.

## Vehicle info loading screen — `details.html`

Prod's `retrievingVehicleInfo` state, transcribed 2026-10-02:
`VehicleInfoRetrieval.vue` → `OFullscreenLoading` → `MAnimatedLoadingMessage`
→ `ALoadingAnimation`. Copy `tenderform.loading_screen.title` /
`.description` ("Haetaan autosi perustiedot" / "Muutama sekunti jäljellä");
**prod has no English for it**; the EN page shows a working translation
("Fetching your car's basic details" / "A few seconds left", added
2026-10-28 for the submit loader, which shares the second line).
`assets/car_loading.svg` (it carries its own CSS animation) and
`assets/logo-fi.svg` (`ABrandLogo`'s default, 108×22) are byte-identical
copies of prod's.

- **When prod shows it:** every new draft passes the state on its way from the
  front page to the equipment step. It stays up until
  `GET tender-request-drafts/{id}/vehicle-information` returns: the GT-X lookup,
  up to ~25 s under load. `RetrieveVehicleInformation` returns at once when
  the draft already has `make_id`/`model_id` (or lacks plate or mileage), so
  the screen then only flashes.
- **The proto holds a fixed 5 s**, and only on the front page's new-draft
  entry (`?plate=`). Huutokaupat routing's control reaches it up to and
  including 280 000 km (prod's bug), `v6` only under 280 000 km. Afterwards `plate`/`km` are dropped from the URL, so a reload
  resumes on the step, as prod's persisted machine state does. The step
  underneath is `inert` while the screen is up.
- **One deliberate divergence:** the logo links to the front page (Jussi's
  call). Prod's `ABrandLogo` on this screen is a plain image.
- **Not transcribed:** the same organism also covers prod's funnel while it
  restores form state from Redis (`!restoredState || syncingState` in
  `tenderRequestDraftForm/index.vue`) on every funnel load. That is a short
  flash, and the proto has no restore to wait for.

## Huutokaupat routing — `v6`, decided

Sellers of cars at or over 280 000 km get only the hero form's
`driven_more_than_max` error today. **The team chose `v6` on 2026-10-12 and it
ships as a VWO A/B test, most likely 99 % variant / 1 % control** (VWO cannot
allocate 100 % to one arm). `v1`–`v5` were deleted from the proto, the bar and
the spec the same day; their history is in git and their Figma frames stay in
Jussi's iteration column `7309:656`. The arm id stays `v6` so existing links and
the Figma frame names keep resolving; `index.html` clears a remembered retired
arm (`protoVariantSet`). The business case is in private notes, not in this
public repo.

**Prod's 280 000 bug, and control reproduces it.** `LandingPageForm.vue` shows
the error once the value is `>= maxMileage`, but its `submit()` ignores client
errors and posts; the server rule is `between:0,280000`, inclusive. So at
exactly 280 000 prod shows the error AND opens the funnel; only 280 001+ is
refused. Control now does exactly that (`kmValid` is `<= MAX_MILEAGE`, the
error still shows from 280 000). `v6` routes **280 000 and up** with no error,
which matches the copy's "alle 280 000 km". The funnel's first step and
`/hinta-arvio` show the same error and are out of scope (open question).

**The `v6` screen** (`#huutokaupat-content-v6` in `#huutokaupat-screen`):

- Shell is prod's `OFullscreenLoading` (`fixed inset-0 z-50 bg-white`, logo
  `p-4` on top, taken out of flow so the content centres on the viewport). Logo
  is prod's `logo-fi.svg` 108×22 and closes the sheet like the back link.
- First the offers page's red draft notification (`buildDraftNotifHtml` shell,
  rejected colours `border-2 border-red-400`, no CTA, no warning icon),
  rendered by `hkRenderNoticeV6`: the typed plate (`buildRegBadge`) top left,
  the typed mileage in a `UiBadge` `red` tag with the prohibit icon top right,
  then `huutokaupat.sorry` "Pahoittelut!" (`text-xl font-bold
  text-slate-800`) and `huutokaupat.limit` (prod's form error with "tällä
  hetkellä" and a full stop, its own key so `hero.mileageMaxError` stays prod's).
  With no typed values (the `#huutokaupat` deep link) only the apology and limit.
- Then `huutokaupat.title` "Suosittelemme Huutokaupat.comia" (the details
  step's `h1` classes), a checklist `check1`–`check3` (prod's `check-bold`,
  20px, slate-600, `px-2`; the second item names Huutokaupat.com so it is not
  read as AutoVex's offer), the full-width `h-14` button in Huutokaupat's
  `#142C10` with `assets/huutokaupat-logo-white.svg` and prod's `arrow-right`
  (accessible name `huutokaupat.cta`, sr-only), the back link, and the
  disclaimer in `text-xs`. **No automatic redirect, no countdown.**
- The button's target (2026-10-19, from Huutokaupat.com):
  `https://huutokaupat.com/sivu/myy-autosi?utm_source=autovex&utm_medium=referral&utm_campaign=kuhu-leadit`,
  same tab. The UTM parameters are their attribution, so keep the query string
  exactly as given. It replaced `kamppis.huutokaupat.com/yksityishenkilon-autohuutokauppa`.
- Back/logo close the sheet, clear `#huutokaupat` and focus the mileage field;
  a bfcache `pageshow` closes a sheet left open. Nothing is written to the store.
- `index.html?huutokaupat-routing=v6#huutokaupat` opens the sheet on load.
- Copy (`huutokaupat.*`, 9 keys) is Jussi's / the team's; English is a working
  translation.

**Prod precedent:** `steps/AutoRejectionInfo.vue` (deleted from prod in the 2026-11-20 snapshot; read it in `../prod/autovex-2026-11-11-dc54e9a95415`) is a Sweden-only screen for
unfit cars that recommends Blocket ("Beklagar!" + reasons). The apology wording
comes from it; it was never built for Finland. Sketched in Figma at `7339:54`.

**Figma:** file `sHQk3FUhEZM7EFbYaAcjxX`, page `Huutokaupat routing (AI
drafting)` `7311:5`. The decided design is `7341:126`
"✅ Desktop + mobile — Variant 6, offers notification (IN PROTO)" (notification
`7341:127`), first in `7309:656`, and is the only frame there that claims
`IN PROTO`. `7340:54` / `7338:1483` (v5) and `7328:54` / `7333:1385` (v4) were
renamed `◻︎ Superseded — … (not in proto)` on 2026-10-12.

**Two notes that outlive the variants:**

- **Button arrows are prod's `arrow-right` inline** (`viewBox 0 0 20 20`,
  `w-6 h-6`, `currentColor`) on the funnel's Jatka (`details.html`,
  `services.html`) and here. The Figma-exported `b20aa3f2…svg` was cropped to
  its glyph and drew ~40 % larger; do not reintroduce it.
- **The proto's plate badge on `details.html` is NOT prod's**
  `ARegistrationNumberBadge` (prod: 8px blue bar + `py-1 px-1.5` at 16px;
  proto: 6px border, `px-3 py-1.5`, `text-sm`). Not fixed, flagged to Jussi.
  The `v6` notification uses `buildRegBadge`, which matches prod.

## Similar cars — `v5`, test paused

Shows the seller the highest offers dealerships made on AutoVex for cars like
theirs, to anchor expectations to real offers. Started 2026-10-08.

- **Paused, 2026-12-11** (Timo, PM). The production A/B test is stopped; no
  result was read and no arm promoted. **Why it stopped and what is expected
  to change stay out of this repo** (Jussi); they are in private notes.
  - **The proto is unchanged:** `control` and `v5` stay switchable, and
    `control` (no list) is what production shows while the test is off. The
    spec page's status says paused. The mock lists are invented and say
    nothing about the real matching. Do not put the matching rules or any
    coverage figure in this repo.
- **Was live as a production A/B test from the 2026-12-09 build**, and `v5`
  transcribes production's build since 2026-12-10 (`OSimilarCarsTable`,
  `OSimilarCarsLoader`, the offers and decision pages' sections). Where the
  build differs from the design that was handed over, the proto follows the
  build and the spec says so:
  - **Offers page: one list per car, headed by its plate badge**, published
    cars first, then ads in review. The design had shared lists for cars of
    the same model and no plate. One white card (`p-5 sm:p-6`, `gap-10`)
    holds every list; the decision page's card is `p-5`, no shadow.
  - **Table:** an `h3` heading (Barlow via the element rule, `text-lg`
    slate-500, make and model bold slate-900), slate-200 rules under the
    headings and between bands, `pr-3` cells, fixed column widths and the
    year and mileage columns from 620px of the screen (was 520px of the
    block), the regular `calendar-dots` icon at 1em, "Näytä aiemmat" an
    `AButton` secondary. Production only lists one make and model, so the
    "Auto" column and Events' "Mixed models" option are gone (the code path
    for the parked cards stays).
  - **Submit loader:** production's full-screen loading screen, as after the
    front page's form: the car animation (an hourglass with reduced motion),
    "Ilmoitusta vastaanotetaan" in DM Sans medium 18/20px and the loading
    line; then the 80px check-circle in green-600 and "Ilmoitus
    vastaanotettu". The card is `rounded-2xl px-6 py-5`, lead 16px slate-600
    with a blue chart icon, the figure 24px bold. Same timing (10 s + 1.5 s);
    production skips the loader when the list takes over 2 s.
  - Production's eligibility matches the design: ads in review or awaiting
    verification, and cars live or ended with an offer still open.

- **The A/B test is control vs `v5`, and the prototype has only those two
  arms** (Jussi, 2026-11-27). The developers build it from their own
  technical plan (Chathura, Confluence): a server-side test assigned per
  seller, similar cars = same make and model, close in model year and
  mileage, sold cars first and competitive unsold auctions as the fallback.
  Coverage figures from that plan stay out of this repo.
  - `v1`–`v4` and `v6` are gone from `offers.html`, `decision.html` and
    `submit-loader.html`; old links and remembered arms open `v5`. The last
    commit with every arm is the git tag `similar-cars-arms` (local until
    pushed). `submit-loader.html` is the `v5` screen alone, and with fewer
    than `MIN_RESULTS` similar cars it goes straight to the success page,
    as the plan does. The photo cards stay in `similar-cars.js`: the spec
    draws them as an earlier iteration.
  - **Copy approved** (Jussi, 2026-11-27). "Ilmoitus" is fine for
    "myynti-ilmoitus" here; in a later terminology pass the contact step's
    "Lähetä ilmoitus" could become "Lähetä myynti-ilmoitus".
  - **The spec** describes the test (no change log), its three open
    questions (offers page layout, unsold and removed ads in the list, other
    tests on the decision page), and keeps the other variants collapsed at
    the bottom under **Earlier iterations**.
  - Everything below is the record of how the design got here; anything it
    says about `v1`–`v4` or `v6` being switchable no longer holds.

- **Decided direction (team, 2026-10-28): the table with highest offers, and
  `v5` on the submit loader.** Photo cards (`v2`) and accepted offers (`v3`)
  are **parked** for later; `v4` and `v6` stay switchable as the loader
  shapes not chosen. The bar's arm labels say so. Every table arm (`v1`,
  `v4`–`v6`) now follows the team's counts:
  - **Offers page:** each car's 3 newest, no "Näytä aiemmat"
    (`initial: 3, max: 3`).
  - **Decision page:** 3 first, "Näytä aiemmat" adds 5, at most 20
    (`initial: 3, max: 20`). The step of 5 is the component's default, not
    a team decision.
  - `SimilarCars.render` takes `opts.max` (the newest kept). The mock lists
    were lengthened (Amarok 16 same-model / 22 mixed, Corolla 16 / 21; the
    added cars ended 49–80 days ago) so the cap of 20 is reachable with
    Events → Market data → mixed.
  - The cards (parked) keep 5 + 5 everywhere.
  - **The spec page is the proposal, top to bottom** (2026-10-28, Jussi):
    the proposal (three surface cards + rules true everywhere), its open
    questions, one section per design (offers page, decision page, submit
    loader) with `?similar-cars=v5` links, then **What the build needs**
    (counts per surface, data per car, loader rules, built from, copy).
    Everything else sits in a muted **Other considerations** band at the
    bottom as collapsed `<details>`: photo cards, accepted offers, the other
    loader shapes, ideas for later and their copy. The card demos there are
    drawn on first open (they measure their own width). The loader is shown
    as a static 375px replica of both states (`.slr-*` CSS), not an iframe,
    because the real page seeds the store and moves on after 11.5 s.

- **One block, `similar-cars.js`, vanilla, no section heading of its own**, so
  the decision page or a funnel step can host it later with one script tag and
  `SimilarCars.render(el, { variant, groups })`. Offers page wraps it in its own
  `#section-similar` (ph-bold-chart-bar heading), under the seller's cars.
- **Decision page (Jussi, 2026-10-27):** `#section-similar`, same heading,
  between `#section-insights` ("Tarjouskilpailun tulos") and
  `#section-banner-bottom` ("Tarvitsetko apua?" + "Hylkää tarjouskilpailu").
  It sits before Informed decision's reference sections when those arms are
  on. **Only the decision's own car** (`req.make` / `req.model`), never the
  seller's other cars. All three arms, read the same way as offers
  (`SIMILAR_ARM`, `?similar=` world state in Events → Market data). Shown
  while `DECISION_OPEN` (price tiers, final offer, negotiation states,
  negotiation stopped) and there are offers; hidden on the warm-up screen
  until "Katso tulokset", and on accepted, rejected, no offers and expired.
  `renderSimilarCars` draws only when arm, data or car change, because
  `renderMain` runs after every action and `SimilarCars.render` resets
  "Näytä aiemmat". The table's white card lost its gray-200 border on every
  page (Jussi, 2026-10-27); it keeps Timer.vue's `shadow-sm`.
- **Submit loader, `submit-loader.html` (Jussi, 2026-10-27):** a faux-loading
  page between the contact step and the success page, modelled on the details
  step's vehicle-info screen (prod's `OFullscreenLoading`: plain logo, the
  `car_loading.svg` animation, a `role="heading"` DM Sans line), but as a
  scrolling page with the submitted car's similar cars below. Copy:
  `submitLoader.title` "Ilmoitusta vastaanotetaan" (Jussi's) +
  `loadingScreen.description` "Muutama sekunti jäljellä" (prod's; Jussi
  wrote "muutama sekunti vielä" meaning that line), then after `SL_WAIT_MS`
  5000 `submitLoader.done` "Ilmoitus vastaanotettu" (Claude's draft, because
  "Muutama sekunti jäljellä" beside a finished state would be false) and
  prod's "Jatka" button (`btn.continue`, the funnel's `h-14` Jatka) **in the
  same 56px slot** as the line, so the list does not move. An sr-only
  `role="status"` announces both states; focus is not moved.
  - **Routing:** `contact.html` sends the submit there only when the
    `similar-cars` arm is on and `FunnelGuard.photosComplete` (a publish
    refused for photos goes straight to the success page's refusal); the
    offers-return path and a review-edit save are untouched. The page's head
    script `location.replace`s to `success.html` in control or without
    photos, so a direct link cannot strand anyone.
  - **No way back:** "Jatka" is `location.replace('success.html')`, so back
    from success lands on the contact step, as before the loader existed.
    Verified: history length unchanged by the hop.
  - Auto-seeds a car (`CAR_PAGES` in `proto-mock.js`), declares the
    `similar-cars` arms and Market data in Events, and is in Go to as
    "Funnel · Submit loader (Similar cars)", which adds `?similar-cars=v5`
    when no arm is in force (Jussi could not reach the page: control sends it
    straight on, and the success page offers no Similar cars select). Go to
    also has "Funnel · Vehicle info loader", `details.html?plate=&km=` from
    the stored hero (as the front page form submits it). PAGES entries take
    `url` (builds the address) and `state` (a view of a page, never marked
    as the current page); options are indexed since two share
    `details.html`. **The logo links to the front page in every variant**
    (Jussi, 2026-10-28; it was a plain image, as prod's), like the
    vehicle-info screen's proto-only home link, labelled with the success
    page's `success.backToHome`. It is a `location.replace`, as "Jatka" is,
    so back from the front page lands on the contact step, never the loader.
  - **Open, for Jussi:** where "Jatka" sits (above the list now: visible
    without scrolling, but easy to skip the cars), the 5 s, and that the wait
    delays email verification for unverified sellers. On the spec under
    Open questions. Not in Figma.
  - **`v4`, this screen's own arm (Jussi, 2026-10-28), fourth shape; Jussi:
    "the best variant so far" for this screen:** the heading is the screen
    and the similar cars are decoration. Stamped in `<head>` as
    `html[data-sl-v4]`, so no first-paint flash. **No car animation**
    (`.sl-anim` hidden). From the top: `.sl-status-icon`, its own 56px row,
    holds prod's `ASpinner` (four ring segments on `lds-ring`, transcribed
    as `.sl-spinner`, 48px) while loading and `.sl-check` (56px,
    `ph-check-circle-bold`'s geometry as strokes: r 96, stroke 24, points
    88 136 112 160 168 104, drawn by stroke-dashoffset in green-600, the
    success intent's colour) once done; then the heading in the success
    page's h1 style (Barlow 700, 24/26, slate-900, hand-written CSS); then
    the shared slot, where "Jatka" replaces "Muutama sekunti jäljellä".
    `SL_WAIT_MS` 10000 (5000 in the other arms); the screen never moves on
    by itself. **Similar cars:** `#sl-deco`, `aria-hidden`, an origin at
    the middle of `main` with each `.sl-card` placed by `--x`/`--y`/`--r`
    per `nth-child`: 8 slots on desktop (beside, above and below the
    message), 6 between prod's `sm` and `lg` and 5 below `sm` (above and
    below; the outer ones run off the edge). Still, tilted 2-4°, grey
    (slate-100, 184px, no photo: "Korkein tarjous", amount, make + model,
    year · km in slate-400/500), latest first. Measured at 1440×900,
    1024×700, 992×700, 991×800, 900×600, 768×1024, 375×812 and 360×640:
    no card overlaps the message or another card, no scroll. The "Korkein
    tarjous" label stays so an amount cannot read as this seller's own
    valuation. **Shapes tried and dropped the same day:** a ticker line with
    a caption and a "Näet lisää vastaavia autoja…" note (key removed), a
    timed move to the success page, "Jatka" before the heading changed,
    the spinner inline after the heading, and two rows of cards drifting
    along the bottom (too many cars at once, and motion over 5 s). **Why
    (Jussi):** the heading, its change and the button matter most; the
    team will show 5-10 cars; a list invites reading, and a seller who then
    presses back from success leaves the funnel in prod. **On offers and
    decision `v4` renders the table** (one arm per initiative; the table is
    the priority). The only motion left is the spinner while nothing can be
    done, which WCAG 2.2.2 treats as essential.
  - **`v5`, the chosen loader (Jussi, 2026-10-28; revised the same day
    after the team's review):** `v4`'s heading-first top
    (`html[data-sl-headfirst]`, shared by both) without the cars. Under the
    loading line `#sl-teaser`: a slate-100 card with the chart-bar icon and
    `submitLoader.teaserLead` "Vastaavista autoista on tarjottu AutoVexissä
    keskimäärin" (Claude's draft from Jussi's suggestions; his "Lähin
    vastaava tarjous" names one car, not an average), then ONE figure: the
    mean `highest_offer` over the newest 20 (`SL_TEASER_MAX`, the decision
    page's cap), rounded to the nearest 100 € (Claude's call, so it reads as
    an average, not as one car's price). Mock: 25 900 € Amarok, 17 100 €
    Corolla. Fewer than `MIN_RESULTS` cars → no loader at all (since
    2026-11-27; the card alone was left out before). **Cut by the team:**
    the range ("19 800–31 200 €"), its period ("Viimeisen kuukauden aikana")
    and the note under the card ("Näet vastaavat autot ja niiden
    tarjoukset, kun ilmoituksesi on valmis.", `teaserNote`, removed). No
    button (`#sl-continue` is `display:none`, the slot shrinks to the line).
    At 10 s the done state (check, "Ilmoitus vastaanotettu"), then
    `location.replace('success.html')` after `SL_V5_LEAVE_MS` 1500, so it
    **moves on by itself** (Jussi's call for this arm, unlike `v4`).
    **Open:** mean or median ("keskimäärin" describes a mean; a median wants
    other words), and the lead says "tarjottu" while the figure is the
    highest offers only. **Purpose (Jussi):** tease the data the seller will
    have access to, which may also make finishing the process more
    worthwhile. On offers and decision `v5` renders the table.
  - **`v6`, the cars along the bottom (Jussi, 2026-10-28), third pass:**
    the heading-first top without the loading line (`#sl-desc` hidden;
    status announces the heading only) and with "Jatka" **directly under
    the heading** (the slot in its DOM place, 16px below). A body line
    ("Näet kaikki vastaavat autot…") was tried and removed, key gone.
    `#sl-browse` sits **outside `.sl-head`, after it in `main`**, so the
    head centres in the space above and the carousel sits at the bottom of
    the view, to keep the cars visually secondary (Jussi). It has an `h2`
    "Vastaavien autojen tarjouksia" in `Section.vue`'s title style (Barlow
    700, 20/24, blue-900, the 20px blue-500 chart icon) so the offers read
    as other cars' and not the seller's, then a track of slate-100 cards
    between two UiButton secondary md icon arrows (40px) and the count.
    **Cards per view** from `--per` on `.sl-viewport`: 1, 2 from prod's
    `sm` (620), 3 from `lg` (992), 4 from `xl` (1200); card width
    `(100% − (per−1)·16px)/per`, the track moved by `--i` steps of
    `(100% + 16px)/per` with a 0.3 s transform transition (none with
    reduced motion). Arrows and a 40px pointer swipe move one card, disabled
    at the ends; the count reads "1 / 10" or "1–4 / 10"; `resize` re-reads
    `--per` and clamps. The card, left-aligned: recency label with the
    calendar icon, make + model (14px bold), `model_specification`, year ·
    km, then "Korkein tarjous" and the amount (20px bold); secondary text
    slate-600. The cards are a `ul`, so a screen reader reads them all.
    **Below 360px wide** the viewport takes the full width and the arrows go
    under it, either side of the count; those rules sit after the base ones
    on purpose (placed first they lost on source order). At `SL_WAIT_MS`
    5000 the done state and "Jatka", **no automatic move**. Below 600px of
    height: icon 40px, gaps 12. Measured with no scroll and nothing clipped
    at 1440×900 (4 cards), 1024×700 (3), 768×1024 (2), 375×812, 375×667,
    360×640 and 320×568 (1). An earlier pass kept one card mid-screen with
    the button under it, sliding with Web Animations; replaced by this. On
    offers and decision `v6` renders the table.
- **One list per make + model of the seller's cars** (Jussi, 2026-10-08): two
  cars of the same model share one list, under the first (the component
  collapses them). Each opens with "Volkswagen Amarok · vuosimallit 2018–2020"
  (the seller's car + the list's year range). **No plate badge** — tried and
  removed: the plate is the seller's own car, so beside "similar cars" it reads
  as if the list were about that exact car. Then its rows or cards and its
  own "Näytä aiemmat". **No intro sentence and no caveat line** — Jussi removed
  both ("Jokainen auto on yksilö…" with its info icon went 2026-10-08); the
  section heading says what the lists are.
- **Which cars get a list (Jussi's rule):** a draft in review, or a published
  car whose auction is live, ended with offers waiting, or negotiating. Not an
  unfinished draft (details not final, so similar cars cannot be matched) and
  not accepted / completed / all rejected (no second-guessing the decision).
  Nothing before review. Order follows the page: drafts in review, then
  published.
- **Latest first, in recency bands** (Jussi, 2026-10-27). The component sorts
  each list by `ended_at` (ISO, when the car's auction ended; it replaced the
  mock's `ended_days_ago`) whatever order the host passes, then splits the
  shown cars into `recent7` "Viimeisen 7 päivän aikana" (≤7 days),
  `recent30` "Viimeisen kuukauden aikana" (8–30) and `older` "Yli kuukausi
  sitten", whole days back from today. **Rolling days, never "this week" /
  "this month"** (Jussi): a calendar band is empty early in a week or month.
  Empty bands are dropped. Copy is Claude's draft; the 7/30 edges
  are Claude's reading of Jussi's "Within 7 days / Within 1 month / More than
  1 month, or similar". Same edges for `v3`: it reads
  the auction end, not the acceptance.
  - **Band label = grey caption + calendar icon** (third pass, same day).
    The first pass drew the auth "tai" divider (label + line); Jussi dropped
    the line. The second drew UiBadge-shaped tags faded blue → blue outline
    → grey; Jussi: too heavy, it outweighed the cars. Now one style for
    every band: 12px medium **slate-600** (slate-500 is 4.35:1 on the offers
    page's blue-50, under AA), prod's `ph-bold-calendar-dots` at 14px, no
    fill, border, underline or blue, so it cannot read as a link or button.
    No colour coding.
  - **Table** (Jussi's Figma edit of iteration 2, 2026-10-27): one
    `<tbody>` per band, the label in a `th scope="rowgroup"` (16px above,
    4px below; 12px above the first). **Rows carry no rules**; a gray-300
    rule sits only above each band label: the thead's `border-b` for the
    first, `tbody + tbody` th `border-top` for the rest.
  - **Cards** (same edit): bands sit side by side in the strip
    (`.sc-band`), 16px apart like the cards, each label 6px above its first
    card. **No bracket**: Jussi removed it in Figma, which accepts the
    earlier concern that the label alone may read as belonging to the card
    below it (a vertical rule, a 32px gap and the bracket were all tried).
    The label is `position:sticky; left:0`, so the band of the card at the
    strip's left edge stays named while a long band scrolls by. Each band's
    cards are their own `role="list"` labelled by the band; the load-more
    tile joins the last band. Cards stay level across bands (311 v2, 331
    v3).
  - **Table first, cards later** (Jussi, 2026-10-27): the table is the
    likely way forward and the cards a future alternative. Both stay
    switchable in the proto. **When the spec moves from design to
    development**, split it: the table as the priority choice, the cards
    as a future alternative.
  - **Load more reads "Näytä aiemmat"** ("Show earlier", `loadEarlier`,
    draft; Jussi's first idea was "Näytä vanhemmat"). Latest first means
    every press adds the same age or older. Not "vanhemmat": in a car list
    it reads as older model years, beside a Vuosimalli column, and it is
    also the word for parents. Prod's "Näytä lisää" (`loadMore`) is gone
    from `translations.js`.
  - **The in-app browser pane does not animate smooth scrolling** (nor fire
    scroll events reliably): test arrow paging with the scroll call stubbed
    to instant.
- **`v1` table:** make + model not repeated in rows when every row shares them;
  when they differ the first column becomes "Auto" and each row leads with
  make + model. Below 520px of the BLOCK's width (container query) year and
  mileage fold into a grey line under the specification.
- **`v2` photo cards:** prod's `OProductCard` + `OProductCardMedia` used
  UNCHANGED through their slots (Jussi's call: reuse the component if it can be
  done without giving the buyer side a new case to support). It is the generic
  design-system organism, in Storybook, not deprecated; its two consumers are
  both wrappers named `CarListingCard` (B2B seller offers landing; dealership
  `MyUnfinishedTasks`) that carry the state/slot-registry logic. This block uses
  the organism, never the wrappers. **Price = the product card's own
  `#footer` slot** (`mt-auto pt-4`): lowest in the white area, label
  "Korkein tarjous" 14px medium slate-600 left, amount 20px bold slate-900
  right. Prominent on the cards, Jussi's ask (not needed in the table). Two
  earlier placements, both rejected: `ListingCardBiddingInfo`'s row in
  `#header` (weak), then the buyer marketplace `teasers/Teaser.vue` price
  sticker on the photo's top-left (`#media-top-start`) — our 260px photos are
  much smaller than the buyer side's, so the sticker hid too much of them.
  **Keep the price off the photo.** Title/subtitle props, `#status` = CarCard's year/km pills. 260px cards
  in a scroll-snap row; arrows beside the seller's-car line from 520px **page
  TWO cards per press** (capped at what is visible) — one at a time meant too
  many presses. **The photo is the
  front three-quarter shot**, the funnel's first photo slot; the side profiles
  were dropped from the mock pool. Jussi will supply real photos later; do not
  generate any. Plates are blurred by a proto overlay (`plate_box`); production
  must blur server-side.
- **Card typography is much smaller than OProductCard's defaults, on purpose**
  (Jussi, 2026-10-08, then smaller again 2026-10-09): title **14/20 bold** on
  ONE line (ellipsis + `title` attribute past ~28 characters), specification
  **12/16 medium** clamped to two lines, 4px title→spec, 10px spec→pills. Set
  in `.sc-title`/`.sc-spec`/`.sc-pills`, since the content slot is ours.
  Probed on a 260px card (210px of text): at 16px "Land Rover Range Rover
  Sport", "Volkswagen Caddy Maxi Life" and "Mercedes-Benz GLC-sarja Coupé" were
  cut; at 14px only the last (29 characters) is. Card height with one-line
  specs: v2 311px, v3 331px (361 → 319 → 311 over three passes).
- **Figma:** file `sHQk3FUhEZM7EFbYaAcjxX`, page `Similar cars (AI drafting)`
  `7334:5`, wrapper `7335:5`. Local component **`Similar car card` `7335:9`**
  (TEXT props Title / Specification / Year / Mileage / Highest offer, BOOLEAN
  Plate blur; photo swapped via the Photo layer's image fill). Frames:
  `7336:203` v1 table desktop, `7336:329` v1 table mobile (mixed models),
  `7335:30` v2 cards desktop (two lists), `7335:218` v2 cards mobile. Cards
  at 311px, title 14/20, spec 12/16 since 2026-10-09. **v3 is not in Figma.**
  Hand-built editable layers, DM Sans + Barlow, mock photos uploaded as image
  fills (hashes `67e4999c…` Corolla, `977b9648…` EQC, `31c062c5…` Focus).
  Keep in step with the proto by hand; the `✅ … — IN PROTO` names claim it.
  **Iteration 2, recency bands (2026-10-27)**: section `7388:200` at the
  bottom of the wrapper, with notes `7388:202`. Table desktop `7388:204`,
  table mobile `7388:350`, cards desktop `7388:415`, cards mobile `7388:635`,
  all `✅ … recency bands — IN PROTO`, cloned from iteration 1 and changed:
  label rows in the tables, cards grouped into `Band —` frames (label +
  `Bracket` frame, 1px slate-400 stroke on top/left/right, 4px top radii) and
  "Näytä aiemmat". The four iteration-1 frames are renamed `◻︎ Superseded —
  … (not in proto)`. **Jussi then edited the two desktop frames**, and the
  proto follows them: row rules removed except the one ending each band,
  brackets removed from the cards. The mobile frames were not edited: cards
  mobile `7388:635` still draws both brackets, and table mobile `7388:350`
  has its second-band rule as an extra 17px spacer (`7389:7067`, 16px more
  air than desktop). The Notes text still describes the brackets. Sticky
  labels and the cards' "Näytä aiemmat" tile are not drawn (the strip is
  clipped at 5 cards).
  **Proposal, Variant 5 (2026-10-28)**: the wrapper now reads Intro →
  `✅ Proposal — Variant 5 (2026-10-28)` `7395:320` → `Other
  considerations — not in this proposal` `7396:395` (muted #EEF0F3 block;
  the wrapper hugs its width, 1463). Proposal frames, all `✅ … — IN PROTO
  (v5)`: offers page desktop `7395:326` and mobile `7395:402` (3 newest, no
  load-more), decision page desktop `7395:470` and mobile `7395:546` (3 +
  "Näytä aiemmat"), cloned from iteration 2's tables and trimmed; submit
  loader mobile receiving `7396:320`, mobile received `7396:345` (loading
  line at opacity 0 so nothing moves) and desktop 1024 receiving
  `7396:371`, hand-built (logo from `assets/logo-fi.svg`, a static arc for
  prod's spinner, the check-circle in green-600, the card's lead split over
  two lines on the phone). The mobile tables put row 3 (5 days old) in the
  7-day band, as the proto does; iteration 2's mobile frame had it in the
  month band. Other considerations holds the `Component` frame, iteration
  1's `v1 — Table` and `v2 — Photo cards`, and iteration 2 `7388:200`,
  whose tables are renamed `◻︎ Superseded — …` and cards `◻︎ Parked — …
  (in proto as v2, not in the proposal)`. The other loader shapes are not
  drawn.
- **Cleared 2026-10-09 by Legal, Marketing and Ops** (Jussi): consumer sellers'
  own car photos may be shown with the plate blurred, and the ACCEPTED offer
  may be shown. The privacy question is closed.
- **`v3` (2026-10-09) = `v2`'s cards with the accepted offer**: section heading
  `similarCars.titleAccepted` "Vastaavia autoja" (draft; set from
  `renderSimilarCars`, which swaps the h2's `data-i18n`), card label
  `acceptedOffer` "Hyväksytty tarjous" (prod's `app.offer_accepted_text_to_seller`),
  figure from `accepted_offer` via the component's `price: 'accepted'`. The
  label sits ABOVE the amount (`flex-col`): beside a 20px amount it needs
  ~218px of the 212 a 260px card has, so it wrapped on some cards. Card 20px
  taller than v2's. Mock `accepted_offer` equals
  `highest_offer`; figures are invented either way.
- **World state:** `?similar=same|mixed|few|none` from the bar's **Similar cars
  data** panel ("mixed" = other models inside each list, NOT several seller
  cars). Several seller cars are **Scenarios** under **Several cars**:
  `multi-car-review` (two in review), `multi-car-same-model` (two Amaroks or
  Corollas in review, one list), `multi-car-live` (live auction +
  in-review draft + unfinished draft) and `multi-car-sold` (accepted +
  in-review draft).
- **The offers page now renders one notification per draft**, as prod's
  `updates/main.vue` does: every in-review draft before the request's own
  notification, every open and rejected draft after it. It used to show only
  `drafts[0]`, and no draft notification at all once a published car existed.
- **Mock data:** the second car in the Several-cars scenarios is whichever
  dataset the funnel car is not (VW Amarok / Toyota Corolla). Figures are
  invented.
- **Copy:** `similarCars.*` in `translations.js`. `colSpec`, `colYear`,
  `colKm`, `highestOffer` are prod; title, years, colCar, prev/next,
  loadEarlier and the recency labels are draft. Prod has no English for any of them.

## AutoVex exclusive — `v2`

Started 2026-10-14 as a painted-door test: does a seller hold off selling or
listing the car elsewhere until the AutoVex auction ends, in exchange for free
extra visibility? Nothing checks the answer. **No longer a painted door**
(Jussi, 2026-12-07): the buyer side (the "Vain AutoVexissä" tag) is its own
design ticket, handed over from business-proto, and **ships at the same time
as this seller side**, so the promised visibility is delivered. Legal is not
a concern; the team presents it to stakeholders before deploying.
**Both sides aligned (Jussi, 2026-12-11)**, after a developer read the seller
spec's silence on the buyer side as descoping it: the seller spec now names
the buyer side (summary, change log row 3) and carries a **shared data
contract** (`#contract`), word for word the one in the buyer spec (section
11.1): the yes/no answer is saved with the ad, the buyer resources carry
`is_exclusive` (a proposal), and the tag shows **only while the auction runs**
(status active and `is_expired` false), not in Odottavat after the end,
Keskeneräiset tehtäväni, Hylätyt or Toteutuneet. The tag is the whole of the
extra visibility; no ranking, filter or highlight. The seller spec links
nothing in the private Business repo; the buyer spec links the seller spec.
The buyer hand-over is the Business prototype's `autovex-exclusive-2026-12-11`. **`v2` is the chosen direction (2026-10-19); `v1` and `v3` were
concluded no-go and deleted from the proto and the spec** with every
exploration that led to `v2` (git history before 2026-10-19 has them). The arm
id stays `v2` so existing links keep resolving; a remembered `v1`/`v3` is
cleared on load.

- **Contact step** (`contact.html`, `#exclusive-choice`): a required yes/no
  between the email field and `#contact-consents`, so logged-in sellers see it
  too. Group-legend heading "Haluatko autollesi ilmaista lisänäkyvyyttä?" with
  a red asterisk. Two real radio cards (funnel radio-card style, Barlow semibold
  as prod's `Chip.vue`,
  selected state by `.vis-option:has()` CSS), neither preselected:
  - yes, first: "Kyllä, haluan ilmaista lisänäkyvyyttä" with the lime
    "Suosittelemme" tag inside the card at the right end of the label's first
    line (`flex items-start justify-between`, tag `flex-shrink-0`); desc
    "Vastineeksi sitoudun siihen, etten myy autoani enkä ilmoita sitä myyntiin
    muualla ennen AutoVexin tarjouskilpailun päättymistä (noin 5 arkipäivää).
    Lisänäkyvyys voi nostaa tarjouksia."
  - no: "En halua ilmaista lisänäkyvyyttä" / "Ilmoitukseni näkyy
    autoliikkeille tavalliseen tapaan."
  Missing choice → "Pakollinen tieto" under the options (`FieldErrors.group`,
  prod's Chips error; it was the proto-only "Valinta vaaditaan."). State
  `contact.autovexVisibility` = `exclusive` | `standard`, restored on revisit.
  Copy `contact.visibility*` + `contact.exclusiveBadge`, **approved by Jussi
  2026-12-07** (may change as usual); English is a working translation.
- **Decision page** (`decision.html`, `AE_YES` = arm `v2` + saved answer, or
  `?exclusive=yes|no`, or Seed car's AutoVex exclusive row): yes-sellers are
  thanked inside the existing copy, no new element. Warm-up, prod's
  offers-waiting card only: "Kiitos sitoutumisestasi!" / "Koska pidit autosi
  myynnissä vain AutoVexissä tarjouskilpailun ajan, annoimme ilmoituksellesi
  ilmaista lisänäkyvyyttä. Tavoitit satojen autoliikkeiden verkoston." Hero,
  only while it is `HERO_OFFERS_PENDING`: heading unchanged, the WHOLE body
  replaced (`AE_HERO_DESC`): "Ilmoituksesi sai lisänäkyvyyttä, koska pidit
  autosi myynnissä vain AutoVexissä. Kun hyväksyt tarjouksen, autoliike ottaa
  sinuun yhteyttä. Sovitte yhdessä auton luovutuksesta, aikataulusta,
  kauppasopimuksesta ja maksusta." Any other hero replaces it, which is
  intended. EN glosses in `decision-i18n.js`. **Since the 2026-12-09 build
  every seller gets the last two sentences** (prod's
  `auction_hero.offers_pending_action.text`), so the change now adds only the
  first sentence; control and the spec follow. The hero was briefly taken out
  of scope the same day and then put back into the test.
  **The thanks names the commitment, not the wait** (Timo, 2026-12-07): the
  visibility is given because the seller kept the car on sale only in AutoVex,
  not for waiting until the auction ended. The warm-up is his example with
  "AutoVexillä" corrected to "AutoVexissä" (the brand's form, as the buyer
  tag "Vain AutoVexissä"); the hero's first sentence is Claude's, following
  it. "Kiitos sitoutumisestasi!" names the commitment after the ask, which the
  copy guidelines avoid; Jussi kept it (2026-12-07), so do not reword it to
  the guideline's thanks form.
- **Period:** submit → auction end, "noin 5 arkipäivää" as the starting
  figure, tested in a follow-up A/B. Customer-service contacts about the
  commitment are followed and the copy iterated on them.
- **Spec page** is variant 2 only: summary, change log (1 contact step,
  2 warm-up and hero), what to read. **No open questions** (all closed
  2026-12-07, so the section is gone): undelivered visibility (buyer side
  ships with it), legal, both decision-page touches (both stay), option order
  (**fixed, yes first, the same for every seller, never randomised**), 36 h vs
  about 5 business days (not a concern). "Period starts at submit" moved under
  the yes rate in What to read.
- **Not done:** the five funnel pages' `case 'contact'` completeness check
  ignores the choice.
- **Figma:** file `sHQk3FUhEZM7EFbYaAcjxX`, page `AutoVex exclusive (AI
  drafting)` `7363:5`. Components frame `7363:6`: `Visibility option`
  `7363:26` (State=default/selected; props Label, Description, Show tag) and
  `Visibility question` `7363:27` (legend + yes/no). Iteration 1 = wrapper
  `7363:48` "✅ Variant 2 — … (IN PROTO)": desktop contact step `7363:51`
  (nothing selected), mobile `7363:203` (yes selected), decision column
  `7363:299` (warm-up, hero desktop + mobile; the hero frames show the old
  one-sentence lead, not the 2026-12-07 body), notes. Contact screens are
  clones of the funnel page's `4570:18700` / `4570:18802` with the submit set
  to prod's "Lähetä ilmoitus"; the mobile clone keeps that page's older title
  "Miten voimme tavoittaa sinut?". Keep every pushed iteration; rename a
  replaced one `◻︎ Superseded — … (not in proto)`.

## Informed ad creation — `v1`

Started 2026-10-15 from the Hotjar funnel feedback: sellers would have liked to
know before starting what the ad asks for, photos above all. The service book is
our addition (sellers do not mention it; paper-book photos strengthen a listing).

- **Likely ships as a front-end VWO A/B test** (Jussi, 2026-10-15), to measure
  before devs build it. Keep its scope to what VWO can inject on the details step.
- **Where:** `details.html`, `#ad-prep`, directly under `details.subtitle`.
  Hidden in control by `html[data-informed-ad-arm]`, stamped in `<head>`.
- **Shape:** prod's `ContextHelp`, the same component as the photos step's
  photo tips (below), with prod's `ph-info` icon instead of `ph-camera`.
  Trigger "Mitä ilmoitukseen tarvitaan?", heading "Voit aloittaa heti", a lead,
  then two items: **Kuvat** (5 minimum, which ones) and **Huoltotiedot** (last
  service, repairs, and the paper service book's entries). Closed it costs one
  line; open ~360px desktop / ~420px at 375px.
- **Copy:** `adPrep.*` in `translations.js`, Claude's draft, and deliberately
  NOT the photo tips' copy (Jussi, 2026-10-15): the tips are photos only, this
  panel covers the whole ad. Shared component, separate wording. Every fact is
  prod's (5-photo minimum, draft saved per `skip_modal`, the service step's
  questions).
- **Icon:** `ContextHelp`'s own fallback trigger names `info-circle`, which is
  not in prod's sprite, so the variant uses `ph-info`.
- **The spec page is a build brief for an AI tool** (2026-10-15, Jussi): a dev
  or PM hands it to Claude Code to build the VWO test, so it carries only what
  to build: scope, a preview that RUNS the build snippet, where it goes in
  prod's DOM, copy, the snippet itself, tracking, a "Do not" list and
  acceptance criteria. No why, no change log, no open questions, no ideas, and
  no alternatives, since any of them can steer the build. Prod hooks it relies
  on: `img.equipment-info-image` (only the C2B details step renders it),
  `h2[data-testid="page-title"]`'s wrapper as the insertion point (that testid
  is on every step), URL `/tarjouspyynto` excluding `-b2b`, Finnish only (prod
  has no English for `equipment_info`). Ids/hooks in the snippet are `av-*`.
  **Re-generate the snippet when the copy changes**: it inlines `adPrep.*`.
- **Parked ideas (not on the spec on purpose):** the same panel on the front
  page for sellers not ready to start; an EV battery report item once
  documents can be attached.

### Photo tips on the photos step = prod's `ContextHelp` (2026-10-15)

The proto had an invented "Vinkkimme parhaisiin kuviin" bottom-sheet modal with
eight sections of proto-only copy. Prod (`ImageSections.vue`) renders
`ContextHelp`: a `UiButton variant="link"` with `ph-camera` (14px, blue-600),
folding out inline an `OContainer` `default-filled` md (`!bg-slate-50
border-slate-200 p-4 space-y-3 rounded-2xl`) with a `MContainerHeader` title
(`images_step.tips.good_photos_get_better_offers`, AHeading md = text-base
semibold, Barlow via the h2 element rule, `truncate`), a ✕, a `text-sm
text-gray-700` body (exterior + interior tips, bold title per item), and a
neutral `UiButton` "Sulje" (`form.generic.close`) with a trailing `x`. 300ms
max-height + opacity accordion. All of that is now `photos.html`'s control.
`photos.tips*` holds prod's copy only (EN is a working translation, prod has
none); the old keys and the modal are gone.

**`context-help.js` is the shared driver**, markup lives in each page so
`data-i18n` reaches it: `[data-context-help]` with `[data-ch-trigger]`,
`[data-ch-panel]` (a `<dialog open hidden>`, prod's inline dialog) and any
`[data-ch-close]`. The accordion CSS is injected by the script, not utilities.
Closing via ✕/Sulje returns focus to the trigger (proto addition, invisible).

**The subtitle is prod's too** (2026-10-15): `images_step.description`, "Lisää
vielä kuvat auton eri puolilta, sisätiloista, renkaista ja huoltokirjasta." The
proto's own line ("Viisi selkeää, puhelimella otettua kuvaa riittää hyvin.") read
better, but changing it is out of scope (Jussi). The skip placement that was
kept here as a divergence went on 2026-12-08 (next section).

### Photos step control = prod's `ImageSections.vue` (2026-12-08)

Matched to prod (snapshot 2026-12-03) before the mandatory service book photos
test, so the test's design starts from what production really shows (Jussi:
control must be exactly prod). What changed in `photos.html`:

- **Six equal sections, no grouping.** The invented "Valinnaiset lisäkuvat"
  heading and the red `*` on Ulkopuoli and Sisätilat are gone; each section is
  prod's `fieldset` + `legend` (`text-base font-medium`), 24px apart.
- **Example images are prod's** (`resources/assets/img/tenderrequest`), in
  `assets/edit-placeholders/` with the edit modal's: exterior 4, interior,
  service book, tyres and damage 2 each, windscreen 1 plus an empty slot. The
  service book's second image is a document for a digital book.
- **Service book hint** "Lisää kuvat jokaisesta sivusta." only for a paper book
  or both; damage hint at prod's `text-sm`; windscreen section titled
  "Tuulilasin vauriot" (the old `Tuulilasi` key had overridden the markup).
- **"Lisään kuvat myöhemmin"** is prod's neutral link above the sections, always
  shown (it was a button under Jatka, hidden at 5 photos, and its key read
  "Ohita kuvat").
- **Jatka runs prod's `handleSubmit`:** none → skip modal; under 5 → "Kuvia
  puuttuu" (can continue); over 50 → "Liian monta kuvaa"; then "Lisäsitkö…?"
  (`ImageConfirmationModal`, four copy versions by which of exterior, interior,
  service book and tyres is empty) — **only when the draft had no saved photos
  when the step opened** (`HAD_IMAGES_ON_LOAD`, prod's `hasImages`), so a
  returning seller never sees it. The proto used to block Jatka until exterior,
  interior and 5 photos were in; prod has no section rule.
- **One modal shell** (`#photo-modal`), prod's shared markup with the legacy
  `Button`; copy `photos.skipModal*`, `notEnough*`, `tooMany*`, `confirm*`.
  The old skip modal's copy ("Ilmoituksesi lähetetään ilman kuvia") was
  invented and untrue.
- **Photos count as complete at 5 in total**, prod's publish rule. The five
  steps' `isComplete` and `proto-mock.js` count it themselves; the publish
  check (`success.html`, `submit-loader.html`, `contact.html`, `funnel-guard.js`)
  reads `photo-rules.js`, which adds Mandatory service book photos' rule in
  `v2`.
- **The cream column holds prod's `QRCodeBox`** ("Lataa kuvat puhelimeltasi")
  from 992px and is hidden below it, as prod's sidebar is on this step. The
  proto's own email-link row is gone; a click on the QR still opens the
  proto's phone frame (`mobile-upload-widget.js`). **Since the 2026-12-09
  build the QR opens a draft that has an owner only after a login**: the
  phone gets the login page and comes back to the draft afterwards
  (`TenderRequestDraftController::edit`); a guest's draft opens straight
  away. The proto treats a logged-in seller's draft as owned, so the frame
  opens `login.html?intended=photos.html?mode=mobile…`; `login.html` honours
  `intended` (prod's `url.intended`, prototype pages only) and then skips its
  logged-in bounce, since the frame shares this browser's storage.
- **Services step:** the last Huoltohistoria answer is prod's "Ei tiedossa"
  (was "Ei huoltokirjaa"), and Huoltokirjan tyyppi is optional, as in prod.

Not reproduced: the legacy unified field for drafts whose photos have no
section prefix, upload-in-progress disabling, and drag-to-reorder.

## OP routing — `v4` running, `v5` from 1.1.2027, `v8` if a new test is built

**`v8` (2026-12-22) replaces `v6` as the design to build, if it gets built**
(Jussi). Feedback on `v6`: OP's logo and the offer should be visible to
everyone without a click. Not approved yet. `v5` still goes live on 1.1.2027
as planned. Built in `vwo/op-routing-v8.js`, same placements and links as
`v6`; one event, `opPerkOfferClicked`.

- **A dashed coupon** (idea: the reward cards on kotipizza.fi): a full-width
  AutoVex blue bar "AutoVex-etu" over the top edge; left the heading "Uudelle
  autollesi vakuutus −20 %" and the button "Tutustu", centred
  vertically; right the logo on slate-100. Blue is AutoVex's perk, orange OP.
- **The button** is AButton primary lg in OP's `#EE5A00` with a semibold label
  (production's has no weight). White on it is 3.4:1, open on the spec.
- **The label must stay short:** "Katso vakuutustarjous" did not fit beside
  the logo on a phone and broke the two columns.
- **Layout by container queries**, the coupon's own width, not the page: from
  520px the disclaimer is inside, between the heading and the button; below
  that it is under the coupon. The markup holds both copies, one displayed.
- **Tried and dropped:** the logo on the left, "AutoVex-etu" as a tag over the
  corner (blue beside a blue button competed; it also cramped the page's
  spacing) and as blue text above the heading (read as a text button), a blue
  button, a solid edge.
- **Logo:** OP's stacked version, `Pohjola_Vakuutus_RGB_keski_harmaa.svg` from
  brand.op.fi's logo package, as `assets/pohjola-vakuutus-logo-stacked.svg`
  and inline in the snippet. OP to confirm it is current.
- **`v7` was a draft on the way** (wide logo, full-width button) and is removed.
- **The spec** describes `v8`; `v6`, `v5`, `v4` and `v3` are collapsed under
  **Earlier versions** (`#other`). The notes on `v6`'s spec below are history.

**2026-12-18:** `v3` is back in the prototype as the reference for a block that
does not look like a banner, with OP's 2027 offer (heading −20 %, OP's 2027
disclaimer). Its file changed with it, so the spec's B4 shows the 2027 version.

**`v6` (2026-12-18), an earlier version since `v8`**, from the team's belief that
OP's banner gets few clicks because it looks like an ordinary ad (the click
figures stay out of this repo). Built in `vwo/op-routing-v6.js`; spec section
`#v6` and build code B5.2. Jussi's calls, iterated the same day:

- **The offer starts hidden.** Section "AutoVex-edut", the line "Sinulla on 1
  uusi etu yhteistyökumppaniltamme!" (body copy in each page's own style) and
  a "Näytä etu" button: AButton primary lg, placed like the offer card's
  "Näytä vastaus" with its red "1" on the corner. "Tarjous" is avoided (the
  dealership's offer in the C2B table) and "bonus" too; the perk is "etu".
- **The red pill glows** (a box-shadow that grows and fades, solid fill),
  not the offer card's opacity pulse, which showed the outline through it.
- **Decision page:** its own section with the page's title style and the
  sprite's `star` (Jussi's pick), directly under the "Tarvitsetko apua?"
  banner (`v3`'s anchor), in a white `p-5 rounded-xl` card with no outline;
  side by side from 620px.
- **Success page:** framed like the cream notice (p-4, 2px border, rounded-lg)
  in white with a blue-300 border, header in the notice's title style; line
  and button on one row from 460px ("yhteistyökumppaniltamme!" does not fit
  beside the button below that).
- **Modal:** Reveal's shell, title "AutoVex-edut", red pill "1 saatavilla",
  then `v3`'s dashed block with intro "Yhteistyökumppanimme tarjoaa", heading
  "Uudelle autollesi vakuutus −20 %", the orange OP button and OP's 2027
  disclaimer. Nothing is remembered: the "1" stays after opening.
- **Two goals:** `opPerkOpened` / `#av-op-v6 .av-perk-btn` (does the seller
  want a perk at all) and `opPerkOfferClicked` / `.av-perk-modal a.av-op-cta`
  (is OP's offer attractive). Not before 1.1.2027: it shows the 2027 offer.
- **Hiding the offer is part of the test** (Jussi): the design aims to draw
  sellers to AutoVex-edut in general, and OP's clicks are read against the
  sellers who opened the perk, to see whether it is OP's offer itself that
  does not convert. The spec's `#v6-measures` says so.
- **No A/B/C test** (Timo, 2026-12-18, lack of time); the spec no longer
  discusses the setup. Open: copy approval, OP's approval, Legal on whether a
  page element that names no partner is recognisable marketing.
- **The spec is proto variant 6 alone** (Timo's request, 2026-12-18): no
  dates and no Wingify setup (campaign, naming, goal types), a numbering note
  at the top, and proto variants 3, 4 and 5 collapsed under **Other
  considerations** (`#other`). Old anchors (`#build-code-v5`, `#v3`…) open
  their collapsed item. Jussi then took out the build code, the production
  DOM and how to measure: the brief points at `vwo/op-routing-v6.js` and has
  B1–B7 (what, where, copy, fonts, do not, acceptance, prototype check).

Started 2026-10-16. A pilot: suggest OP car insurance for the seller's next
car while they wait, one button out to OP. Any business case
and deal terms stay out of this repo.

**Current state (2026-11-17, Jussi): `v3` and `v4`, two placements, no
emails.** **`v5` added 2026-12-08** (below). The email placement was removed altogether on 2026-11-17: Marketing
(or OP) makes any email version, probably as an image. Gone with it: the three
Klaviyo entries and the `variants`/`insert` machinery in the email tool
(`emails.html` and `email-content.js` restored to before 2026-11-12),
`email-blocks/`, `assets/op-logo-email.png`, and the spec's email sections.
`v1` and `v2` were retired on 2026-11-12 (record in the history below and in
git; `opRouting.*` / `opRouting2.*` are gone from `translations.js`).

- **One VWO snippet per variant is the implementation on both pages**,
  `vwo/op-routing-v3.js` and `vwo/op-routing-v4.js`, loaded from `<head>` in
  `success.html` and `decision.html` for the arm (seller protection's
  pattern). One VWO campaign targeting both URLs, so a seller keeps one arm.
  Copy is hardcoded Finnish; a snippet does nothing when `<html lang>` starts
  with `en`. A remembered `v1`/`v2` is forgotten on load.
- **OP's links, one per placement, in both variants** (from OP, 2026-11-17;
  `cmpid` is OP's tracking): success page `…mn_tak_huom_tp_in…`, decision
  page `…mn_tak_huom_tar_hy…`. OP's third link, for the email
  (`…mn_tak_huom_tar_sp…`), is not used here.
- **Success page hook:** the visible cream notice
  (`div.border-orange-300.rounded-lg` containing `a[href*="offers"]`), which
  prod draws only for a verified seller in review or published. Inserted as its
  next sibling with `margin-top:32px`; the proto's column already has `gap-6`,
  so `success.html` carries `body #av-op-v3.av-op-success, body
  #av-op-v4.av-op-success { margin-top: 8px }` (an id selector, so it beats
  the snippet's own rule). Above the Hotjar survey.
- **Decision page hook:** the hero `h2.text-3xl.font-bold.text-black` reading
  exactly "Onneksi olkoon!" or "Tarjoukset hylätty" (prod's
  `auction_hero.offer_accepted/offer_rejected.title`). Inserted as a
  `<section>`: `v3` after the "Tarvitsetko apua?" banner section when it
  directly follows the offers, else after the offers; `v4` directly before the
  FAQ section (its `h2` reads "Usein kysytyt kysymykset"), after the auction
  result (Jussi, 2026-11-17). Centred, at most 448px. Shows on
  `accepted`, `deal-completed`, `all-rejected`, `deal-failed`; hidden on every
  other scenario.
- **`v3`:** the dashed coupon block, 448×218 desktop, 270 at 375px. OP
  accepted the design (and the logo and colour) on 2026-11-12. The orange
  button's 3.4:1 contrast is noted, not a concern now.
- **`v4` (2026-11-17): OP's own 600×400 banner, built as HTML from OP's PNG.**
  OP's copy verbatim: "Muista vakuuttaa uusi autosi", "Saat kaskon vuodeksi
  -50 %, kun keskität vakuutuksesi Pohjola Vakuutukseen.", button "Laske
  hinta ja osta", and the full disclaimer at **10px** (Jussi's exception to our
  minimum). Text `#484848` and button `#EE5A00`, both sampled from OP's PNG;
  pill button; logo `assets/pohjola-vakuutus-logo.svg`, OP's
  `Pohjola_Vakuutus_RGB_oikea_harmaa.svg` from brand.op.fi (Latausoikotiet,
  Pohjola Vakuutus logos), cleaned and inlined in the snippet. **1px slate-200
  border, square corners** (Jussi). Sizes are in `cqw` of the banner's own
  width (a container), tuned against OP's PNG overlaid at 600px until text,
  button and logo landed within ~1px; floors keep text readable (headline
  24px, body 18px, button 16px/48px). **Capped at 448px on both pages**
  (Jussi, 2026-11-17: at 600 it outgrew the decision page), so it is 448×331
  on desktop. Below a 440px banner width the logo sits above the disclaimer,
  centred. "-50 %" uses U+2011 and a no-break space. Hover is `v3`'s opacity
  .94, not a picked colour.
- **`v4`'s typeface is OP Chevin Pro (Light 300, DemiBold 600), loaded from
  op.fi** (2026-11-17, Jussi's ask). `op-chevin.css` points `@font-face` at
  `https://www.op.fi/static/@op/opux-static/v3/fonts/chevin-{light,medium,demibold}.woff2`;
  op.fi serves them with `access-control-allow-origin: *`, and they measure
  the same as the brand package's web fonts (canvas widths within 0.1 %).
  op.fi has no regular, bold or extrabold file. Loaded only when the arm is
  `v4`. **Never commit the font files themselves**: the brand package's G-Type
  EULA forbids redistribution and serving from a web server without a
  web-font licence, which is why Jussi's request to upload them to GitHub was
  declined and the op.fi link used instead. The package's copies stay in
  gitignored `local-fonts/` (no longer referenced), with OP's PNG in
  `local-fonts/_ref/op-banner.png` for overlay checks. Whether production may
  load the font from op.fi is OP's call (spec open question).
- **Status of `v4`: in discussion** (Jussi, 2026-11-17): which copy to use
  (ours or OP's), OP's approval of the HTML build, and the font (OP's go-ahead
  to load it in production). The
  spec's build brief says not to build `v4` until those are settled.
- **Spec** `design-specs/op-routing.html`: part 1 (summary, change log, a
  section per variant with a live preview, placements, open questions for the
  team/OP/Legal) and part 2, the build brief (B1 what, B2 where with prod DOM
  and state tables, B3 copy side by side, B4/B5 the two snippets pasted by
  `bin/vwo-spec-sync.mjs`, B6 fonts and logo, B7 links and tracking, B8 do
  not, B9 acceptance, B10 prototype checks). Previews are
  `design-specs/op-routing-preview.html?page=success-review|success-published|success-unverified|decision-accepted|decision-rejected&variant=v3|v4`,
  trimmed prod DOM; the preview scrolls its own frame to the block on load
  (`window.scrollTo`, since `scrollIntoView` would scroll the spec page too).
- **Not done:** Figma frames for the decision page placement and for `v4`.
- **`v5` (2026-12-08): `v4` with OP's copy from 1.1.2027**, from OP's email
  (URLs and parameters unchanged). Offer line "Hanki Pohjola Autovakuutus
  20 % verkko-ostajan edulla." (NBSP before %, non-breaking hyphen in
  "verkko-ostajan"); disclaimer "Etu koskee verkosta ostettuja uusia kaskoja
  ensimmäisen vakuutuskauden ajan. Vakuutuksen myöntää Pohjola Vakuutus Oy."
  (no end date). Heading, CTA, design, font, links and placements are `v4`'s.
  `vwo/op-routing-v5.js` is `v4`'s file with those two strings and the id
  `av-op-v5`; keep the two identical otherwise. 448×317 desktop, ~311 at 375.
  Spec B5.1: it replaces `v4`'s code in the same VWO variation on 1.1.2027;
  `v4` must not show after 31.12.2026 (its disclaimer names that date), and a
  year-end stop in the live `v4` build must not carry into `v5`. Results
  before and after the switch read separately (open question).
  `v4` is already live in Wingify, so the spec frames `v5` as a change someone
  must make in the running test on 1.1.2027 (owner open), and asks OP whether
  the button link or its `cmpid` parameters change (OP has not said).

**History (v1/v2 retired 2026-11-12):**

- **Partner routing is a family with Huutokaupat routing** (Jussi): both are
  AutoVex suggesting a third-party service without deterring the seller from
  what they still do with us. Shared principles, not shared implementation:
  AutoVex voice, no frame or banner, the partner-branded button is the only
  exit signal (no "you are leaving" line, no "palvelun tarjoaa" line), no
  partner branding off the button. Name further partner initiatives `<partner>-routing`.
- **Where:** `success.html`, `#op-routing`, after the page's own content in the LEFT column (in review, Hotjar's rating survey follows it). The right
  column was considered (conceptually closer) and rejected: it is sticky at
  `100vh − 4rem` with its own scroll, so the block would push the car card out
  of view.
- **When:** `opRoutingShown(id)` from `renderForcedScenario`, so the organic
  path and `?scenario=` agree. Only `in-review-verified` (all call timings) and
  `published`. Never while email verification is pending (that is the task),
  never on rejected or photos-missing.
- **Shape (second pass, 2026-10-16):** the first pass (hairline, a 40px OP
  logo beside the heading, a filled `#EE5A00` full-width button) read as a
  banner that wanted a "Mainos" tag (Jussi). Now plain page text: no frame,
  rule or image, a DM Sans `text-lg` bold heading carrying the offer
  ("Uudelle autollesi vakuutus OP:lta -50 %", NBSPs so "-50 %" never wraps
  alone) and a `text-sm` slate-600 terms line. The ONLY OP branding is the
  button: white, `border-2 border-[#EE5A00]` (op.fi's own "Laske hinta"
  fill), OP's round logo (`assets/op-logo.svg`, copied from op.fi's inline
  SVG), "Tutustu OP:ssa", orange `arrow-right`, `h-12`, content width at every
  size. Outlined because the logo is orange (a filled orange button hides it)
  and because a side suggestion should be quieter than the page's own 56px
  actions. Huutokaupat's is filled and full width because routing is its only
  way forward: same principle, loudness follows the role. Target: op.fi's
  car-insurance page, new tab.
- **Third pass (2026-10-16): more AutoVex.** Jussi: the block needs a reason
  to be on the page. A lead line, `opRouting.lead` "Sillä välin suosittelemme"
  (`text-sm` bold `text-blue-800`, 7.9:1), continues the notice above it, "Ota
  rennosti ja tarkkaile sähköpostiasi!", which both states show: nothing to do
  but wait, so here is something meanwhile. Heading up to `text-xl` 20/28, the
  notice title's own size, so the two read as sibling AutoVex messages; it
  stays below the page's 24px `h1`. Not "Tutustu sillä aikaa…": the button
  already says "Tutustu". 140px desktop / 188px at 375px.
- **Fourth pass (2026-10-16), Jussi's calls:** lead is now "Tutustu sillä
  aikaa suosittelemaamme tarjoukseen" (accepted knowing the button also says
  "Tutustu"); the block is centred like the page's headline section; the
  heading matches the page `h1` exactly (Barlow bold `text-2xl` 24/26,
  slate-900), so the page carries two messages of equal weight. 150px desktop
  / 216px at 375px (lead and heading two lines each on a phone).
- **Fifth pass (2026-10-16):** the small blue lead was a pattern used nowhere
  else (Jussi). It became the HEADING ("Tutustu sillä aikaa
  suosittelemaamme tarjoukseen", page-`h1` style), and the offer dropped to a
  supporting line, `opRouting.offer`, DM Sans `text-lg` bold slate-800, then
  the terms line. Same shape as the page's own headline + subtext. Keys:
  `title`, `offer`, `terms`, `cta`, `newTab`. 180px desktop / 250px at 375px.
- **Sixth pass (2026-10-16):** a bold heading over a bold sales line read as
  its own typography (Jussi). Only the heading stays centred (it carries the
  page's centred line); below it everything is left-aligned. "−50 %"
  (`opRouting.discount`, U+2212 + NBSP) leads at `text-5xl` (40px on prod's
  scale; the spec page has no `tw-tokens.js`, so it writes `text-[40px]`)
  Barlow bold, with the offer at body size (`text-base` slate-900, no "-50 %"
  in it now) and the terms line beside it. The row and a now FULL-WIDTH
  outlined button match the notice card's width exactly (132–580px at 1440),
  so the block reads as one rectangle without a border. 206px desktop / 256px
  at 375px.
- **Seventh pass (2026-10-16):** "−50 %" moved to the RIGHT of the text
  (text column `flex-1`, discount flush with the card's right edge). Same
  heights.
- **Figma:** file `sHQk3FUhEZM7EFbYaAcjxX`, page `OP routing (AI drafting)`
  `7349:5`. `Components — OP routing` `7349:6` holds the local components:
  `OP routing suggestion` `7349:7` (TEXT props Heading / Offer / Terms /
  Discount / CTA), `Next step row` `7349:21`, `Status badge / In review`
  `7349:28`, `Reg plate badge` `7349:32`, `Car card / Row` `7349:36`, `Car card
  / Stacked` `7349:64`, `Illustration / In review` `7350:17` (the prod SVG,
  uploaded as editable vectors). **Every pushed iteration is kept** (Jussi):
  each is its own horizontal wrapper (Desktop 1440 · Mobile 375 · Notes)
  stacked below the last; the current one is named `✅ … (IN PROTO)` and a
  replaced one is renamed `◻︎ Superseded — … (not in proto)`, never deleted.
  Iteration 1 = `7350:18` (desktop `7350:21`, mobile `7350:301`).
- **Eighth pass (2026-10-16):** the split row read oddly (Jussi). Back to one
  sentence, "Uudelle autollesi vakuutus OP:lta −50 %", DM Sans Medium
  `text-xl` 20/28 slate-900 with only the `opRouting.discount` span bold, an
  NBSP before it so it never wraps alone. Left-aligned under the centred
  heading. Terms line moved BELOW the button (`gap-2`), as the click's
  footnote. 192px desktop / 266px at 375px.
- **Ninth pass (2026-10-16):** ALL copy in the block centred (offer and terms
  too). Pushed to Figma as **Iteration 2** `7351:514` (desktop `7351:517`,
  mobile `7351:555`), built on a new component `OP routing suggestion /
  Iteration 2` `7351:501`; Iteration 1 renamed `◻︎ Superseded — …`. Gotcha:
  binding a TEXT component property drops mixed styling, so the bold
  "−50 %" range has to be applied AFTER `addComponentProperty`.
- **Tenth pass (2026-10-16), Jussi's swap:** the offer is now the HEADING
  (`h2`, Barlow bold 24/26, page-`h1` style, all bold so no span emphasis) and
  "Tutustu sillä aikaa suosittelemaamme tarjoukseen" is body copy above it in
  the page subtext's style (DM Sans 16/20 black), `gap-2.5` like the page's
  own headline + subtext. Still centred, button + terms unchanged. Keys keep
  their names (`title` = the intro now). 152px desktop / 218px at 375px.
- **Eleventh pass (2026-10-16):** heading shortened to "Uudelle autollesi
  vakuutus −50 %" (`opRouting.offer` drops "OP:lta"; EN "Insurance for your
  new car"). OP is now named only on the button. Two lines on a phone. Pushed
  as Figma **Iteration 3** `7352:996` (desktop `7352:999`, mobile `7352:1037`),
  component `OP routing suggestion / Iteration 3` `7352:983`; Iteration 2
  renamed Superseded.
- **`v2` (2026-10-19): the offer as a perk, not a suggestion.** Jussi's
  hypothesis: fear of missing out moves more sellers than a recommendation.
  `#op-routing-v2`, same place and states as v1, never both
  (`opRoutingShown` toggles by arm). A dashed-edge block (`border-2
  border-dashed border-slate-300 rounded-xl p-5`, the coupon cue; precedent is
  the proto's dashed "unknown term" chips) with: lime tag "AutoVex-etu" left +
  hourglass "Voimassa 31.12.2026 asti" right (the expiry is real, end of
  2026); OP logo beside the Barlow 24 heading "Uudelle autollesi vakuutus
  −50 %" + terms line; "Etukoodi: AUTOVEX50" in a grey chip (placeholder until
  OP confirms codes); outlined OP button "Katso tarjous OP:ssa" straight to
  OP, new tab. Not "Lunasta"/claim: the button promises details, any decision
  happens at OP. No details sheet in between (Jussi: minimum info, then OP).
  No "more perks coming" line, which would be a promise. Copy `opRouting2.*`,
  draft. 266px desktop / 310px at 375px. Not in Figma, not pushed to GitHub.
- **`v2` second pass (2026-10-19):** the lime "AutoVex-etu" tag did not carry
  the AutoVex link (Jussi). Replaced by a centred header ABOVE the coupon:
  Phosphor `lock-simple-open` in `text-av-blue` (not in prod's sprite) +
  "Etu AutoVex-käyttäjänä", DM Sans bold 16. Expiry moved under the code.
  Copy button beside the code = prod's `SellerCard.vue` pattern verbatim
  (`p-1 rounded hover:bg-slate-200 focus:ring-2`, `copy-bold` 18px → `check`
  for 1500 ms), plus an `aria-live` "Kopioitu leikepöydälle" (prod's
  `app.link_url_copied`) and an `execCommand('copy')` fallback. **The in-app
  browser pane blocks BOTH clipboard paths**, so the swap cannot be seen
  there; verified with a stubbed `navigator.clipboard`. 292px desktop /
  318px at 375px.
- **`v2` third pass (2026-10-19), Jussi's calls:** the header above the
  coupon did not work; the lime "AutoVex-etu" tag is back INSIDE the coupon,
  top-left, expiry top-right (`flex-wrap`, so on a ~375px phone the expiry
  drops under the tag). **The coupon is now behind a reveal**: the page shows
  only `#op-routing-v2-reveal`, a full-width 64px dashed button "Katso
  AutoVex-etusi" + chevron (the folded coupon). It opens `#op-routing-v2-modal`,
  prod's `Reveal.vue` shell transcribed (overlay, `max-w-lg` as containerClass
  instead of the default 896px, × top-right, Esc / overlay click close, focus
  to × on open and back to the trigger on close, body scroll locked). Below
  `lg` the body takes `pt-12 sm:pt-16` so the × never sits on the coupon
  (Reveal reserves that space only from `lg`). Hypothesis (Jussi): once the
  seller shows interest, fuller terms do not scare them off, so the modal
  carries four terms lines restating op.fi's campaign (new kasko, first year
  half price, insurances moved to Pohjola Vakuutus, enter the code) plus
  Huutokaupat's partnership line pattern "AutoVex toimii yhteistyössä OP:n
  kanssa erillisinä palveluina." The modal's OP button is "Laske hinta
  OP:ssa" (with the OP logo), committing to nothing. Copy `opRouting2.*`
  rewritten; the short `terms` and `header` keys are gone.
- **`v2` fourth pass (2026-10-19):** the dashed reveal button did not read as
  AutoVex (Jussi). It is now the decision card's "Näytä vastaus" button,
  transcribed: `AButton` secondary `lg` (blue-100 / blue-800, `h-14`, weight
  400) in a `relative` wrapper with the pulsing red count
  (`-top-1 -right-1 w-6 h-6 rounded-full text-xs animate-pulse bg-red-500`,
  "1"). No chevron. The count reuses the "something new for you" signal the
  seller meets on the decision page.
- **`v2` fifth pass (2026-10-19), revised the same day:** the red seal line
  (the CARD's dealer-replied status) was the wrong pattern. Jussi: match the
  decision page's HERO for a reply ("Autoliike vastasi" + "Avaa neuvottelu ja
  katso liikkeen tarjous…"), smaller. So above the button: "Sait AutoVex-edun"
  (`opRouting2.status`, Barlow bold `text-xl leading-snug text-black mb-2`)
  and "Avaa etu ja katso tarjous. Se on voimassa vuoden 2026 loppuun."
  (`opRouting2.statusBody`, `text-base text-gray-600`), centred, `mb-4`. Same
  shape as the hero: past-tense event, then what to do; the expiry rides in
  the body so the FOMO is visible before the click.
- **`v2` in Figma (2026-10-19):** wrapper `✅ Variant 2 — AutoVex perk behind
  a reveal, coupon in a modal (IN PROTO)` `7357:1465`, below Iteration 3
  (which stays ✅ as v1, a live arm). Desktop page `7357:1468`, desktop modal
  state `7357:2047`, mobile page `7357:1506`, mobile modal state `7357:2121`,
  notes. Components `OP routing v2 / Reveal` `7356:1465` and `OP routing v2 /
  Coupon` `7356:1474`. The terms bullets, like the earlier bold "−50 %", had
  to be re-applied (`setRangeListOptions`) after `addComponentProperty`.
  Jussi iterates on v2 in Figma from here, so **read the Figma frames before
  changing v2 in the proto**: they may be ahead.
- **`v2` from Jussi's Figma edit (2026-10-19):** the body line is gone and the
  title is "Sinulla on 1 käyttämätön etu:" (`opRouting2.status`; `statusBody`
  deleted), Barlow bold 20, centred, 16px above the button. **Why, and it
  shapes the tracking:** the page names neither OP nor the offer, so the A/B
  yields two results: clicks on "Katso AutoVex-etusi" = interest in a perk at
  all; clicks to OP from the modal = conversion on this offer. The spec's
  acceptance criteria ask for the two as separate events.
- **`v2` (2026-10-19, later):** button "Näytä AutoVex-edut" (was "Katso
  AutoVex-etusi"). The modal gets prod's header, `NegotiationGuidance`'s title
  row transcribed (`mb-4 lg:-mt-6`, h2 `text-xl leading-[27px] font-bold
  pr-12 sm:pr-16`): "Käyttämättömät AutoVex-edut" (`opRouting2.modalTitle`),
  plural so it suggests perks vary over time and between sellers (not true in
  this test). It is the dialog's `aria-labelledby`; the coupon heading became
  an h3. That replaced the body's `pt-12 sm:pt-16` hack: the title's right
  padding now keeps the ×. The "AutoVex-etu" tag is gone; the EXPIRY is the
  lime tag, alone, top-right (FOMO: still valid, will run out).
- **`v2` modal button (2026-10-19):** the OP exit button is FILLED now
  (`bg-[#EE5A00]`, white label and arrow, Huutokaupat's inset shadow, hover
  opacity), no logo (it sits beside the heading). It is AButton `lg` verbatim
  (`px-8 h-14 rounded-lg text-base leading-tight`, no weight = 400) in OP's
  orange: Jussi's call, the 20px bold label read as foreign. **Known cost:**
  white 16px on `#EE5A00` is 3.4:1, below AA for normal text (OP's own site
  uses the same pairing); recorded on the spec's open questions. v1's
  outlined button is unchanged. Figma coupon `7356:1474` matches.
- **`v2` dev ticket (2026-10-19)** is on the spec, `#ticket-v2`, after
  section 2: summary, when it shows, on the page, the modal, copy table (FI +
  EN gloss), tracking (eligible view in both arms as denominator; perk
  opened; code copied; OP clicked; funnel guard), acceptance criteria, do-not,
  and what blocks release (OP: code, expiry, terms, attributed link; Legal;
  contrast; arms). Test setup is ASSUMED control vs v2; whether v1 also runs
  is open. Product terms only, no file or component names.
- **The -50 % is narrower than it reads:** op.fi's offer is kasko only, first
  insurance period, when insurances are moved to OP. The terms line names the
  first two (Jussi's wording, written "uusien kaskovakuutusten" rather than
  "Kasko-vakuutuksien": a compound, lowercase); the move-to-OP condition is
  left to OP's page until OP confirms. OP confirms offer, codes, attribution
  and qualifying lead; Legal confirms what the link may carry and whether a
  marketing label is needed.
- **`v3` (2026-10-22), Jussi's brief:** `v1` (same states, copy, terms
  line, new tab straight to OP, no modal) with three changes from `v2`'s
  modal: the block sits in the coupon frame (`p-5 border-2 border-dashed
  border-slate-300 rounded-xl`, white), OP's 40px logo sits beside the
  heading (intro and heading row still centred), and the button is the
  filled orange AButton `lg` with no logo. Label `opRouting.ctaV3` "Laske
  vakuutustarjous OP:ssa" (Jussi's wording, 2026-10-22: "OP:ssa" says the
  click leaves for an external service; EN "Calculate an insurance quote at OP").
  `#op-routing-v3` in `success.html`, placed BEFORE Hotjar's survey like
  v1/v2 (Jussi, 2026-10-27; it sat after it from 2026-10-22), wired through
  `OPR_ARM` and
  `opRoutingShown`. 218px desktop / 270px at 375px. It knowingly breaks two
  of the partner-routing principles (a frame; OP's mark off the button), which
  is what it tests. Shares `v2`'s 3.4:1 contrast question. Spec section `#c3`.
  In Figma
  (2026-10-27): wrapper `✅ Variant 3 — v1 in a coupon frame, orange OP button,
  above the rating survey (IN PROTO)` `7386:2492` (desktop `7386:2495`, mobile
  `7386:2533`), below Variant 2. Component set `OP routing v3 / Coupon block`
  `7386:3146` with `Size=Desktop` / `Size=Mobile` (the mobile variant caps the
  heading at 239px so it wraps beside the logo; max width cannot be overridden
  on an instance). The Hotjar survey is a static component, `Hotjar rating
  survey (prod embed, static)` `7386:2473`, 46px under the block; earlier
  iterations predate it and do not show it.
- **Copy:** `opRouting.*`, Claude's draft. Later placements (auction email
  `ad-published`, offers/decision while waiting, profile) are spec-only.

## Price guess — `v1` (ideation)

Started 2026-10-20. Not meant to be taken too seriously or integrated into the
funnel: a playful take on the price estimators other sites offer, whose numbers
are cheap. The guess is a lottery; the real price comes from the auction.

- **Front page** (`index.html`, `#price-guess-teaser`, after How it works):
  shown only in `v1`, stamped in `<head>` as `html[data-price-guess-arm]`.
  Navy band, idle-rolling mini slot machine, a wiggling turquoise button
  "Arvaa autoni hinta". Copy `priceGuessTeaser.*`.
- **`price-guess.html`** renders the same in every arm (the arm gates the
  front-page section only), so the registry entry has `spec: null`. Flow:
  plate + mileage (front page's fields and validation) → "Vedä vivusta!" or
  the lever → the fields become the car (plate badge, make + model, year · km,
  from `PROTO_MOCK.lookupResult()`) above four reels that spin ~3.3 s with
  rotating jokes ending "Pyöristetään reilusti alaspäin…" → "Jättipotti!",
  confetti, a printed **Arvauskuitti** (crystal ball ✓, neighbour ✓, dice ✓,
  dealership offers **0**, stamped "Vain arvaus") → the "Ja sitten tosissaan"
  section: "Haluatko tietää autosi oikean arvon?", three checks, the car card,
  prod's "Aloita kilpailutus", fine print saying the guess is not based on the
  car. "Arvaa uudestaan" gives a different number every time and says so.
- **The price** is random, 2 090–6 990 €, always ending in 90. It is not
  based on any car data and must not be.
- **Handoff:** the CTA starts a new draft (store replaced; `contact` and
  `loggedIn` kept), writes the looked-up vehicle fields, and opens
  `details.html?plate=&km=&from=price-guess`. `from=price-guess` skips the
  equipment step's 5 s loading screen (the car was already shown) and the
  params are dropped on `load`, after the plate and km badges have read them.
- `?scenario=result` lands straight on the result (4 990 €, receipt and the
  real section, no animation). Reduced motion: short spin, no confetti or
  floating decor.
- Copy `priceGuess.*`, Claude's draft, English a working translation. Visual
  style is new by request, built from the page tokens (navy, blue scale,
  turquoise, peach, cream) and prod's two fonts.
- **`v2` "Arviokone" (2026-10-21), v1 kept as-is.** The team's concern: v1 is
  about guessing, which does not read as anything of value to a seller who
  came for an estimate. v2 keeps the design and gives the estimate, while
  the copy says any service can produce one ("Hinta-arvion saa mistä vain.
  Myös meiltä."), the spin jokes mimic how estimates are made (looked at
  through a screen, averaged, condition forgotten, rounded down), the receipt
  reads "Auton kunto: ei tarkastettu" and "Autoliikkeiden tarjoukset: 0" and
  is stamped "Ei tarjous", and the turn is "Haluatko oikean tarjouksen
  autostasi?". Front page: "Etsitkö vain hinta-arviota autostasi?",
  "Tarvitset vain rekisterinumeron ja ajokilometrit.", button
  "Arviokoneeseen", tag and machine sign "Arviokone".
- **How v2 is built:** `priceEstimate.*` / `priceEstimateTeaser.*` hold only
  the keys that differ; each page rewrites its `data-i18n` keys before
  `i18n.js` runs (`K()` in `price-guess.html`, an inline script after the
  section on `index.html`), so v1 copy never paints in v2. Three receipt rows
  are renamed (`RENAMED`), row 3's value becomes copy, and the stamp moves to
  the estimate line so it does not cover "ei tarkastettu". `\u2011` and
  `\u00a0` in the v2 headings stop "hinta-" breaking from "arvio" and stop
  "meiltä." standing alone. The landing page defaults to `v1` (it has no
  control); picking `v1` there forgets the arm, so the front page then shows
  control.
- **v2 estimates near the GT-X estimate (2026-10-21, Jussi).** The machine
  is only worth playing if it is close: every v2 spin lands inside ±7.5 %
  (`SPREAD`) of a mock GT-X estimate, to the euro (not rounded, Jussi: a
  figure that changes down to the last digit shows it is different every
  time), never the same figure twice in a row, and the range is never
  shown. The brief said
  "within 5–10 %"; 7.5 % is one constant to tune. The mock estimate is
  12 000 € (`GTX_ESTIMATE`), decision.html's own `price_estimation`
  fallback, so the result sits beside the decision page's 11 500 € offer;
  it does not move with the typed mileage. Each spin is an event for us,
  which is the point of letting the seller keep pulling.
- **v2's first spin per car is fetch, found, then price** (revised the same
  day, Jussi: the car must not appear before 5 s, and finding it has to be
  its own event). `fetching` (`FETCH_MS`, 5 s): the reels wait on "?" with a
  slow pulse, the details shimmer, the kicker reads "Haetaan autosi
  tietoja" with a spinner, the button "Haetaan tietoja…", and `fetch1`–
  `fetch5` are only about fetching (the first is prod's loading title).
  `found` (`FOUND_MS`, 1.5 s): the details panel glows, the kicker becomes
  "✓ Auto löytyi", the car appears and the status reads prod's "Löysimme
  autosi tiedot!" (`details.title`). Only then `spinning`, with the price
  jokes `spin1`–`spin5`, ~3.8 s. The wait is simulated, so reduced motion
  keeps it. Respins skip both; "Vaihda autoa" fetches again. The machine
  never says where the data comes from. Five reels for v2 (`buildReels`),
  narrower on a phone with the paylines hidden; measured to fit at 375 and
  360px. With the figures now real, `spin5` became "Lasketaan euron
  tarkkuudella…" and the fine print "…on suuntaa antava eikä huomioi auton
  kuntoa.", since "not based on your car's details" stopped being true.
- **v2 keeps one height and tears the receipt off (2026-10-21, Jussi).**
  Spinning again used to resize the machine (fields vs car, the result line,
  notes, two different buttons) and move the page. In v2 nothing comes or
  goes any more: the fields and the car share one grid cell (fields
  `min-height` 128px, the badge 30px reserved, the top row one line), the
  status line and "Autosi hinta-arvio on" share `.pg-narrate` above the
  reels (24px, 48px on a phone), both notes stay reserved in `.pg-after`,
  and the two buttons share `.pg-actions`; visibility switches, display
  does not. Measured constant through input → fetching → found → spinning →
  won → re-spun → "Vaihda autoa": 576px at 1024, 614px at 375. The wrappers
  are added by the page script in v2 only. A re-spin tears the printed
  receipt off (`tearReceipt`: a tug down, then it flies up and right over
  the machine and fades); its clip keeps its height, so the page below
  does not move either, and the next receipt prints into the same space
  when the spin lands. v1 still hides and reprints.
- **Nav item (v1 and v2, 2026-10-21):** `site-nav.js` adds the machine's
  sign as the last item of the marketing menu (index, help, price-guess;
  never app pages), labelled per arm ("Hinta-arvaus" / "Arviokone") so it
  matches the page. Hand-written CSS, three tiers because the menu has
  ~135px to spare at 1280px: a one-star pill below 1280px (label sr-only and
  in `title`), the label alone 1280–1359px, the full starred sign from
  1360px. No overflow at 1200/1280/1366/1440; at 1024 the nav already
  overflowed ~100px without it (pre-existing) and the pill adds ~40px.
  Below `lg` there is no menu in the proto, so no item.

### Price guess `v3` — "Kirje Joulupukille" (2026-10-21)

v2's idea as a Christmas marketing campaign. As children wish for presents,
sellers wish for a price; Santa answers with an estimate, and his answer always
ends the same way: an estimate is an empty number, only dealerships competing
give a real price.

- **Its own page, `santa.html`.** The whole landing is different (no machine),
  so it is not an arm inside `price-guess.html`: `price-guess.html` forwards a
  `v3` to `santa.html`, and `santa.html` forwards `v1`/`v2` back. `santa.html`
  defaults to `v3` and its bar lists all three arms.
- **The form is the letter.** Lined paper, a red margin, a "Joulu" stamp, and
  the blanks are real inputs inside the sentences ("Autoni rekisterinumero on
  [__], ja sillä on ajettu [__] km. Tänä jouluna toivoisin saavani autostani
  [__] €."), in the campaign's handwriting font **Caveat** (the two letters
  only; everything else is Barlow / DM Sans). Primary "Lähetä kirje
  Joulupukille" needs the wish; the secondary "Kysy Pukilta ilman toivetta"
  strikes the wish line through and sends without it. Plate and mileage use
  the front page's rules and errors.
- **The letter is signed with an email, and marketing consent is required**
  (Jussi, 2026-10-21: the campaign collects addresses for marketing). Under
  "Terveisin," the signature is an email blank, then prod's own marketing
  checkbox copy (`contact.marketingLabel`) with a required asterisk; both
  paths need both (`contact.emailEmptyError` / `emailInvalidError`,
  `priceSanta.consentError`). The funnel handoff writes the address and
  `markkinointi: true` into the contact step. **Open for Legal before any
  launch:** consent made a condition of getting the estimate may not count
  as freely given under GDPR; the proto builds what was asked.
- **Sending → workshop → reply**, ~12 s on the first letter: the letter is
  postmarked, folds, becomes an envelope with a wax seal and flies off while a
  sleigh crosses the sky (2.4 s); "Korvatunturin pajalla" fetches the car
  (5 s, car hidden, `fetch1`–`fetch5`), shows the car-found beat (1.5 s,
  prod's "Löysimme autosi tiedot!"), then Santa writes (3.5 s,
  `write1`–`write5`). A steps strip (Kirjoita kirje · Pukki vastaa · Pyydä
  oikeat tarjoukset) tracks it.
- **Santa's reply** is a candy-striped letter: the wish (or "Et kirjoittanut
  toivetta…"), the estimate in Barlow with an "EI TARJOUS" stamp, "Toive ja
  arvio ovat kaksi eri lukua, eikä kumpikaan niistä ole tarjous." (wish only),
  the constant core ("Arvio on kuitenkin vain tyhjä luku. Oikean hinnan kertoo
  vasta autoliikkeiden välinen kilpailu."), the AutoVex advice, signature and a
  P.S. that the estimate rests on the plate and mileage alone, while
  dealerships make offers on the listing the seller writes (equipment,
  service history, condition, photos). The estimate is v2's: ±7.5 % of the mock 12 000 €, to the
  euro, never repeated.
- **Two actions under the reply, not three** (Jussi, 2026-10-21): the
  turquoise "Aloita kilpailutus" and an outlined "Kirjoita uusi kirje".
  "Kysy Pukilta uudestaan" is gone. A new letter about the same plate and
  mileage skips the fetch, gets a different figure and the P.P.S. "Eri luku
  kuin äsken?"; a different car fetches again and drops the P.P.S.
- **A call-back slip inside the letter** (Jussi, 2026-10-21), under the P.S.:
  a dashed "cut here" slip, "Haluatko tarkemman arvion?", a phone blank and a
  blue "Pyydä soittoa". Empty uses `contact.phoneError`; an invalid number
  uses prod's `validation.phone` wording ("Tarkista puhelinnumero. Esimerkki:
  0401234567"). Sent, the slip turns green: "Kiitos! AutoVexin asiantuntijat
  ottavat sinuun pian yhteyttä numeroon [number] ja käyvät arvion kanssasi
  läpi." with "Muuta numeroa". One request per visit; it stays confirmed on
  later replies. The number goes into the funnel's contact step as
  `puhelin`. **Before launch:** the slip promises a call, so Ops has to
  confirm who calls these leads and how soon.
- **The way out** is AutoVex's turquoise "Aloita kilpailutus" under the reply
  and again in the USP section that appears with it (three candy-striped
  cards: hundreds of dealerships, free for sellers, you decide; 80 000+ and
  4,7/5 from the front page's stats). Same funnel handoff as v2, plus the
  call-back number when one was left.
- **Elsewhere in v3:** the front page shows `#price-santa-teaser` (night sky,
  a floating envelope addressed "Joulupukille / Korvatunturi", red "Kirjoita
  Pukille") instead of the slot machine; the nav sign turns red with
  snowflakes, reads "Kirje Pukille" and links to `santa.html`.
- `?scenario=reply` / `reply-nowish` / `reply-call` (call already requested)
  land on the reply (12 137 €). Countdown
  to Christmas Eve in the hero tag. Reduced motion: no snow, flights or
  spinners; the simulated waits stay.
- Copy `priceSanta.*` / `priceSantaTeaser.*`, Claude's draft, English a
  working translation. Seasonal colours (Tailwind red, green, amber) and
  emoji in the USP cards are campaign choices, not tokens.

### Price guess `v4` — Autosi arvo, a value tracker in place of `/hinta-arvio` (2026-10-23)

Rebuilt from scratch on 2026-10-23 after the team's replies to the first v4
(a router by intent questions, 2026-10-22, now gone; git history has it).
Jussi's brief: an AutoVex version of Motorway's Car Value Tracker
(motorway.co.uk/car-value-tracker), keeping the page's front-page look.

- **A hidden landing page for search traffic** ("auton hinta-arvio"), so it
  has **no nav item** (`site-nav.js` adds one for v1–v3 only). The front
  page's v4 teaser still links to it.
- **SEO, in the page head:** title "Auton hinta-arvio ilmaiseksi
  rekisterinumerolla | AutoVex", a meta description, canonical
  `https://autovex.fi/hinta-arvio`, Open Graph, and JSON-LD (`WebPage` with a
  breadcrumb, `FAQPage` from the five FAQ items). One `h1`; every later stage
  title is an `h2` with the same classes. The FAQ is static HTML (text from
  `valueTracker.faq*`, `data-i18n` for EN), so it reads without script; keep
  the JSON-LD in step when the FAQ copy changes. The keyword sits in the `h1`,
  subtitle, "Näin auton hinta-arvio lasketaan" and the FAQ title. **For
  prod:** `/hinta-arvio` is noindex today; the shipped page needs index and
  these tags server-rendered.
- **Two looks, split at verification** (Jussi, 2026-10-23). Email, link sent
  and details look like the **ad creation funnel**: no site nav or footer
  (`layout.js` swaps the mount for a bare `<footer>`, so the rule hides
  `body > footer`), the funnel's logo, its step nav with this flow's own steps
  (Auto · Sähköposti · Tiedot · Hinta-arvio; the car is done on arrival, the
  email and link-sent screens are step 2, details step 3), the funnel's
  `.funnel-col` (448px, centred in the left half), titles in
  the "Löysimme autosi tiedot!" style (Barlow bold 28/36, 48/48 from `lg`,
  left-aligned, subtitle DM Sans 16/20 black), and the cream sidebar: the car
  card as the funnel shows it (prod's no-photo placeholder, centred as on
  `contact.html`) above the demand card, which takes the shape of the
  funnel's "Erinomainen aika myydä" (same white card, Barlow 24/26 title; a
  chart icon in place of the flame). The **tracker**
  looks like the **offers page**: `blue-50` background and its 768px column
  (`max-w-[768px] mx-auto px-6`), market cards two across. Calculating and
  the auction result stay white at full width. A tan page background was
  tried and dropped the same day.

- **Prod today:** `/hinta-arvio` (`PriceEstimateController`, Vue route
  `price-estimation`, noindex): plate + km, a GT-X estimate, "Laita autosi
  myyntiin", no contact details.
- **Flow, one page, `hinta-arvio.html`:**
  1. **Landing**: the front page hero, wave and Google rating widget
     included, headline "Hinta-arvio autostasi - ilmaiseksi" (lower-case after
     the dash, as the front page's), plate and mileage kept together (Jussi: no
     reason to split them as Motorway does), turquoise "Katso autosi arvo";
     then Arvioi · Seuraa · Myy, three feature cards with cream preview panels,
     what lowers and holds value, how the estimate is calculated, a FAQ (the
     front page's accordion) and the front page's stats. **No "Näin löydämme
     autollesi ostajan"**: it describes the auction, not the estimate.
  2. **Loading**: prod's vehicle-info loading screen, 4 s.
  3. **Email**: opens as the funnel's details step does, "Löysimme autosi
     tiedot!" (`details.title`) with "Anna sähköpostisi jatkaaksesi." under it,
     then the funnel's car illustration from that same step (280px wide, as
     on `details.html`; the "new email" illustration is the link-sent
     screen's), then the field, with the demand card in the
     sidebar ("{dealers} autoliikettä teki viime kuussa AutoVexissä {offers}
     tarjousta {make}-autoista", mock figures). A logged-in seller skips it.
  4. **Login link sent**: **the success page's unverified state, reused**
     (Jussi, 2026-10-26, so v4 needs no new design here): centred 24/26
     headline "Tarkista sähköpostisi" (Jussi: "Autosi arvo on valmis!" claimed
     too much) and subtext, the
     288px verify-email illustration, and prod's blue-bordered card ("Vahvista
     sähköpostisi jatkaaksesi", email chip with pencil, "Etkö saanut
     sähköpostia?", resend, change). The card body is v4's own
     (`valueTracker.sentCardBody`); the rest is `success.emailCard*`. Change
     and the pencil go back to the email step instead of the success page's
     inline form. "Vahvistuslinkki" throughout, also in the email step's note.
     Our existing email-link login. **No email is built**
     (Jussi): the success page's "Sinulla on 1 uusi sähköposti" toast stands in,
     and "Avaa linkki" sets `loggedIn` + `contact.sahkoposti`, as the real link
     would. Shown in test mode too, since the flow continues through it.
  5. **Details**: "Arvioimme autosi hinnan", then name, phone (no email row:
     the address is already verified, so it is neither shown nor editable)
     and postcode, **all required** (name: `contact.nameError`; postcode:
     prod's "Pakollinen tieto" empty, `postalError` when not 5 digits), prod's marketing checkbox, "Näytä arvio". Writes
     into the funnel's contact step.
  6. **Tracker**: one white card opening with **a small car header**
     (`renderStrip`): the plate badge with "Vaihda auto" beside it, make +
     model with the spec beside them, and the car card's pills; no rule under
     it. It replaced a blue strip, then the full car card, both too heavy for
     context. Then the value*, **"Arvioi tarjouskilpailun tulos"** (it leads
     to the estimate, not the funnel, so it does not say "Aloita
     kilpailutus"), period chips 3 kk / 6 kk / 1 v / 2 v / 3 v (UiButton sm: secondary
     when chosen, ghost otherwise), the change for the period, and **the
     decision page's chart** (line #2890FF, #EEF6FA fill, boxed end label) with
     HTML axis labels so they stay legible on a phone. **The one price chart
     on the page**: history solid, then a dashed forecast a quarter of the
     period long (at least 3 months), split at today, legend Toteutunut /
     Ennuste and the forecast note under it. x ticks sit at start, today and
     the forecast's end; "today" is hidden below 768px. Then "{make} markkinoilla": four cards (demand, mileage vs
     age, season, age).
  7. **Calculating** (~3.6 s, three ticking steps), then the **estimated
     auction result**: cream "Miksi AutoVex?" + a white card with the figure,
     "Miten arvio lasketaan?", **"Aloita kilpailutus"** (the label every
     consumer button that starts the funnel carries), three points and the
     no rating line; the front page hero's **Google rating widget** sits in
     the cream "Miksi AutoVex?" column under "Päätät itse", in dark text. The same small car header opens the estimate's card, so
     the figure reads as this car's; "Miksi AutoVex?" sits to its right from
     `lg`, below it on a phone. No stats section here (landing only). Its own depreciation chart was removed: the
     forecast moved into the tracker's chart.
- **Every valid plate under 280 000 km can be valued** (Jussi): the plate
  and mileage use the front page's rules and errors, 280 000+ shows
  `hero.mileageMaxError`, and the car is `PROTO_MOCK.lookupResult()` with any
  missing field filled from the seed Amarok, so Seed car's "Car details"
  outcome never blocks a value.
- **Mock value, deterministic:** decision.html's 12 000 € at 148 000 km,
  −0.03 €/km; 36 months of history at ~0.6 %/month with a seasonal wave and
  plate-seeded noise. Events → **Value tracker — time**: "A month passes"
  (−1.1 %, one more point) and "Back to this month".
- **The value claim** is Motorway's, in our terms: "based on offers
  dealerships made on AutoVex for similar cars". **Needs Analytics** before
  launch: whether accepted or highest offers can back a consumer estimate.
- **The tracker is a logged-in view:** the nav's "Kirjaudu" shows the
  seller's first name (`syncNavLogin`, re-run after i18n.js on
  DOMContentLoaded, since `site-nav.js` reads the login state before this
  page logs the seller in). A `?scenario=` from details onwards logs in as
  the seed seller (Matti Meikäläinen) when the store has no name.
- **State:** `localStorage['autovex_value_tracker']` (plate, km, car, email,
  period, simulated months, tracked). A returning, logged-in seller who has
  tracked lands on the tracker. `?scenario=` is kept in step with the stage so
  the bar and a reload agree.
- **Handoff:** "Aloita kilpailutus" is kept for buttons that open the funnel
  (Jussi, 2026-10-23); the tracker's "Arvioi tarjouskilpailun tulos" leads
  through calculating to the auction estimate, whose "Aloita kilpailutus"
  opens the first unfinished funnel step, the equipment step
  (`details.html?plate=&km=&from=price-guess`, loading screen skipped), with
  the car, postcode, name, phone and email written and the seller logged in,
  so the contact step later asks for nothing but what is missing.
- **Scenarios:** `landing`, `email`, `email-sent`, `details`, `tracker`,
  `calculating`, `auction`. Redirects: v1/v2 → `price-guess.html`, v3 →
  `santa.html`.
- **Front page:** `#price-estimate-teaser` is "Seuraa autosi arvoa" as a
  **blue panel** in the hero's gradient (rounded-3xl, the hero's car
  silhouette at 18 %), white text, the hero's Google rating widget, a white
  value card with the chart and a floating "Kuukauden muutos" chip. Its
  button is AButton **primary-inverted** (white, `text-blue-600`), prod's
  button for a blue background, so it never reads as the turquoise "Aloita
  kilpailutus". A grey-gradient version was tried first and looked flat.
- **Ratings:** v4 uses only the front page hero's Google rating widget; the
  blue-star "Asiakkaiden arvosana 4,7/5" line (`valueTracker.rating`) is
  gone. The landing's stats section keeps its own star figure, as on the
  front page.
- **Open before launch:** the monthly email and its unsubscribe; whether the
  marketing checkbox is the right consent for it (Legal); what backs the value
  (Analytics); "Tarjoukset tyypillisesti 36 tunnissa" needs checking against
  real auction times.
- Copy `valueTracker.*` / `estimateTeaser.*`, Claude's draft; English a
  working translation. `estimatePage.*` is gone.
- **Figma:** file `sHQk3FUhEZM7EFbYaAcjxX`, page `Price estimate v4 (AI
  drafting)` `7366:5`. `Components — Price estimate v4` `7366:6` holds the
  local components: `Nav / Blue` `7368:37` (Account text, Menu boolean),
  `Nav / Blue (phone)` `7373:394`, `Rating / On blue` `7367:5` and `/ On
  light` `7367:23` (Google logo uploaded), `Step` set `7367:54` (State
  Done/Active/Locked, Label), `Pill` `7367:55`, `Car header` `7367:57`,
  `Demand card` `7367:76`, `Car card / Funnel (no photo)` `7367:95` and its
  stacked copy `7373:379`, `Button / Primary` `7367:83`, `/ Accent` `7367:87`,
  `/ Primary inverted` `7367:91`, `Illustration / New email` `7367:14774`, plus
  icons. Iteration 1 = wrapper `7368:65` "✅ Iteration 1 — value tracker in
  place of /hinta-arvio (IN PROTO)": Desktop 1440 `7368:66` (landing
  `7372:329`, email `7368:68`, link sent `7368:149`, details `7368:224`,
  tracker `7369:189`, calculating `7381:526`, auction `7370:244`, front-page
  panel `7371:309`), Mobile
  375 `7368:67` (email, tracker, auction) and Notes. Built 2026-10-23 from the
  proto; the chart is the proto's own line points. Not drawn: the
  vehicle-info loading screen, the landing's stats and footer. Keep every pushed
  iteration; rename a replaced one `◻︎ Superseded — … (not in proto)`.

### Price guess `v5` — hinta-arvio as an email sign-up (2026-11-18)

`v4` without the tracker, after Marketing's review (Jussi, 2026-11-18): the
page turns a search visitor into an email subscriber and shows the estimate
once, with no login, no email verification and no contact step. Same file,
`hinta-arvio.html`; `<head>` stamps `html[data-ha-arm="v4"|"v5"|"v6"]` and
every arm-only part carries `data-arm` with the list of arms that show it
(`data-arm="v5 v6"` for a part `v6` shares), hidden for the others. `v4` is
unchanged and still the page default.

- **The estimate's basis is said openly** (Jussi, 2026-11-19): "AutoVexin
  markkinadataan" (Jussi's word), led by offers dealerships make and sellers accept, and
  "so the estimate also reflects the demand for similar cars right now", and
  "Kehitämme arviota jatkuvasti". **Not "we also consider model, age and
  mileage"** (Jussi, 2026-11-19): the car is looked up from them, so saying
  we consider them says nothing; the market data's point is current demand.
  Shared by `v5` and `v6`.
  It invites trust without naming one data source, so the method can move to
  other data, an algorithm or AI without a copy change. Used in the how
  section, FAQ 2, the footnote, the welcome email and the meta description
  (`estimateSignup.footnote`, `howBody1`, `howBody2`, `faq2A`,
  `metaDescription`; the JSON-LD follows). Keep new copy about the basis this
  open.
- **Landing**, in Jussi's order: hero (subtitle without tracking) · "Näin auton
  hinta-arvio lasketaan" (no button in `v5`) · "Mikä vaikuttaa autosi
  arvoon?" · FAQ (answers 1–4 rewritten; the JSON-LD FAQ follows them) · a new
  cream section for a seller ready to sell now: "Valmis myymään autosi?", the
  auction page's "Miksi AutoVex?" list, the Google rating and "Aloita
  kilpailutus" to `index.html`, as the nav CTA. The order is CSS `order` on
  `.vt-sec-*`, so the DOM keeps `v4`'s order. Arvioi/Seuraa/Myy, the three
  feature cards and the stats section are `v4` only.
- **Email step**: `v4`'s funnel layout and steps minus "Tiedot" (Auto ·
  Sähköposti · Hinta-arvio), "Anna sähköpostisi, niin lähetämme sinulle
  hinta-arvion autostasi.", the email field, then the funnel contact step's
  marketing checkbox (`contact.marketingLabel`) and "Lähetä arvio". **The
  copy promises the email, never the page** (Jussi, 2026-11-19): a seller
  told they will see the estimate on screen may type a made-up address, and
  we need the real one. The checkbox is **required by default**, Legal's
  current reading that the estimate needs consent (to be confirmed); **Events
  → Marketing consent** switches it to optional (`?consent=optional`, world
  state, kept across scenario picks). Error: `estimateSignup.consentError`,
  the same words as Santa's. The illustration is the success page's new-email
  one (`success-verify-email-illustration.png`, 220px), not the funnel's
  "car found" picture, which promises more car questions this flow never
  asks. The cream column shows the car as the car card's details alone in a
  white card (`buildCarDetails`, no photo placeholder, no button: a looked-up
  car never has a photo), then the demand card.
- **Car not found** (`data-phase="notfound"`, scenario `not-found`): when the
  lookup finds no make and model, the loading screen leads here instead of
  the email step, since no estimate can be promised. One centred column, no
  steps or cream column: "Emme löytäneet autoasi", why, "Hakemasi tiedot"
  (the plate as the reg plate badge and the mileage) and "Yritä uudelleen",
  back to the hero with both fields filled and the plate selected. A partial
  lookup (make and model found) still gets an estimate, with only the details
  that were found; `v5` never fills gaps from the seed car as `v4` does. To
  reach it organically: Seed car → Car details → Not found, then the hero.
- **Estimate page** (`data-phase="estimate"`), funnel layout, not the
  logged-in blue-50, and **kept light** (Jussi, 2026-11-19: it was too busy):
  only the figure is large; everything else is a step down. **The estimate
  is drawn as the decision page's offer card** (Jussi, 2026-11-19, the
  page's focus), **meant to read as AutoVex's deliverable to the seller**, a
  seal of approval without a seal icon. One design for the page and the
  welcome email, `estimateCard('page' | 'mail')`, styled by hand-written
  `.vt5-est-*` rules (JS-built, so no late JIT utilities). From the top:
  C2BOfferCard's blue theme (2px blue-500 border, the blue ribbon with its
  notch) reading **"AutoVex-arvio"**, with the date the estimate was made at
  the row's right end (`vt.estimatedAt`, cleared by a new car); **the car as
  the car card shows it** (Jussi, 2026-11-19: components we already build,
  no unique design), via `buildCarDetails` from `vehicle-card.js`, centred by
  `.vt5-est-details`: the reg plate badge with **the mileage beside it**
  (the two things the seller typed, in the plate badge's own box, through
  the `plateSuffix` slot), **then the figure** (Barlow bold 56px, through
  `afterPlate`), then what the lookup found: make and model, specification
  and the year · drive · fuel pills. The email step's car shows the same
  plate-and-mileage pair (`.vt5-side-details` keeps them together). The grey footer holds the
  footnote ("Arvio muuttuu ajan ja ajokilometrien myötä." first), slate-600
  on slate-100, 6.9:1. The page and the email draw the same card; the email
  runs smaller (figure 36px). "Lähetimme arvion osoitteeseen …" is gone. No
  ribbon icon. `buildCarDetails` is the car card's body details, extracted
  so `buildCarCard` renders exactly as before (checked string for string);
  `plateSuffix` and `afterPlate` are proto-only slots no other caller
  passes.
  **"AutoVex-arvio" is the estimate's brand name** (Jussi, 2026-11-19),
  hyphenated as Finnish writes a brand compound (AutoVex-turva). It labels
  the estimate itself, on this card; the thing is still called "hinta-arvio"
  everywhere else, the landing and its search terms included. Then "Valmis
  myymään? Anna autoliikkeiden kilpailla autostasi." at the 1-2-3 header's
  size (24/30, equally important) with the page's **only** "Aloita
  kilpailutus", into the funnel
  (`goToFunnel`, plus the email and consent into the contact step), then the
  front page's 1-2-3 ("Näin löydämme autollesi ostajan" at its own size, the
  rest a step smaller, its phone layout's step icons). The **cream column**
  holds only "Mikä vaikuttaa autosi arvoon?" at 24/30, like the page's other
  two section titles, with `faq5A` as its
  intro and both lists in one white card; the car card left it once the
  estimate card carried the car. The figure is `v4`'s value model at this
  month, to the 10 €.
- **Welcome email** (`#vt5-inbox`): a phone frame 1.4 s after the estimate
  page opens, right-bottom from 768px, over a scrim below; × or Escape
  closes it, Events → Inbox → "Welcome email arrives" brings it back, and the
  `estimate-email` scenario opens with it. Shown in test mode too (its English
  caption is `data-proto-dev`). Content, Claude's proposal: subject "Tervetuloa
  AutoVexiin! Tässä autosi hinta-arvio", the car, the figure, the footnote,
  "Kun haluat myydä" with "Aloita kilpailutus" (into the funnel), the consent's
  own promise of tips, and "Peru tilaus". With consent optional and unticked
  the phone shows "Ei uusia viestejä" and the caption names the open
  question. **No welcome email exists in Klaviyo** (checked 2026-11-18: every
  live flow belongs to the sales funnel, no list triggers a flow), so
  Marketing builds it.
- **Not modelled, open:** how several cars per email address are handled
  (no "Arvioi toinen auto" button in `v5` since 2026-11-19; one could come
  back once that is settled); what a seller without consent receives; whether the
  car enters the regular flow (a draft) once the email is given, a product
  question; which tool makes the estimate; the front page shows no teaser for
  `v5` (Marketing sends search traffic straight to the page).
- Copy `estimateSignup.*`, Claude's draft; shared strings stay in
  `valueTracker.*`. The bar's Go to reads "Price estimate (v4, v5, v6)".
- **Spec page** `design-specs/price-guess.html`: described `v5` from
  2026-11-19 morning; since the same day it describes `v6` (see below) and
  `v5` is the first collapsed entry in the grey band.

### Price guess `v6` — hinta-arvio with a verified account (2026-11-19)

`v5`'s landing and estimate, rebuilt after **Legal's ruling** (Jussi,
2026-11-19): marketing consent cannot be a condition of the full service, and
"marketing" email (the estimate by email included) may go only to a seller who
is logged in or has consented. So every seller who wants the estimate becomes
a user of the platform first. `v5` is unchanged.

- **Flow:** hero → loading → **contact step** (`data-phase="contact"`, funnel
  layout, steps Auto · Yhteystiedot · Hinta-arvio): the ad creation funnel's
  contact step transcribed (`contact.html`, prod's `PersonalInfo.vue`): Koko
  nimi, Puhelinnumero (country box), Sähköposti, the terms (required) and the
  marketing box (**optional**, no Events toggle), with contact.html's rules and
  `contact.*` messages, under "Löysimme autosi tiedot!". Then `v4`'s link-sent
  screen (the success page's unverified state) with `v6` copy and the inbox
  toast; "Avaa linkki" logs the seller in with what the contact step asked
  (`kokoNimi`, `puhelin`, `sahkoposti`, `kayttoehdot`, `markkinointi`), which
  is the account. A car not found gets `v5`'s not-found screen; a seller
  **already logged in** skips the contact step and goes straight to the
  estimate (Claude's default, 2026-11-19).
- **Estimate page** (`data-stage="account"`): the logged-in pages' look,
  `offers.html`'s `main` (blue-50, 768px column, `gap-y-16`) with prod's
  Section titles (Barlow 20/24 blue-900) and white `p-5 rounded-xl` cards.
  **The top is the decision page with one offer** (`#offers-grid`:
  `md:grid-cols-2 md:gap-12`): its hero on the left (the round no-photo car,
  "Autosi hinta-arvio on valmis!" as the `h1`, "AutoVex-arvio on maksuton,
  eikä se sido sinua mihinkään.") and `v5`'s estimate card **at an offer
  card's width, 336px**, on the right; stacked below md (Jussi, 2026-11-19).
  Then "Valmis myymään?" **in two columns from md** (text left, "Aloita
  kilpailutus" + note right), the 1-2-3, "Mikä vaikuttaa autosi arvoon?"
  (its two lists cloned from the cream column's `#vt-factor-lists`), and
  **"Usein kysytyt kysymykset"**: the offers page's MAccordion (details +
  sibling, hand-written `.vt6-faq-body` since it is JS-built) with four of
  the landing's questions (cost, genuine estimate, basis, must I sell; the
  contact-details one and the auction-difference one are left out, the
  latter because the value section already says it) and "Muuta kysyttävää?
  Vieraile tukisivulla". **No section icons yet**: Jussi picks them. The nav's
  marketing menu is hidden (`#nav-links`, visibility) and the page takes the
  **app's short footer** (`app-footer.js`, mounted before `layout.js`'s since
  both look for `#site-footer`; its crest is set to blue-50 on entering the
  stage).
- **Estimate email** (`#vt5-inbox`, `renderAccountMail`): **transactional**,
  to everyone who verified, sender "AutoVex tiimi@autovex.fi", subject
  "Autosi AutoVex-arvio", the estimate card, the "Kun haluat myydä" block, and
  a footer line that it is free and why it was sent. No marketing lines, no
  unsubscribe. The dev caption says whether the seller joins Klaviyo
  (consent ticked) or not.
- **Trust copy** (Jussi, 2026-11-19): build on the free, authentic
  **AutoVex-arvio**, not on any warning angle, and say "maksuton" (one term; no "ilmaiseksi" in `v6`). H1 "Maksuton
  hinta-arvio autostasi", subtitle names the AutoVex-arvio, the how section
  adds "AutoVex-arvio on maksuton" and the 80 000 sold cars (prod's figure),
  FAQ 1 asks about the AutoVex-arvio, a new FAQ "Mistä tunnistan aidon
  AutoVex-arvion?" (always free, only at autovex.fi, sent from
  tiimi@autovex.fi), FAQ 3 explains the account, and the contact step's note
  says the estimate is free. Page title, meta description and the FAQ
  JSON-LD follow (`rewriteFaqSchema`).
- **Front page, coming back** (`index.html`, 2026-11-19): a logged-in seller
  in `v6` with an estimate (`vt.account`, `vt.value`, written when the
  estimate opens) and no draft sees the car in the hero's existing progress
  card: "Laitetaan autosi liikkeelle:", plate, make and model, mileage, plus
  a new row "AutoVex-arvio" with the date and the figure, and "Aloita
  kilpailutus" (the estimate page's handoff into the funnel). "Tee uusi
  tarjouspyyntö" there deletes nothing (an estimate is not an ad): it sets
  `vt.heroDismissed` and shows the fields. Once the funnel has started, the
  ordinary progress hero takes over and keeps the estimate row for that
  plate until the ad is sent. **Fixed with it:** the progress hero used to
  say "Ilmoitustasi tarkastetaan" to any logged-in seller, which a `v6`
  seller is before sending anything; it now does so only after the success
  page or when no funnel position is recorded (seeds), and otherwise resumes
  at `store.funnelPosition`. Reach it: the estimate scenario, then the front
  page.
- **Before launch, for a human:** "aina maksuton" is a customer-facing
  commitment (CEO/Legal); the sender address the estimate email uses; why the
  phone number is needed for an estimate (FAQ 3 does not say); what the offers
  page shows a seller who has only an estimate (the account menu links there);
  whether the estimate stays reachable with the account (today the front
  page hero and the email carry it; hinta-arvio itself opens on the landing).
- Copy `estimateAccount.*` (FI + EN), Claude's draft; shared strings stay in
  `estimateSignup.*`, `valueTracker.*` and `contact.*`. Scenarios: landing,
  not-found, contact, email-sent, estimate, estimate-email; Events → Inbox →
  "Estimate email arrives".
- **Spec page** `design-specs/price-guess.html` describes `v6` (2026-11-19):
  summary with why it changed from `v5`, the flow, seven sections (landing,
  contact details, link sent, car not found, estimate page, estimate email,
  front page), behaviour, every string FI + EN with its source, open
  questions, and `v1`–`v5` collapsed in the grey band. Static replicas of the
  estimate card at 336px and of the front page hero card. It was generated
  once from `translations.js` by a script outside the repo, so **edit it
  directly from now on**; its copy tables are static (the sync rule).

## Hero theme — `v1` Syksy (ideation)

Started 2026-10-22. Seasonal decoration on the front page hero; one arm per
theme. Finnish only in subject matter: birch, aspen, Norway maple, rowan, fly
agaric, chanterelle, lingonberry, no palm trees.

- **`hero-theme.js`** draws it: `HeroTheme.autumn(section)` adds two
  `aria-hidden`, `pointer-events:none` layers, both `absolute inset-0` inside
  a section that already clips. The back layer sits under the section's own
  children (`.ht-on > :not(.ht-root)` are lifted to `z-index:1`), so the form,
  headline and wave stay on top and clickable. The front layer (`z-index:2`)
  holds only the ground pieces, so they lie on the wave's edge. CSS is
  injected by the script; control loads the file and never calls it.
  Host-agnostic, so another page's hero can call it.
- **By width:**

  | Width | Top left | Top right | Bottom corners |
  |---|---|---|---|
  | < 768 | birch twigs, incl. a branch beside the headline's short 2nd line | rowan sprig, berries beside the 2nd line | fly agarics · chanterelles + lingonberries |
  | 768–991 | birch twigs without that branch (the headline is one long line) | rowan sprig, nudged 14px off the edge | same, 156px wide |
  | 992–1199 | birch tree | rowan sprig | same |
  | ≥ 1200 | birch tree | rowan branch | same |

  Leaves fall at every width; half of them are hidden below 768px.
- **The spruce forest along the bottom was removed** (Jussi, 2026-10-22): a
  forest at ground level behind the armchair figure did not make sense. The
  ground pieces stay in the corners, clear of the illustration.
- **Corner pieces are placed against the FI headline at 375px.** Long twig
  pendants stay inside the 20px gutter, short ones only in the band above the
  headline. Checked in EN and in the in-review hero; a longer headline would
  sit over a leaf or two, which only costs contrast, never a click.
- **Motion:** leaves fall 10–17 s with sway and a 3D tumble; the birch, the
  rowan and each twig sway gently. Fall distance is `100cqh` (the back layer
  is a size container), so it needs no measuring in any hero state. Paused
  while the hero is off screen (IntersectionObserver). `prefers-reduced-motion`:
  no motion, leaves rest at fixed heights. A seeded random (`rng(2026)`) draws
  the same scene on every load.
- **Colours are a seasonal choice, not tokens** (as with Price guess `v3`):
  Tailwind yellow/amber/orange/red/green for the ruska and the ground pieces,
  `#F5AB84` (av-peach) among the aspen leaves.
- **No copy.** Nothing new to approve.
- **Open before any production use:** WCAG 2.2.2 (Pause, Stop, Hide) — the
  leaves move for more than 5 s alongside other content, so production needs a
  pause control or a time limit; reduced motion alone does not satisfy it.

## Seller protection — control vs `v3` running (VWO test), `v1` switched off

**2026-12-11:** `v2` left the prototype (never tested). `vwo/seller-protection-v2.js`
stays for the spec's preview and its collapsed code block.

Started 2026-11-04. Take the hesitation out of accepting an offer. Sellers who
call AutoVex at this point already get help from customer service and sales
advisors; the page never says so. The initiative names that help
**AutoVex-turva**. The phone number for it is already in the decision page's
"Tarvitsetko apua?" banner (the one with "Hylkää tarjouskilpailu"): same help.

- **The production test is `v1` against `v3`** (Jussi, 2026-11-05). `v3`
  is `v1`'s card with one change, the body, which is Jussi's copy: "Autamme
  sinua esimerkiksi auton luovutukseen, maksuaikatauluun ja kaupan ehtoihin
  liittyvissä kysymyksissä sekä mahdollisissa ongelmatilanteissa. Olemme
  tukenasi kauppojen loppuun asti." `vwo/seller-protection-v3.js` is `v1`'s
  file with that string and the element id (`av-sp-v3`) changed; keep the two
  identical otherwise. The build brief ASSUMES control stays in as a third
  arm (stated in its open questions; drop it from B1 if the test is v1 vs v3
  only). `v2` left the build brief: its code sits in a `<details>` in part 1's
  variant 2 section, and B7 says not to build it. Measured `v3` 720×223 at
  1024, 457 tall at 375. `v3`'s body mentions "kaupan ehtoihin" and
  "ongelmatilanteissa" while AutoVex is not party to the deal; the spec asks
  Ops to confirm what that promises.
- **The VWO snippets ARE the implementation** (2026-11-05):
  `vwo/seller-protection-v1.js` and `-v2.js` are the variants' whole
  JavaScript, written against prod's DOM (`C2BDecision.vue`,
  `C2BOfferCard.vue`), and `decision.html` loads the arm's file from `<head>`
  (`document.write` after `proto-mode.js`), so the proto shows exactly what
  the test injects. `seller-protection.js`, the old proto-only renderer, is
  deleted. The proto's card markup is a transcription of prod's, which is why
  one selector works in both. **Edit the snippet, never a proto copy of it.**
- **The spec page is a build brief for Claude Code / a dev** (Informed ad
  creation's pattern): part 1 for the team (summary, variants with live
  previews, open questions), part 2 "Build a VWO front-end test" (B1 what,
  B2 where with prod's trimmed DOM, B3 copy, B4/B5 the code for `v1`/`v3`, B6 tracking, B7
  do not, B8 acceptance, B9 prototype links), and the page says to build from
  part 2 only. The code blocks are pasted from the files by
  **`bin/vwo-spec-sync.mjs`** (any `<pre data-src="vwo/…">` in
  `design-specs/`; run it after every snippet edit), and the page flags a
  block that no longer matches its file when served. Its live previews are
  iframes of `design-specs/seller-protection-preview.html?variant=v1|v2|v3`, a
  trimmed copy of prod's decision DOM that runs the snippet.
- **Prod hooks the snippets rely on** (2026-11-02 dump): route
  `/decision/{tenderRequest}` (`user.offers.decision`); consumer cards are
  found by the footer's distance row `div.rounded-b-lg
  div.flex.text-xs.text-left.mb-4` (none on `B2BOfferCard`); a card is open
  for a decision while it has a `<button>` starting "Hyväksy"; the help
  banner is the `<section>` holding `<h5>` "Tarvitsetko apua?". The card's
  `dealerInfo` footer branch is dead (nothing sets `offer.dealerInfo`), so
  only the default footer is handled.
- **Tracking:** prod already sends VWO events `offerAccepted` (primary),
  `allOffersRejected`, `sendNegotiation` from `OfferActions.vue`; v2's
  snippet adds `sellerProtectionOpened` and `sellerProtectionContactClicked`
  with the app's own queue polyfill (`useVwo.ts`).
  Since the 2026-11-05 dump prod also stores a logged-in seller's VWO arm
  on the account when VWO applies it (`vwo-exposures` → `features`, only
  for tests not declared in `VwoExperiment`) and keeps it across devices, so
  this front-end test needs no exposure tracking of its own; B6 says so.
- **When (all arms):** per card, while it shows an accept button; v1/v3 while any
  card does. The gate reads the Finnish "Hyväksy", so the bar's English
  reading aid hides every arm (prod's page is Finnish only). So a final offer's rejected second card gets no v2 row. Hidden
  on the warm-up (nothing rendered yet), accepted, rejected and no offers.
- **`v1`:** `<section id="av-sp-v1">` after the offer cards' section, the
  page's plain white container (`p-5 rounded-xl`, no border, as
  "Tarjouskilpailun tulos").
  Third pass (2026-11-05, Jussi): two equal halves from prod's `md` (768px).
  Left a logo panel, slate-100 with 8px corners and 24px padding: shield 48px
  (the result block's seal size) over "AutoVex-turva" Barlow 700 24/30
  slate-800, then a blue check-bold + "Ilmaiseksi sinulle" (DM Sans 14
  slate-700), which answers "do I have to opt in or pay?" (Jussi picked it
  short; "Tukenasi maksutta" would repeat the headline's "tukenasi"). v1's
  shield carries the "A" of the AutoVex logo (`assets/logo-fi.svg`'s first
  glyph) in white instead of the check, in both variants.
  Right the headline Barlow 700 20/27.5 black and body DM Sans 16
  slate-700, left-aligned, vertically centred. Below 768px the panel spans
  the width above the text. **Rule: same parts as the result block
  (Informed decision's "Paras hinta autostasi on nyt selvillä!": 48px mark,
  20px headline, slate-700 body), unique layout.** Measured 720×202 at 1024
  (halves 328 each), 327×409 at 375. Earlier passes: an outlined card with a
  notched ribbon (in git, `e09805f`), then a centred stack (uncommitted, not
  kept).
- **The middle iteration, not kept:** a containerless seal on the page
  background, "Voit hyväksyä tarjouksen turvallisin mielin". Jussi: it
  repeated the hero ("Nyt on aikasi toimia! Hyväksy tarjous, niin autoliike
  ottaa sinuun yhteyttä"), which is what led to `v2`.
- **`v2`, a row in each offer card + a modal** (third pass, 2026-11-05,
  Jussi). The snippet inserts `<button class="av-sp-row">` right after each
  acceptable card's distance row (`margin:-8px 0 16px` against that row's
  `mb-4`, so no prod class is touched). The row follows the card's fact rows:
  22px icon (v1's shield with the logo "A"), 12px gap as prod's `mr-1` +
  `gap-2`, DM Sans 12, "AutoVex-turvattu" semibold slate-700, underlined. It
  opens the snippet's own modal (`.av-sp-modal`, z-index 1000): prod's Reveal
  shell at 512px with NegotiationGuidance's title row, as OP routing's coupon
  on success.html transcribes them. Content: shield + "AutoVex-turva" title;
  "Asiantuntijamme ovat tukenasi koko kaupan ajan, ennen tarjouksen
  hyväksymistä ja sen jälkeen."; "Autamme esimerkiksi näissä asioissa:" +
  the five topics; "Ota yhteyttä asiantuntijaamme" (closes, scrolls to the
  help banner, left out while it is hidden); last, under a slate-200 rule,
  "✓ Ilmaiseksi sinulle" to close the promise. ×, Esc and overlay click
  close; focus to × on open, back to the row on close; body scroll locked.
  Measured 512×422 at 1024, 343×430 at 375. Earlier passes, in order: a
  white pill under the hero (git `e09805f`), then a branded line under the
  hero folding out prod's ContextHelp like the photo tips (not kept).
- **Copy rules (Jussi, Oskari):** never name a risk; topics are phrased as
  subjects we help with. Speak to certainty for accepting, not to what our
  process or the buyer makes necessary. Claude's draft; EN in
  `decision-i18n.js`.
- **What sellers are unsure about** (Oskari, Kasper, 2026-11-04): before
  accepting, replacement car / trade-in, delivery or pickup schedule, price
  ("why this offer"), trust in the dealership, rarely a remaining car loan;
  after accepting, mostly timing (when the dealer calls, when they pay). A
  dealer renegotiating after acceptance happens, but AutoVex is not party to
  the deal, so nothing here may promise help with it.
- **Related:** findings DEC-09 (nothing says who buys the car). Timo (PM) has
  his own local prototype of the idea; not used as the base.

## Klaviyo consent — completed (December 2026)

**Everything below is the record.** The setting shipped in the 2026-12-09
build with production's `ASwitch` (36 × 20px, `bg-blue` on, `bg-slate-500`
off, `bg-slate-300` while saving, a 14px knob moving 16px) inside a `label`
row (`flex items-center justify-between gap-4 text-base font-medium
text-black`, `cursor-not-allowed` while saving); `profile.html` transcribes it
and the arm is gone. The Events section "Klaviyo — marketing consent" stays,
for every visitor. The notes below about the car-pickup switch describe the
design, not what shipped.

Started 2026-11-11 from the developers' plan doc ("Klaviyo Consent and Data
Retention Plan", by Esa, who is the same person as the doc's byline Ehsan) and
the Slack thread around it. Most of that plan is back end (deleting a person's
Klaviyo profile at erasure, an export for marketing's cleanup, dropping the
`marketing_permission` column, billing). Two parts reach the seller, both on
`profile.html`, and `v1` was our best-knowledge version of them. **The email
change shipped in the 2026-12-03 snapshot** (with the Klaviyo profile deletion
at erasure, back end only), so control has it now and `v1` adds only the
consent setting. Control is prod (see **Account menu and profile page**).

- **Consent (the plan's decision 2, open).** Jaakko's answer in Slack: link
  Klaviyo's preference page, or, if that is not good enough, keep the checkbox
  and integrate it with Klaviyo's API. Klaviyo's docs say a person's preference
  page link exists only inside Klaviyo's own emails, so `v1` is the checkbox:
  - moved out of the details form into its own section, "Markkinointiviestit"
    (`profile.consentTitle`), between the details and the password, shaped like
    the password section (h2 `text-2xl font-bold text-center my-6`, hr
    `my-6 border-gray-100`), with prod's checkbox label;
  - **a switch, not a checkbox** (Jussi, 2026-11-11): a switch takes effect at
    once, a checkbox reads as something a save button confirms, and the
    section has none. **It is prod's switch exactly as it looks elsewhere**
    (Jussi, after two detours): the button inside `elements/SwitchRow.vue`,
    the dealer negotiation form's car-pickup switch, with its markup and
    colours as they are (track `bg-blue-600` on, `bg-slate-400` off,
    `bg-slate-300 opacity-90 cursor-not-allowed` disabled, white knob
    `translate-x-1`/`translate-x-5`). Prod has no switch atom in `@app`, and
    `SwitchRow` always draws an outlined row (`rounded-md border px-4 py-1.5`,
    lime when on unless `highlightWhenOn` is off), which Jussi does not want,
    so the row is left out: label left, switch right, nothing around them.
    The other prod switch, `partials/ToggleSwitch.vue` (dealer saved-search
    notifications), is a different design and has no switch role or keyboard
    use (findings DS-07). **Do not recolour the switch** to the brand kit: tried
    and reverted, Jussi wants the switch identical to the dealer's. Two
    additions only: `gap-4` between label and switch and `shrink-0` on the
    switch, since the long label squeezed it from 48px to 38px. The label is
    black (brand kit) rather than `SwitchRow`'s `text-gray-900`. Clicking the
    label or the switch toggles it; the switch is a button, so Enter and Space
    work natively. State classes are hand-written (`.kc-track`, `.kc-knob`),
    since they change after first paint;
  - read from Klaviyo when the page opens ("Haetaan asetusta…"), on only when
    subscribed (Klaviyo's unsubscribed and never-subscribed both show off);
  - saved straight to Klaviyo the moment it is switched, the switch moving at
    once and disabled (prod's disabled look) while it saves, then toastr success "Asetus tallennettu." or, on failure, the switch
    moves back and an error toast says so;
  - when Klaviyo does not answer the read, the switch is hidden and one line
    says the setting could not be fetched. A switch shown off there would claim
    the person is not subscribed.
  - "Päivitä" no longer sends `marketing_permission`.
  - **Single opt-in is assumed.** With double opt-in, ticking only sends a
    confirmation email and the page would need a waiting state; marketing has
    not answered.
- **Email change (the plan's decision 12): SHIPPED in the 2026-12-03
  snapshot**, word for word, so it is control now and no longer part of `v1`
  (see **Account menu and profile page → Changing the email**). What `v1`
  designed and prod built alike: "Päivitä" with a new address saves the name
  and phone, keeps the field on the address in use, toasts
  `app.profile.email_change_pending`, and a red line under the field
  (`app.profile.pending_email`, Jussi's wording) names the address waiting; the
  link toasts `app.profile.email_changed`. Where prod answered the spec's open
  question 4: the link lasts 60 minutes, a used, replaced or expired one opens
  the generic 403 error page, and the old address gets no notice. Not built:
  the Klaviyo move (the plan's phase 5), so Klaviyo is not told about the
  change (spec question 7).
- **Events:** "Klaviyo — marketing consent" (v1 only) sets the person's state
  in Klaviyo (subscribed, unsubscribed from an email, never subscribed) or
  makes Klaviyo stop and start answering; each action reads the setting again.
  "Email change" (every arm) opens the confirmation link and clears the
  change limit. State is `store.klaviyo`
  (`status`, `unavailable`), seeded from the funnel's box: the funnel
  subscribes a ticked email and does nothing otherwise.
- **Not built:** the complete-profile page (same checkbox, reached by a
  logged-in user with no phone, which a verified seller always has), and
  anything about what an
  unsubscribe stops. Jussi expects unsubscribing from marketing to leave
  transactional emails (offers, negotiations) untouched; that is being
  confirmed with the developers, since Jaakko's answer was that no Klaviyo
  flow is marked transactional.
- **Copy:** `profile.consent*`, `profile.email*` in `translations.js`.
  **Final, approved by UX (Jussi) on 2026-11-11**, with the confirmation
  email's texts on the spec; it ships as written and the spec says so in
  every status chip and above the strings table, so a developer's Claude does
  not ask for copy confirmation. Origins: `emailPendingToast` and the email are
  the developers' wording (the email body reworded by design),
  `emailPendingNote` Jussi's, the rest Claude's. EN is a reading aid. Not yet
  written and not covered by the approval: the expired or used link page and
  any notice to the old address (open question 4).
- **Spec page** `design-specs/klaviyo-consent.html` (2026-11-11), written so the
  developers miss no status message: one section per change (the setting, the
  email change, the confirmation email with the suggested body tweak as a
  diff), static replicas of every state and toast, and **one table of every
  message and string** with where it shows, an EN gloss and its source. Its
  copy is static, so a copy change in `translations.js` must be made in the
  spec's tables by hand too (the sync rule).

## Decision page survey - live (VWO + Contentsquare)

A Contentsquare survey (Voice of Customer, the Hotjar successor) on the
consumer decision page, to hear what is on a seller's mind while deciding,
without distracting them. Live in production since 2026-12-01. Jussi owns
both settings; no developer work and no app code.

- **How it works.** VWO campaign #124 "C2B decision page survey -
  Contentsquare trigger" (A/B, Control 1 % / Variation 1 99 %, pages
  `https://autovex.fi/decision/*` and `https://staging.autovex.fi/decision/*`)
  runs `vwo/c2b-decision-page-survey.js`. While a consumer offer card (found
  by its distance row; business cards have none) shows a button starting
  "Hyväksy", it puts `<section id="c2b-decision-page-survey">` directly before
  the FAQ section (found by its heading) and sends `hj('event',
  'c2b-decision-page-survey')` once. When no card can be accepted it removes
  the section, so the OP banner can take the slot. `:empty { display: none }`
  keeps an empty section from adding the grid's 48px gap (no statistics
  consent, already answered). The 1 % control exists only because a VWO A/B
  cannot send everyone to one arm; #124 is a placement, its results are not
  read. Edit the file and the campaign together, then run
  `node bin/vwo-spec-sync.mjs`.
- **The survey.** Contentsquare "C2B decision page survey", type **Inline**,
  Position on page `#c2b-decision-page-survey`, event `c2b-decision-page-survey`
  (events override the URL rule `/decision/`), one optional Long text
  question "Anna palautetta: Mietityttääkö jokin päätöksenteossa?" (Jussi,
  2026-12-01), thanks "Kiitos vastauksestasi!", buttons "Ohita" / "Seuraava"
  (Contentsquare's Finnish system text), colour #0B6DFF, frequency "Once per
  response", Connect responses with analytics data **Automatically** (since
  2026-12-03; it was Never at launch, so the first responses have no replay),
  screenshot off. Restyling needs Contentsquare's Pro plan; Jussi accepts its
  own look and spacing.
- **Replays need two settings, not one.** Linking a response to its replay
  needs the survey's Automatically AND a recorded session. Contentsquare's
  project-level **Replay targeting** (Settings → Replays, carried over from
  Hotjar) starts a replay only on URLs matching a rule: the ad creation funnel
  (`/tarjouspyynto`, set in the Hotjar days to save session quota) and, since
  2026-12-03, the decision page
  (`^https://(www\.)?autovex\.fi/decision/[^/?#]+/?([?#].*)?$`, regex). Without
  that rule a decision-page session is recorded only if it passed the funnel,
  which a seller arriving from an email days later does not. Not yet checked:
  whether the rule fires when the seller reaches the decision page from the
  offers page (an in-app navigation, no page load). Contentsquare asks that
  visitors are told responses may be linked to analytics data; whether the
  privacy policy covers it is for its owner, not settled here.
- **Who sees it, tested on staging 2026-12-01** with mock sellers (Filament →
  Tender Requests, C2B, status "Inactive" with offers and an end within the
  last day; "View as Seller (Incognito)"): shown with offers open and after
  "Katso tulokset"; not on the warm-up, after accepting, with no offers, or for
  business sellers. Removal on an in-page accept/reject, expired offers and
  phone width were checked in the prototype only. Contentsquare loads only
  after statistics consent (GTM, `analytics_storage`).
- **Staging works, previews do not.** Staging's app pages load GTM, Cookiebot,
  Contentsquare (the same site as production) and VWO; the staging front page
  does not. Preview environments set `GTM_CONTAINER_ID: "false"`. VWO campaign
  #114 "Offers staging text" greets visitors of staging's `/offers` with
  "Greetings wizard!"; it is someone's VWO check, not ours.
- **Risk:** the hooks are copy (the "Hyväksy" button text, the FAQ heading).
  If production changes either, the survey silently stops appearing.
- **History, so it is not re-proposed by accident:** drafts had a required
  1-5 star rating ("Miten arvioisit palvelumme?") and were planned first as an
  Embedded survey in a developer-added element, then (2026-11-30, "no
  developer work") as a popover after scrolling halfway that reached every
  state. VWO placing the element (Jussi, 2026-12-01) replaced both; the rating
  was dropped before launch.
- **Prototype:** `v1` loads the live VWO file from `<head>`, with a proto `hj`
  that draws the mock (`decision-survey.js`, `DecisionSurvey.render`) into the
  placeholder on the campaign's event, so the proto shows exactly where and
  when production does. Answers persist in `autovex_decision_survey`; Reset and
  `?fresh=1` clear it. Events → Decision page survey forgets or logs answers.
  EN gloss in `decision-i18n.js`.
- **Spec** `design-specs/decision-page-survey.html` is the record: who sees
  it, the VWO settings and code (pasted by `bin/vwo-spec-sync.mjs`), the
  Contentsquare settings, checking and stopping, every string. Its copy table
  is static (the sync rule).

## Dealer impressions - A/B test (scope agreed)

Started 2026-11-30 (Jussi): show the seller how many dealers saw their car,
whether or not they made an offer. (It began as PDV opens, "Kiinnostuneet";
the team switched it to real impressions, "Nähty", on 2026-12-01, renamed "Nähneet ostajat" the same day.) **An A/B test** (Jussi, 2026-12-01): do sellers who
see it accept offers more often? Two parts, and the spec says so first:

- **Part 1, everyone, stays whatever the test shows:** one component for the
  auction's figures row in the current library, replacing the offers page's
  timer-box grid (`Timer.vue`) and `AuctionInsights.vue`'s `dl` on both decision
  pages (C2B, and B2B with its `Hintavaraus` cell). Labels top, icon LEFT of a
  BOLD value, framed row; decision-page labels become `Tarjouksia yhteensä` ·
  `Tarjoajat`; the chart's top line goes. Part 1 is live before the test, so
  both arms share the component and the test measures the figure alone
  (Jussi confirmed, 2026-12-01; the component stays whatever the result).
- **Scope agreed with the team** (Jussi, 2026-12-01): the Asana ticket ("Show
  dealer impressions on the decision page") covers the decision page; the team
  accepted UX's widening, the component replacing the legacy rows wherever
  they render (offers page, both decision pages, C2B and B2B). No longer a UX
  proposal; the spec's scope note says "agreed". The design ticket is a child
  of that ticket and covers only the component and its C2B/B2B support.
- **The figure is real impressions** (team, 2026-12-01): unique dealer (buyer)
  users who saw the car card while browsing during the auction; bidders always
  count, AutoVex staff and sales advisors never (the ticket's exclusion).
  Label **`Nähneet ostajat`** (Jussi, 2026-12-01; was `Nähty`, and before
  that `Kiinnostuneet` for PDV opens, dropped). Prod already
  records impressions (AVA `impression`) and the back office shows distinct
  dealer accounts daily; the seller resource's unused `impression` field is
  raw, not unique. **Open question 1 in the spec, Jussi's:** can impressions
  be counted accurately and close to live on the offers page, so a waiting
  seller sees "Nähneet ostajat" tick up (UX welcomes the engagement)? If not, the
  figure shows on the decision page only. The ticket's secondary metrics
  (negotiations started, rejections) are not in the spec.
- **Part 2, consumer sellers in the variant:** a third cell, **`Nähneet ostajat`**,
  prod's `eye` sprite icon (Jussi's pick, unused in prod so far), path
  verbatim in `vue-tests/src/utils/iconRegistry.js` with its own `0 0 24 24`
  viewBox. **Business sellers never see it** (Jussi, 2026-12-01), though the
  component has it: their row is three cells, `Tarjouksia yhteensä` ·
  `Tarjoajat` · `Hintavaraus`. The component shows at most three cells.
- **Arms:** `control` = prod today (offers page renders AuctionStats with
  `data-layout="today"`, prod's Timer look: icon right, regular weight; the
  decision `dl` with prod's own classes, no padding or slate colours), `v2` =
  the test's control (aligned row, two figures, both pages), `v1` = the test's
  variant (aligned + `Nähneet ostajat`). `DI_ARM` / `DI_V1` / `DI_ALIGNED` in both
  pages; decision.html's `statsGrid` is `DI_ALIGNED` alone since the
  2026-12-11 cleanup.
- **AuctionStats gained** `layout` (`aligned` default, `today`). At most three
  cells; stacking 2 below 220, 3 below 320, the row's own width.
- **`Hintavaraus` takes prod's `cash` icon** (Jussi's pick, 2026-12-01; used on
  the dealer dashboard). It is a STROKED glyph, so `iconRegistry.js` has
  `iconStrokes` and `UiIcon` draws a stroked path for it (a fill would be a
  blob). It replaced `ph-fill-coins` in AuctionStats; `dist/auction-stats.js`
  and `dist/gallery.js` rebuilt (the gallery build's `dist/style.css` was
  restored, the known shared-file clash).
- **The spec names no other initiative** (Jussi, 2026-12-01: devs know only
  this one). It is a build brief: In short with an impact table, The test, Part
  1 (inventory, what to build, component table, states, three places Today /
  After), Part 2, Icons (eye source inline), The data, strings, acceptance
  criteria, open questions, prototype links. Replicas are built by one script
  from cell lists.
- **What this row has held before** (prod history, checked 2026-12-01): the
  offers page had a third cell, `Noutopalvelua tarjoavat` (truck icon, offers
  with pickup), early 2025, commented out by spring 2025 and its markup removed
  2026-02; `AuctionsProgress` still passes `offersWithDelivery`, which nothing
  shows (the spec lists it as clean-up). The consumer decision row had
  `Odotettu hinta` until the asking-price test's promotion (2026-09). B2B shows
  `Hintavaraus` today. A separate `StatisticsCard` (`Ilmoituksen nähnyt` /
  dealers / offers) was unused from mid-2024 and deleted 2026-03.
- **Mock figures** (invented): `PROTO_AUCTION.endedViewers` 61, offers.html
  `LIVE_VIEWERS` 47, `NO_BIDS_VIEWERS` 12. `?viewers=` (Events → Auction —
  dealerships → Saw the car card, v1 only) on both pages; offers.html pins
  `sharedViewers` beside `sharedOffers`/`sharedBidders`, and the figure is
  clamped to at least the bidders everywhere.
- **What prod has** (2026-11-25 snapshot, unchanged in 2026-12-03): AVA records `impression` (teaser
  visible in a dealer list) and `click` (teaser click, and the offer/auto-bid
  buttons) per tender request. `UpdateTenderRequestAnalytics` writes daily
  distinct-user counts to `tender_requests.analytics_data`, shown in Filament as
  Impressions / Clicks, only for auctions ended in the last 24 h.
  `UserTenderRequestResource` already sends the seller an `impression` field
  (all teaser impressions, not distinct, cached 1 h) that nothing reads; the
  string `auction.auction_details.impression` "Ilmoituksen nähnyt" is a leftover
  of a statistics card deleted as unused in March 2026. `buyers` counts dealer
  USERS (`tender_offers.user_id`), so distinct clicking users is the same unit.
  Gap: opening the request from a link (not a teaser) records no click unless
  the dealer bids.
- **Copy:** Claude's draft, Finnish inline in both pages (no translation
  key); EN gloss `Nähneet ostajat` → "Buyers who saw it" in `decision-i18n.js`. Open (spec): live
  counting on the offers page, how the gap to bidders reads on the decision
  page, the early-auction zero, no-offers.

## Mandatory service book photos — `v1` + `v2` (flow agreed)

Started 2026-12-08 (Jussi): require service book photos before a consumer ad
is published, and measure what it costs in funnel completion. Decided
2026-12-09 with the PM (Timo): a **hard block**, not a confirmation (prod
already asks "Lisäsitkö kuvat huoltokirjasta?" in a new ad); **who** = service
book type paper, or both paper and digital (digital, "En tiedä" and "Ei
tiedossa" stay out); the **5-photo minimum copy ships to every seller before
the test**, so the test measures the service book rule alone. C2B only. The
deciding metric is the PM's call; the spec carries design's suggestions.
All new copy is Claude's draft; Jussi checks it in the proto.

- **Arms** (registry `mandatory-service-book-photos`): `control` = prod;
  `v1` = change 1, the test's control; `v2` = `v1` + change 2, the test
  variant. Same shape as Dealer impressions.
- **The rule lives in `photo-rules.js`** (`window.PhotoRules`), loaded after
  `proto-mode.js` and before `funnel-guard.js` on the five funnel steps, and on
  `success.html` and `submit-loader.html`. `missing(s)` = `{ photos: total < 5,
  serviceBook: v2 && eligible && !rejection && no huoltokirja photo }`;
  `publishable`, `message` (the endpoint's 422 message: "Lisää vähintään 5
  kuvaa", "Lisää kuvat huoltokirjasta", or the combined "Lisää vähintään 5
  kuvaa, mukaan lukien huoltokirja") and `attemptPublish`, which stores
  `s.publishToast` on a refusal.
- **Where it runs:** a first publish (`contact.html`), and the photos step's
  Jatka during a seller edit before review (prod's edit save runs the publish
  rules). Not on a rejected draft's re-publish (`recordPublishAttempt` keeps
  prod's rule because `serviceBookRequired` is false while `s.rejection` is
  set), and not on a new ad's photos step.
- **Change 1 (`v1`, `v2`):** the description ends "Vähintään 5 kuvaa
  vaaditaan." (prod's B2B description sentence); "Ohita kuvien lisäys?" says
  "…emme voi julkaista myynti-ilmoitustasi ennen kuin olet lisännyt vähintään
  5 kuvaa." (myynti-ilmoitus from the terminology table, where prod says
  tarjouspyyntö; flagged as open).
- **Change 2 (`v2`, eligible):** the description's sentence becomes
  "…vaaditaan, mukaan lukien huoltokirja." (Jussi, 2026-12-10), the one
  phrase for the requirement: the skip modal and the both-missing refusal
  end "…lisännyt vähintään 5 kuvaa, mukaan lukien huoltokirjan" (object
  form after "olet lisännyt") and the combined endpoint message is "Lisää
  vähintään 5 kuvaa, mukaan lukien huoltokirja". The Huoltokirja label's row
  carries a red reminder "Muista myös nämä!" (`photos.serviceBookReminder`,
  Jussi's copy; red-500 14px like the funnel's field errors,
  `.service-required`) from the start, and the help line stays prod's
  (Jussi, 2026-12-10: the earlier "Pakollinen." in the help line was not
  visible enough; "Pakollinen tieto" there was tried and replaced). The
  refusal's first paragraph has three versions (`success.photoErrPrimary*`),
  the toast is the endpoint's message, and back on the photos step (from the
  refusal's "Lisää kuvat", or a refused edit save) prod's `images-error` line
  shows it above the sections and the Huoltokirja section is marked as prod
  marks a field with an error: its dashed border red-500, fill red-500/10,
  `aria-invalid`, scrolled to the middle of the screen by the funnel's own
  scroll (`.section-container.is-missing`, hand-written; no animation, see
  **Field errors** below). Both go when that section gets a photo.
- **Prod's publish toast is now in control too** (it was a proto gap): a
  refused publish shows prod's error toast with "Lisää vähintään 5 kuvaa"
  (`tenderDraftRepository.js` toasts a 422's `message`). One-shot, via
  `store.publishToast`.
- **Seed car → Photos** gained "No service book photos" (`?photos=no-service-book`):
  every seed section but Huoltokirja, still above the minimum.
- **The spec has two parts** (Jussi, 2026-12-10): Part 1, the update for
  every seller (change 1, its own ticket); Part 2, the A/B test (who, when,
  change 2, how the test group stays with the draft, metric suggestions).
  Cross-device notes, checked against the 2026-12-07 build: the VWO group is
  saved on the draft (and a logged-in seller's account), never on the tender
  request, and draft links pass it to a second device. Two edge cases (the
  draft keeps the latest group a browser reports; VWO code needs statistics
  consent) are left to the developers, not design work.
- **Not built:** prod's bundled photos field (only drafts whose every photo an
  advisor added; that path is left as prod).
- **Flow agreed with the PM** (Jussi and Timo, 2026-12-11), and the spec
  opens with it as eight plain steps (0 to 7), then **the paths compared
  with production today** (one table: production, control, variant per
  seller situation), the screens, **What to build, in order** (stage 1 the
  minimum for everyone, stage 2 the rule behind the test group, stage 3 the
  test; items D1–D6, P1–P4, J1–J4 tagged by owner) and **Analytics: notes
  to consider** (who to compare, three numbers, what to record per draft;
  prod already records that the refusal screen was shown, not why): goals
  and design deliverables, never an implementation plan. The hypothesis (Jussi's):
  every variant ad under the rule reaches the advisor with service book
  photos, so fewer are rejected for ad quality; the spec's metric
  suggestions lead with ad-quality rejections per reviewed ad.
- **The way back from the refusal is prod's** (fixed 2026-12-11): photos,
  then price and contact (both filled in), then publish, as prod's
  `providingImages` always goes on to the additional info step. The proto had sent
  `photos.html?from=success` straight back to `success.html` since the
  initial prototype, a proto-only shortcut in control too. A refused publish
  now sets `store.publishBlocked` (`PhotoRules.attemptPublish`, cleared by
  the next successful attempt), which `funnel-guard.js`'s test-mode lock
  reads, so adding the missing photo does not count as submitted.

## Refused link page — shipped, prod's `OVerificationLinkRefused`

Designed 2026-11-20, **shipped in the 2026-11-24 snapshot** with the change
that binds every draft verification link to the address it was sent to. A
refused link used to land on the empty ad form; it now opens this page.
`refused-link.html` transcribes prod's `pages/email-verification-link-refused`
and its organism `OVerificationLinkRefused`; the spec page is the record.

- **Which links are refused** (`VerifyTenderRequestDraftEmailController`): a
  bad or expired signature, a deleted ad, a link for an address the ad no
  longer has (changed on the waiting screen or the contact step), and the
  address of a deleted account. A draft id that matches nothing gets the page
  with a 404. A visitor logged in as the ad's owner is sent to the ad in the
  funnel instead, unless the ad is gone.
- **Three versions, picked by the ad** (`EmailVerificationLinkRefusal::forDraft`):
  a published ad whose account exists → log in, even when expired; an ad that
  is gone (deleted, expired, no email, account deleted) → new ad; an ad with an
  account → log in; any other open ad → new confirmation email. Scenarios:
  `login`, `resend`, `resend-sent`, `resend-limit`, `new-ad` (expired, car
  shown), `new-ad-gone` (no car), `load-error` (prod's `Message` error alone,
  no logo). `email-change` is the profile's email-change link, which is not in
  production yet; it stays, labelled so, until that change ships.
- **Plate and mileage** (`VerificationLinkRefusalResource`) show unless the ad
  is deleted, its account deleted or it has no email. The masked address
  (`ma****@ex****`) goes only to the resend version.
- **Resend** is prod's `SendDraftVerificationEmail`: three verification emails
  per ad and address in ten minutes, ten per address in an hour. The fourth
  press shows `auth.email_login.too_many_attempts` in `Message`'s error box
  above a primary button again; after a send the button becomes an AButton
  link. Here only the page's own sends count (prod counts every verification
  email the ad got). The inbox notice opens `success.html?emailVerified=1`.
- **Links:** "Takaisin etusivulle" is AButton `link` (blue-600, 16px, no
  weight, no arrow), shown except on the new-ad version; the new-ad button goes
  to prod's `path.tender_request` (the funnel's plate step), here the front
  page.
- **Not modelled:** a refused link to an open guest ad sets a session flag, so
  the next contact-step save in the same browser sends a fresh link even with
  the address unchanged.
- `?embed=1` hides the bar and the inbox, for the spec's iframes.
- Copy `refusedLink.*` is prod's `tenderform.email_verification.refused_link.*`
  plus the strings listed in `translations.js`. Prod has no English. The
  spec's strings table is static (the sync rule).

## FI/EN on a page that hardcodes its copy — `proto-i18n.js`

**The decision page can be read in English, and the mechanism is opt-in per
page** (2026-09-24, for team ideation). `i18n.js` only reaches nodes carrying a
`data-i18n` key, and `decision.html` has **four** — it builds nearly all its
markup in JS with the Finnish inline, deliberately, because the page is a
transcription of prod and the Finnish has to stay diffable against a dump.

So `proto-i18n.js` translates the RENDERED TEXT instead. A page registers a flat
`{ finnish: english }` dictionary plus a few regex `patterns` for strings that
carry a figure, and a DOM pass swaps text nodes and the `title` / `aria-label` /
`placeholder` attributes. **`decision-i18n.js` is the only dictionary today**
(~90 entries).

**It is a reading aid, not an i18n layer.** Same category as the spec pages'
English glosses: none of the English is approved copy, and prod has no English
at all for some of it (`tender.rejection_reason_for_seller.*` has no `en` entry
in any dump). Do not grow this into the funnel's translation path.

**Migrating another page is one file and one script tag** — write its dictionary,
call `register`, and the bar's **Language** row appears there on its own. A page
that registers nothing renders no control and pays nothing; verified on
`offers.html`, which has neither.

**Three things make it work, and each is load-bearing:**

- **A WeakMap of the original Finnish, keyed by text node.** Translation is
  destructive, so switching back needs the source — and every later pass reads
  the stash rather than the screen, which is what makes the pass idempotent in
  both directions. Entries die with the nodes, which a re-render replaces
  anyway.
- **A MutationObserver on `body`.** This page rebuilds whole sections on almost
  every interaction, so a one-shot pass would translate once and lose it.
  Observing is safe precisely because the pass is idempotent: our own mutations
  produce text no key matches.
- **`protoI18n.set()` DROPS `?lang=` from the URL.** `getLang()` ranks the URL
  param above the stored value, which is right for a pinned link and fatal for a
  control on the page: loaded with `?lang=en`, every `setLang` was overruled on
  the next read and the selector snapped back. It uses `replaceState`, not a
  reload, so an open modal and a simulated negotiation survive the switch.

**What was already bilingual and is NOT in the dictionary:** the FAQ
(`faq-content.js` carries both languages and the page re-renders it on
`av:langchange`) and the nav (`site-nav.js` uses `data-i18n`).

**The decision page has no language select in its footer any more** (2026-11-12):
it uses the app's short footer (`app-footer.js`), which, like prod's, has
none. The bar's **Language** row is the switch there.

**ON MOVING THE OTHER PAGES' SELECTOR TO THE BAR — I partly disagree, and the
split is by surface.** On the decision page a switcher is proto chrome: prod's
consumer app pages have none, and the audience is the team. On the marketing
pages and the funnel it is **product UI** — prod offers FI/EN there and the
seller chooses — so moving it to the bar would hide a real product control from
user tests, where the bar is gone by design. Keep it in the footer there; put it
on the bar wherever prod has no switcher.

**Untranslated strings stay Finnish**, which is the right failure: one Finnish
line among English reads as a gap to fill, where a half-translated page reads as
broken. Coverage was checked by sweeping the rendered DOM for `ä`/`ö` after
switching — zero leftovers in `control`, `v1` and `v2`, with every triage branch
open and the negotiation modal up.

**Adding proto-only UI:** prefer putting it on the bar. If it must be its own
element, mark the root with `data-proto-dev` AND skip building it when
`!window.protoDev`. The CSS rule (`[data-proto-dev]{display:none !important}`)
is a safety net; not building it is the actual fix.

**Guard placement matters.** `if (!window.protoDev) return;` must sit inside the
panel's own IIFE, never in an enclosing function that has page logic after it.
Two pages broke this way during implementation — `details.html` would have
skipped `updateCard()`, and `decision.html` rendered no state at all until the
panel was wrapped in its own IIFE.

**`?scenario=` and initiative params still work in test mode.** URL carries the
state; only the chrome is gated. That is how a moderator pins a participant to a
starting state they cannot navigate out of.

## Additional info step — prod's `AdditionalInfo.vue`, `price.html`

The step that used to be "Hinta" (2026-12-17 build). Both price questions, the
optional estimate and the required asking price, are gone for every consumer
seller, along with the step's title and text. What is left is the illustration
and the intent question, and the step bar reads **"Lisätiedot"**. B2B keeps its
own price step.

- **The ad's price is AutoVex's, never the seller's.** `PublishDraft` fills an
  empty `asking_price` once, at publish: the advisor's estimate for a reviewed
  ad, the GT-X estimate otherwise. A price a client sends is ignored.
- **No estimate → always review.** `RouteDraftOnPublish`'s last rule sends an ad
  without one to review, over every other rule, because there is nothing to
  fill the price with. The estimate comes with the vehicle lookup and is never
  recalculated from what the seller types, so the proto sets
  `store.noPriceEstimate` when the lookup is Not found (details step, or Seed
  car → Car details) and `isReviewable` honours it. A forced Review outcome
  still beats it.
- **No way back for a missing price.** The publish no longer asks for one, so
  the funnel's return to the price step ("Kerro vielä pyyntihintasi: Pakollinen
  tieto") is gone, in a new ad, an edit and a rejected ad alike.
- **What went in the proto:** the price fields and variants, the `price.*`
  copy, `store.priceExpectation` / `askingPrice` / `askingPriceRefused`, Seed
  car's Price row, the step's two scenarios, and the decision page's offers
  following a typed price. They are fixed around a 12 000 € estimate now;
  Events → Auction — dealerships → AutoVex estimate (`?asking=`) changes it.
- **The file is still `price.html`**, and the step's internal names
  (`data-step="price"`, `priceVisited`, `steps.price`) are unchanged, so links
  keep working. Old `?scenario=asking-price|price-estimate` and `?price=` links
  open the step and do nothing else.

## Review segment — will this seller be called?

Prod computes ONE boolean and hands it to the frontend as `can_review`. **Treat
the decision as general, not as "the Filament filters".** Filament is only how it
is decided today; the team's plan is a wider decision engine, and the consumer
seller flow makes no distinction about where the decision was made — same two
paths either way. Model the outcome, never the mechanism. Today's chain:

```
TenderRequestReviewSettings (Filament: enabled, fuel_types, min/max_model_year,
min/max_mileage)  →  EvaluateDraftForReview  →  Resource: can_review
```

The settings are a **whitelist** (`ReviewIfPreferredSegment` validates the car
falls INSIDE the band), so a high-mileage or old car is NOT review-called. As of
the 2026-09-07 dump that rule delegates to `TenderRequestReviewSettings::matches()`
— same band, moved so the engine below can share the gate.

**A review qualification ENGINE now exists, in ghost mode, and there is nothing
to do about it in the proto** (team's call, 2026-09-07). Recorded because the
machinery is easy to over-read:

- New in the 09-07 dump: `app/Services/ReviewQualification/`, `ReviewEngineMode`
  (`disabled` | `evaluate` | `enabled`), `ReviewEngineObservation` on the
  **analytics** connection, `WhitelistSegment`, `RecordEngineObservation`, and
  `config/review-qualification.php`. Decisions come from a **Lambda** and are
  `review` or `auto_publish`.
- **The pipeline SPLIT in two.** `EvaluateDraftForReview` — legacy rules only —
  still produces `can_review` for the funnel. The new `RouteDraftOnPublish` runs
  the same rules **plus the engine** and is what `PublishDraft` calls. So the
  funnel's answer is computed from the filters and the real routing happens at
  publish.
- **Ghost mode means the filters still decide.** In `evaluate` the engine records
  what it would have done and returns the legacy decision. The intended next step
  keeps the filters in priority and lets the engine add fidelity *within* what
  they already allow — it is not a replacement. **Note for whoever turns the dial:
  the code does not yet express that.** In `enabled` mode `DecideViaQualificationEngine`
  returns the engine's answer for the live slice without calling `$next`, so it
  would OVERRIDE the segment rather than refine it, and `live_percentage` only
  applies in that mode.
- **THE DIAL IS IN THE BACK OFFICE NOW, NOT IN THE ENV** (2026-09-16 dump).
  `engine_mode`, `live_percentage` and the four whitelist parameters moved out of
  `config/review-qualification.php` into `App\Settings\ReviewAlgorithmSettings`,
  and `DecideViaQualificationEngine` reads that object rather than `config()`.
  They are edited in Filament on **Tender Review Settings → Review Algorithm**
  (collapsed): a Mode select — *Disabled: legacy rules only* / *Evaluate: legacy
  decides, engine observed* / *Enabled: engine decides for the live slice* — a
  Live percentage 0–100 marked sticky per seller, and a Whitelist generation
  fieldset. **So the current mode is READABLE in the UI, and anyone with access to
  that page can move it.** `acceptance_resolved_at` was dropped from the
  observations table in the same dump.
- **The engine no longer touches the price** (2026-12-17 build). `PublishDraft`
  fills `asking_price` for every consumer ad instead; see **Additional info
  step** above.
- Observations now carry **offer acceptance, accepted price and a resolution
  timestamp**, so the engine is measured on whether the car sold, not on whether
  the ad published.

**Skip-review segments arrived in the 2026-10-29 dump** (findings BO-07, fixed).
`PublishIfSkipSegment` runs at publish, before the engine: a car in the review
band that also matches an active "Skipped from Review" segment (Filament,
`TenderRequestSkipReviewSettings`, none by default) publishes with no call.
Since the 2026-12-17 build the funnel shows no seller a different question, so
such a seller is simply not called, which the proto's one `store.reviewable`
flag can show (Seed car → Review → No review).

**The proto models the OUTCOME, so none of this changes it**: the same two
paths after the funnel.

**Where it shows in the UI: nowhere in the funnel** (2026-12-17 build). Until
then `can_review: false` swapped the price step's optional estimate for a
required asking price. No consumer screen reads `can_review` now; the seller
first meets the outcome on the screen after submitting.

Everything downstream branches on the resulting **draft status**, not on
`can_review`: `review_comms_content` exists only when `isInReview()`, and
`WhatHappensNext` keys off status. Offers and decision have no `can_review`
branching at all, and C2BDecision's own comment on `asking_price` says it is "being phased out of the consumer journey".

**Proto implementation.** `price.html` derives it from the seeded car —
mileage > 240 000 km or older than 10 years — matching the current Filament
values, which are expected to drift. Seed car → Review forces either outcome. It
is recorded as
`store.reviewable`, and `success.html`'s `draftScenario()` maps it plus login
state onto the four states prod can actually be in:

| | not verified | verified |
|---|---|---|
| reviewable | `in-review-unverified` | `in-review-verified` |
| not reviewable | `queued` | `published` |

Verified against prod: `PublishDraft` marks for review only when
`EvaluateDraftForReview` passes; otherwise an unverified seller is queued
(`draftShouldBeQueuedForPublishing`) and a verified one publishes outright. Both
of those statuses take `WhatHappensNext` branches that DROP the
"Ilmoituksesi tarkistetaan / Soitamme sinulle" step, so **a non-reviewable seller
is never promised the call.** The organic
(no-`?scenario=`) path used to render the in-review state for everyone, which
promised the call to sellers prod would never call; `currentDraftStatus()` now
follows the same mapping so the card badge cannot contradict the page.

**Both badges are transcribed from prod, per state.** The page badge and the
card badge are different components in prod and do NOT always agree — reproduced
as-is:

| draft status | page badge (own markup per screen) | card badge (`UiBadge` via `Preview.vue`) |
|---|---|---|
| `in_review` | Tarkastus käynnissä · hourglass · `bg-slate-200 border-gray-300 text-gray-500` | Tarkastus käynnissä · hourglass · gray |
| `rejected` | **Ei hyväksytty** · warning-octagon · `bg-transparent border-red-300 text-red-700` | **Tietoja tarvitaan** · warning-octagon · light_red |
| `rejected` + missing images | Tietoja tarvitaan · warning-octagon · same red | Tietoja tarvitaan · warning-octagon · light_red |
| `queued_for_publishing_after_verification` | Vaatii toimenpiteitä · warning-octagon · `bg-amber-50 border-amber-400 text-amber-700` | Vaatii toimenpiteitä · warning-octagon · amber |
| `published` | Odotetaan tarjouksia · **hourglass** · `bg-white border-cyan-400 text-cyan-600` | **prod renders no card at all** — see below |

**Prod shows the car card in only some of these states.** `shouldShowPreview` is
`isWaitingForReviewInReview || (canPreviewDraft && funnelType !== 'open_funnel')`,
and `canPreviewDraft` lists `confirmingProvidedEmail`, `providingPersonalInfo`,
`publishingDraft` and `waitingForEmailVerificationBeforePublishing` — not
`success`, and not `waitingForReview` with a rejected draft. `Success.vue` renders
no card of its own either. So:

| state | card in prod? |
|---|---|
| `in_review` (verified or not) | yes — `isWaitingForReviewInReview` |
| `queued_for_publishing_after_verification` | yes — `canPreviewDraft` |
| `rejected`, with or without missing images | **no** |
| `published` | **no** |

`Preview.vue`'s `draftStatusConfig.published` entry — the untranslated literal
`'Published'` plus a warning-octagon icon — is therefore **dead config**: the only
path to it is the `publishingDraft.complete` microstep, which XState resolves
inside one macrostep, so it never paints. Do not treat it as prod behaviour, and
do not add a `published` entry to `DRAFT_BADGES` — there is nothing to render it.

**The no-review car's own ending, verified against prod.**
`VerifyTenderRequestDraftEmailController` logs the seller in and, when the draft
is queued, calls `publishDraft` on the spot; the funnel's `onMounted` then sends
`CONFIRM_PUBLISHED`, whose `isDraftPublished` guard targets `.success`. So the
no-review seller's verification click publishes the ad and lands them on
`Success.vue` — the same screen a seller who was already verified at submit
reaches, since `Success.vue` has no branch on how you got there. One screen, two
entry paths, which is why `success.html` models it as the single `published`
scenario (menu group "Published — no review") rather than two. Content checked
element by element: title/subtitle verbatim from `tenderform.published.*`, badge
`Odotetaan tarjouksia` + hourglass + `bg-white border-cyan-400 text-cyan-600`,
illustration byte-identical to prod's `published.png`, the peach notice block
(`review.email_verified.notice.*`, underlined text link to /offers),
`WhatHappensNext`'s published branch — `ad_published.title_alternative` +
`auction_in_progress` + `auction_ends` — and no car card.

`success.html` follows that table: a scenario carries `card: false` for
`rejected`, `rejected-missing-images` and `published`, and `SCENARIO_DRAFT_STATUS`
only maps the states that actually draw a card. Plain `rejected` then has neither
steps nor card, so the column is empty. **prod's column is empty there too** —
see the metrics note below.

**`VehicleMetrics` is NOT on any of these screens, and I was wrong about it
twice** (2026-09-07). `Sidebar.vue` gates the block on `vehicleMetrics?.brand`,
which reads as "any state, as long as the draft has a make" — but
`vehicleMetrics` is a **prop**, and the parent computes it as:

```js
if (! makeId.value) return []
if (! (snapshot.matches('providingEquipmentInfo')
    || snapshot.matches('providingServiceInfo'))) return []
```

So outside the **equipment step** and the **service step** the prop is `[]`,
`?.brand` is undefined, and the block does not render. Not on `waitingForReview`
in any status, not on `publishingDraft`, not on `success`, not on the publish
queue. The prop is passed to `Publish` as well and is always empty there.

**The proto's placement was already exactly right**: `details.html` is prod's
`providingEquipmentInfo` (it asks the `equipment_info.accessories_*` questions
and its own progress label is "Varusteet") and `services.html` is
`providingServiceInfo`. Those are the two states, and those are the two pages.
A copy of the banner was briefly added to `success.html` and removed again; the
lesson is the same one the sidebar taught an hour earlier — **check the gate on a
component's INPUT, not just the gate on the component.** Reading `v-if` alone
gets this wrong.

What survived that mistake, because it is real: prod's `heading_total` is
"Erinomainen aika myydä**!**" and the proto had dropped the exclamation mark.
Fixed in both languages, which corrects the two funnel steps that do show it.
Prod also has a second variant the proto cannot reach — `sold_by_brand >= 150`
swaps in "Autosi on kuumaa kamaa!" with ":amount :brand-merkkistä autoa vuoden
sisään" — so the total heading the proto shows is prod's FALLBACK, not its only
form. And `details.html` / `services.html` render that copy in their own layout
(a 67×100 flipped graphic, a 24px Barlow title, no white card, no flame) rather
than prod's white-card-plus-flame shape: a pre-existing divergence on those two
steps, left alone.

Below **992px** the empty column is dropped entirely
(`html[data-success-sidebar="empty"]`), which is prod's own
`shouldShowSidebarOnMobile = shouldShowWhatHappensNext || providingPersonalInfo`.
**That was written as 768 and it was wrong** (corrected 2026-09-07): prod's
sidebar root is `lg:flex` with `:class="shouldShowSidebarOnMobile ? 'flex' :
'hidden'"`, so a false flag leaves it `hidden lg:flex` — hidden right up to
prod's `lg`, 992. The photos-missing state below shares the rule.

`DRAFT_BADGES` in
`vehicle-card.js` spells out `UiBadge`'s variants including `iconColor`, since
UiBadge colours the icon separately and its `light` variant is the one where icon
and text differ (slate-400 vs slate-500). Badge icons are `1em`, and the badge's
font-size step is prod's `text-xs xs:text-sm` with prod's custom `xs` = 460px,
hand-written in the card's shell CSS because the proto does not override
Tailwind's default screens.

**The card's attribute pills are translated, because prod stores enum keys**
(2026-09-21). `fuel_type`, `drive_type` and `transmission` are keys in prod and
print through `tender.fuel_types` / `.drive_types` / `.transmission_types`, so a
raw `fwd` or `gasoline` never reaches a Finnish card — the proto was rendering
the key. `ENUM_LABELS_FI` in `vehicle-card.js` transcribes those three maps and
passes anything it does not know through unchanged, since the funnel already
writes some of these values in Finnish.

**Cars sold: 80 000, everywhere** (2026-09-21). The front page said `50 000+`
and the funnel sidebar `70 000`; prod's own static string is
`Yli 80 000 myytyä autoa` and the live front page says 80 000+. Note prod's
sidebar copy interpolates the figure (`description_total` takes `:amount`), so
the proto's number is a stand-in and will drift again — check it against prod
when the front page is next reviewed.

**No price is ever shown to the seller on their own ad.** `CarCard` has no price
(prod dropped its unused `askingPrice` prop and the dead `PreviewModal.vue` in
the 2026-12-17 build), and `CarDetailsCard`, the modal behind the card's CTA,
has no price field at all. The proto's card had a price tag overlaid on the
photo; it is gone, along with `card.priceLabelTarget` and `buildCarCard`'s
`mediaOverlay` prop, whose only caller it was. The ad-preview sheet showed the
value too, until it was rebuilt as `CarDetailsCard` (2026-09-30).

**Mirroring a prod inconsistency deliberately:** the sidebar bullet count
follows LOGIN state, not `can_review`. `WhatHappensNext` has no `can_review`
reference at all — it takes only `draftStatus`, `isVerified` and
`missingImages`, and at the price step the status is `open`. So:

- not logged in → all 5 steps
- logged in → `slice(1)` → 4 steps, `verify_email` dropped

Both lists still lead with "Soitamme sinulle", so **prod promises the review
call at the price step in both price variants** and only stops afterwards: the
one list without the review step is the `queued_for_publishing_after_verification`
branch, which is exactly the status a non-reviewable seller reaches after
submitting unverified. Reproduced as-is in the `control` arm; the fix is Change 1
of the **Review/No review** initiative below, which removes the component from
this step entirely.

Because rows are hidden rather than re-rendered, the numbered badges are
reassigned by visible position (`renumberSteps`) — they are pre-rendered SVGs,
where prod's `MNumberedSteps` prints `index + 1` and renumbers for free.

**The front page's returning-seller hero does NOT respect this.** It shows
`hero.underReview` — "Ilmoitustasi tarkastetaan parhaillaan" — for any logged-in
seller with a draft, whatever the review outcome, so seeding the no-review car and
verifying the email leaves the front page claiming the ad is under review while
`success.html` correctly says published. It is a **prototype-only state**: prod has
one existing-draft hero ("Laitetaan :model liikkeelle!") and drops the draft once
it is published, so there is nothing here to match. Recorded because Seed car's
Review = No review row now reaches it in one click, and it reads as a bug in
that seed rather than as the pre-existing gap it is. **Parked deliberately:** what
the front page should say to a returning seller whose ad published without a
review is a design question, not a fidelity fix, and it belongs to a later
initiative. Do not "correct" it in passing.

**`auto_rejected` is a different mechanism** — `AutoRejectsUnfitVehicle` with its
own `unfit_cars_auto_rejection` config, disabled for Finland. Not the review
filters; easy to conflate.

## Changing the email on the waiting screen — `success.html`

Transcribed 2026-10-26 (Jussi had missed it in the proto and remembered it
from prod). Prod's `Review.vue` (in review, unverified) and `PublishQueue.vue`
(queued) share one verification card; both offer **Muokkaa
sähköpostiosoitetta** as a pencil in the address chip and as a text link under
the resend link. Either opens an inline field (`tenderform.labels.email`
"Sähköpostiosoite") with **Lähetä vahvistusviesti** (UiButton primary `lg`) and
**Peruuta** (ghost `md`). The endpoint (`UpdateEmail`) saves the address, adds 1
to `email_updates_count` and mails the verification link to it; the proto shows
its email toast.

- **When:** `TenderRequestDraft::emailCanBeUpdated()` = seller unverified AND
  `email_updates_count < 2` (`EMAIL_UPDATE_THRESHOLD`). A contact-step save
  counts too when it changes the draft's address (`UpdateDraft::handleEmail`;
  since the 2026-11-05 dump a save with the same address neither counts nor
  sends the verification email again), so **a seller who submitted the contact
  step once has exactly one change left** here. A change made here always
  counts (`UpdateEmail`).
- **Proto:** `store.emailUpdatesCount`, incremented by `contact.html`'s submit
  (unverified only, and only when the address differs from `store.draftEmail`,
  the draft's own copy) and by the change itself; `details.html` clears the
  count and sets `draftEmail` to null on a new draft (`?plate=`). A store with
  no count but an email (Seed car, older stores) counts as 1, and its stored
  address stands in for `draftEmail`.
- **Errors** are the endpoint's: empty "Pakollinen tieto", invalid "Sähköposti
  ei kelpaa" (`:attribute ei kelpaa` + `form.generic.email`). Prod has no
  English for any of this copy; EN is a working translation.
- **The whole card was re-transcribed** at the same time: `p-6`, `space-y-3`,
  prod's `envelope` sprite at 2.5em (the old Figma-export icon, with a stray
  frame stroke, is deleted), weights and colours inherited. Prod's markup is
  kept verbatim, so its dead classes behave as in prod: `space-y-3` beats the
  children's own `mt-8`/`mb-2`/`mb-4`, the body `<span>` sits flush under the
  title, and the input touches the send button with no gap.
- **Prod quirks reproduced:** the field is filled once when the screen mounts
  and keeps what was typed across Peruuta; an error stays until the next send;
  Enter does nothing (no `<form>`); the send button's `:disabled` reads a state
  that does not exist, so it never disables. **Proto addition, invisible:** the
  pencil carries an `aria-label` (prod's button has none).
- **Seller edits before review** (prod since the 2026-12-07 build): the
  contact step locks the email during an edit and the completion ignores it, so
  an edit never uses the change up or sends a verification email.
- **Send limit** (since the 2026-11-24 snapshot, `SendDraftVerificationEmail`):
  every verification email a draft gets, from the contact step, the resend,
  this change and the refused-link page, counts against three per draft and
  address in ten minutes. Past it the resend answers 429 with a message alone,
  and this screen shows errors for the email field only, so **the resend does
  nothing visible** (findings FUN-23). A change to a new address starts a fresh
  count, so it always sends. Proto: `PROTO_MOCK.verificationEmail`
  (`store.verificationSends`, per address), written by the resend, the change
  and `contact.html`'s submit; Events → System — verification emails sets or
  clears the limit.
- **Old links stop working:** a verification link carries a hash of the
  address it was sent to, so every link sent before a change is refused and
  opens the refused-link page (`refused-link.html`; Events → Open an outdated
  link).

## Account menu and profile page — `site-nav.js`, `profile.html`

Built 2026-11-11 from the 2026-11-05 dump, as production has it today, ahead
of planned changes to the profile page ("Profiilin muokkaus").

**The menu is prod's `MProfileMenu` + `MProfileSubMenu`.** The items are not in
the component: `UserApiController` adds `menu_items` from
`config/user-menu.php` by role, and a consumer seller (`consumer`) gets three,
labels from `app.menu.*`:

| Item | Prod | Proto |
|---|---|---|
| Omat tarjouspyynnöt | `/offers` | `offers.html` (it remembers its last scenario) |
| Muokkaa profiilia | `/user/edit` | `profile.html` |
| Kirjaudu ulos | `userStore.logout`, then `/` | clears `loggedIn`, then `index.html` |

- **From `lg` (992px)** the trigger is `account-filled` at 30px over the first
  name (`text-xs font-semibold`), and the panel opens below it, centred and
  kept 8px inside the viewport (Popper's `bottom` + `preventOverflow`, done by
  hand as a translate). Click outside closes it; Escape closes it and returns
  focus to the trigger. Logged out: the same icon over "Kirjaudu", linking to
  prod's login page, which the proto does not have (`href="#"`).
- **Below `lg` prod shows a hamburger**, and the CTA and account menu move into
  a drawer from the right. Two drawers, transcribed separately:
  `data-menu="marketing"` pages get `Header.astro`'s (`w-96 p-2`, close row,
  menu, then the actions); the rest get `ONavigationBar`'s (`w-80`, blue logo
  top left, close top right, actions pinned to the bottom, closes on any link
  click). In both the account menu is always open: a rule, the first name at
  `text-xl font-bold`, the three items centred, the CTA last. Backdrop
  `bg-gray-900/50` inside the header, body scroll locked, Escape closes.
- **One DOM tree, as prod's**: the drawer is `lg:contents` from 992px, so its
  children sit in the nav row. Its off-canvas state and the popover's display
  are hand-written CSS in `site-nav.js`, not utilities, so they hold on first
  paint and after a redraw.
- **The icon changed with it.** The proto's nav used a Figma-exported
  `ph:user-circle` at 24px (and `NavUserIcon.vue` on `layout.js` pages); prod's
  `MProfileMenu` draws `account-filled`, which is what it draws now.
- **`data-auth="required"`** on the mount marks a page prod serves only to a
  logged-in seller: offers, decision, profile. There the menu shows
  logged in whatever `store.loggedIn` says, because offers clears the flag for
  its draft-only scenarios for funnel reasons. `profile.html` sets it, like
  offers and decision.
- **`window.siteNav.sync()`** redraws the account menu from the store; every
  page that used to write `#nav-login-label` itself (offers, decision, DAC7,
  index, hinta-arvio) calls it instead. `siteNav.setName(name)` changes the
  shown first name only.
- **Copy:** `nav.offers` / `editProfile` / `logout` / `openMenu` / `close`.
  "Omat tarjouspyynnöt" uses "tarjouspyyntö", which the C2B table rules out;
  it is prod's word and stays (findings ACC-07). Prod has no English; EN is a
  working translation.
- **Not transcribed:** the loading placeholder (`UserMenuPlaceholder`), and
  the logo's target on app pages: prod links it to the user's home route
  (`/offers` for a consumer), the proto keeps `index.html` everywhere.

**`profile.html` is prod's `pages/user/edit` for a consumer**: `UserDetails`
(Koko nimi, Puhelinnumero with the country picker, Sähköposti, the terms
checkbox, "Päivitä"), `MarketingEmails` (the Klaviyo consent switch, since the
2026-12-09 build) and `UpdatePassword`. Everything else on that
page is gated to company, admin, dealer or B2B roles. Card
`max-w-screen-md p-8 md:p-12 lg:p-16 sm:rounded-2xl sm:shadow-md`, the full
name in blue above a bare `h2 text-5xl` (40px Barlow through the element rule,
36/46 leading), page `bg-blue-50`, the app's short footer (`app-footer.js`).

| Scenario | Password section | Terms checkbox |
|---|---|---|
| `default` | "Lisää salasana": two fields, "Tallenna" | checked, disabled |
| `password` | "Päivitä salasana": three fields, all marked required, "Päivitä" | checked, disabled |
| `terms-pending` | as `default` | unchecked, enabled |
| `password-terms-pending` | as `password` | unchecked, enabled |

`default` is the common case: `HandleEmailVerificationCallback` creates the
seller's account with no password. State is `store.account`
(`hasPassword`, `termsPending`, `scenario`); a `?scenario=` equal to the last
pick keeps what saves changed, so a reload after adding a password shows
"Päivitä salasana", as prod's refetch does.

**Server responses are reproduced, because the page's whole feedback is in
them.** A 422's `message` is the first error plus "(ja N muuta virhettä)", and
that is the toast. An implicit rule that fails (`filled`, `required`,
`accepted`) ends that field's checks. Copy from `resources/lang/fi`:

| Save | Rule | Message |
|---|---|---|
| Päivitä | name empty | Kenttä Etu- ja sukunimi on pakollinen. |
| Päivitä | phone not a mobile number | Tarkista puhelinnumero. Esimerkki: 0401234567 |
| Päivitä | email empty / malformed | Kenttä Sähköposti on pakollinen. / Kentän Sähköposti arvo ei ole validi sähköpostiosoite. |
| Päivitä | terms unticked | Kenttä Käyttöehdot tulee hyväksyä. |
| Päivitä | email used by another account | Kentän Sähköposti arvo ei ole uniikki. + This email is already in use. (untranslated, appended last by `failedValidation`, so the toast always ends "(ja 1 muuta virhettä)" or more) |
| Password | new password empty | Kenttä Salasana vaaditaan. (`required` ends the field's checks) |
| Password | under 12 characters | Salasanan tulee olla vähintään 12 merkkiä. (`Password::defaults()`, 12 since the 2026-12-18 snapshot; the message is `validation.custom.password.min`) |
| Password | confirmation differs | Kentän Salasana vahvistus ei täsmää. |
| Password | current password empty | Kenttä current password vaaditaan. + Annettu salasana ei vastaa nykyistä salasanaasi. |

**Field errors under the details** (prod since the 2026-12-18 snapshot, ACC-02
fixed): each field shows the 422's messages for it beside the toast, until the
next successful save. Name and email turn red and list every message
(`Input.vue`); the phone shows its first message and keeps its box
(`PhoneNumberInput.vue`); the terms checkbox puts its message inside the label's
row, beside the text (`CheckBox.vue`, ACC-16).

Prod behaviour reproduced as found, each in the findings register: no toast or
any other sign on a successful save of either form (ACC-01); an emptied phone
saves silently and keeps the old number (ACC-03); the heading stays "Lisää
salasana" after adding one until reload (ACC-04); an unsaved invalid email
blocks the password form without a word (ACC-05); and the name, the nav's first
name and the hidden username follow every keystroke before saving (ACC-08).
Ticking pending terms accepts them before the save, so they stay accepted even
when the save then fails.

**Changing the email (prod since the 2026-12-03 snapshot; it used to apply at
once).** "Päivitä" with an address that differs from the one in use (case
ignored) saves the name and phone as before, but `UserService` keeps the email
and `RequestEmailChange` stores the new one as `pending_email` and mails it a
link (`VerifyNewEmail`, see the email tool). The answer carries a message, so
this one save toasts "Lähetimme vahvistuslinkin osoitteeseen … Sähköpostiosoitteesi
vaihtuu, kun vahvistat uuden osoitteen." (`app.profile.email_change_pending`);
every other save still shows nothing (ACC-01). The field goes back to the
address in use and a red line under it (`app.profile.pending_email`, in the
field-error style) names the one waiting, also after a reload; saving another
address replaces it and voids the earlier link, whose hash pins the address.
The link (signed, 60 minutes, `VerifyUserEmailController`) changes the address,
marks it verified and opens the profile page with `?email_changed=1`, which
toasts "Sähköpostiosoitteesi on vaihdettu." once and drops the flag.
`User::updated` then copies the email onto **every one of the seller's ads**;
the proto moves `store.draftEmail` with it. Klaviyo is not told about the change.

Refusals and limits, all reproduced: an address another account already uses
is refused before any link is sent (the row above; **Events → Accounts — other
users**, `?taken=a@x.fi,b@y.fi`); an address another account took after the
link was sent is dropped when the link is opened, with nothing said (the proto
drops it when the address is in the `taken` list); and the route's
`email-change` limiter allows three changes a minute and ten a day per account,
counting every save whose email differs (refused ones too), after which a save
does nothing at all and says nothing (a 429 has no `errors`). **Not modelled:**
a used, replaced or expired link opens prod's generic 403 error page, which the
proto does not draw; the proto's link simply does nothing then. The proto's
inbox notice and Events → Email change stand in for the email; Events → Clear
the change limit forgets the counted changes.

**Divergences, all invisible or forced:** any non-empty current password is
accepted (the proto keeps none, so "wrong current password" cannot be shown);
phone validation is libphonenumber's Finnish mobile pattern, with other
countries only length-checked; the flag is an emoji (prod's
`vue-country-flag-next` sprite is not in the dump); the terms link goes
nowhere (prod: `/sopimusehdot/{accepted version}` or `/kayttoehdot`, new tab);
other accounts exist only as the `?taken=` list; saves are instant, so the disabled
state while a request runs never shows. Saved values go to `store.contact`,
which the funnel's contact step also reads.

## Login, login code and password reset — `login.html`, `reset-password.html`

Built 2026-11-12 from the 2026-11-11 dump: prod's `/login` (`auth/index.vue`
switching four steps in place) and `/reset-password/{token}`
(`pages/reset-password/index.vue`). The nav's logged-out "Kirjaudu" links to
`login.html`. Both pages sit in prod's blade shell: `bg-blue-50`, cream
`#FAEADA` from 620px, a centred card `max-w-lg p-8 md:p-12 lg:p-16
sm:rounded-2xl sm:shadow-md bg-white`, the blue nav with no menu, and **the
app's short footer** (below).

| Step (`?page=`) | What it does |
|---|---|
| `emailLogin` (default) | "Kirjaudu sisään", email, "Lähetä kirjautumiskoodi" → `loginCodeChallenge`; "Tai"; "Kirjaudu salasanalla" |
| `loginCodeChallenge` | "Tarkista sähköpostisi, … <strong>email</strong>" + "Vaihda sähköposti.", six code boxes (`OtpInput`), "Muista minut", "Etkö saanut linkkiä? … lähetä linkki uudelleen.", "Kirjaudu sisään"; "Tai"; "Kirjaudu salasanalla" |
| `passwordLogin` | email, password, "Muista minut", "Jos unohdit salasanasi voit vaihtaa sen tästä.", "Kirjaudu sisään"; "Tai"; "Kirjaudu kirjautumiskoodilla" |
| `forgotPassword` | "Unohditko salasanasi", email, the instruction, "Lähetä"; the success message stays and the form can be sent again |

The address travels between steps; errors and messages start empty on each
(each step is its own component in prod). `?email=` and `?page=` are prod's own
query params, and the bar's Scenario row drives `?page=`.

**The mock server answers as prod's endpoints do**, copy verbatim from
`resources/lang/fi` (server messages are Finnish in the JS, UI strings in
`translations.js` as `login.*`; prod has no English for any of it, EN is a
reading aid):

| Request | Answer |
|---|---|
| send code (`POST /email-login`) | "Olemme lähettäneet sähköpostiisi kirjautumiskoodin, jos …"; a code (6 random digits, 15 min) to **any** address, replacing the last one; 4th send within a minute, or 11th within an hour, for the address → 429 "Liian monta yritystä. Kokeile hetken päästä uudestaan." (message box + toast) |
| log in (`POST /login`) | the correct, unexpired, unused, latest code for that address, or **any address with any password** → logged in as that address (it becomes `store.contact.sahkoposti`), `offers.html`; a wrong or old code → 422 "Kirjautuminen epäonnistui." (box + toast, inputs red); each code takes five checks, and from the sixth even the right code gets the same answer until a new code is sent (`EmailLoginCode::MAX_ATTEMPTS`, since the 2026-12-18 snapshot; ACC-15); empty code → both `required_without` messages; 6th try within a minute → 429: the code step says too many attempts, **the password step does nothing** (prod's step reacts only to errors; ACC-11) |
| forgot (`POST /forgot-password`) | "Resetointilinkki lähetetty sähköpostitse!"; a link (60 min) to any address, and none within 60 s of the last |
| reset context (`GET /reset-password/{token}`) | valid → "Tilille m•••@domain"; unknown, used or expired → "Tämä palautuslinkki on vanhentunut tai jo käytetty." + legacy `Button` "Pyydä uusi linkki" → `forgotPassword` |
| reset (`POST /reset-password`) | the password rules: "Salasanan tulee olla vähintään 12 merkkiä.", "Kentän Salasana vahvistus ei täsmää." (one box, inputs red); an empty field never reaches them, since both inputs are `required` and the browser stops the submit; success → link spent, `account.hasPassword` set, and `login.html` opens on `passwordLogin` with the address filled in |

The address after a reset travels in memory in prod (`authHandoff` store),
never in the URL; the proto uses sessionStorage (`autovex_auth_handoff`), read
once. Codes, links and rate-limit hits are `store.auth`, so Reset clears them.

**The emails are an inbox notice** (`#auth-inbox`, hinta-arvio's pattern, test
mode too), after 1.5 s. The code email shows its subject "AutoVex – kirjautumiskoodi",
"Tervetuloa! Tässä kirjautumiskoodisi:" and **the code** in blue
(`#0B6DFF`, as the email's h1), selectable in one go so it can be copied and
pasted into the boxes; **prod's email has no button either**
(`mail/auth/email-login` ignores the action label it is passed). The reset
email shows "Salasanan vaihto", "Hoidetaan sinulle uusi salasana!" and
"Valitse salasana", which opens `reset-password.html?token=`.

**Both are in the email tool too** (2026-11-12), in a **Login** group at the
end of the list: `email-login-code` (prod's whole template, the code as a
`[login code]` placeholder in the blue `<h1>`, the "Tarvitsetko neuvoja?" help
lines, no button, and a `ctaNone` line in Details saying why) and
`reset-password` (MailMessage: "Moikka!" from `email.hello` because no greeting
is set, intro, bold button, outro, salutation, fallback-URL subcopy). Tags are
`market:unknown` / `role:unknown`: any user gets them. Every MailMessage button
is bold now (`vendor/notifications/email.blade.php` wraps the label in `<b>`),
which also corrected `new-question`. The reset email's button opens
`reset-password.html?newLink=1`, which makes a fresh valid link for the stored
address and replaces the URL with its token, since a link written ahead of
time carries no live token. A logged-in visitor still bounces to offers, as
the guest rule does.

**Every address has an account in the proto** (Jussi, 2026-11-12: anyone
may log in, also right after Reset, not only a seller whose email is verified).
Prod sends a code or a reset link only to an address with an account and
answers every address the same way; the proto sends to all. A fresh browser on
either page gets the seed car (not logged in), because the offers page would
otherwise seed one after the login and overwrite it. **Events** → "Login code"
expires the code or shows its email again; "Password reset" expires the link.
The reset page's Events opens a valid link.

**Password managers are kept off both pages** (Jussi: 1Password offered to
save the proto as a real login). Every field and form carries
`autocomplete="off" data-1p-ignore data-lpignore="true" data-bwignore="true"
data-form-type="other"`, which drops prod's `email` / `current-password` /
`new-password` hints; nothing visible changes. Chrome's own password manager
does not honour these; if it prompts too, the password fields would have to
become masked text fields.

**The app's short footer: `app-footer.js`** (`<div id="site-footer"></div>`
then the script). Prod's Vue app uses `OFooter` and no page fills its links
slot, so every app page shows only the wave crest, `MLegalFooter`
(Käyttöehdot, Tietosuojakäytäntö, Evästekäytäntö, "© [year] All rights
reserved", English in prod too) and the logo: no link columns, language select
or "Updated" stamp. **Six proto pages use it, all checked against prod's
`OFooter` consumers:** `offers.html` (`offers/landing`), `decision.html`,
`dac7.html` (`PersonalInformationPage`), `profile.html` (`user/edit`),
`login.html` (`auth`) and `reset-password.html`. offers, decision and DAC7 had
inline footers without link columns but with a language select (offers,
decision) and no crest; those are gone. The marketing pages keep `layout.js`'s
footer. The crest (`assets/hero-wave.svg`, prod's own) takes the first opaque
background above the footer, skipping fixed or absolute siblings such as the
proto's inbox notices, measured after load, as `OFooter` does on mount. On
offers and DAC7, which register no translation dictionary, EN is now reached
only through a language chosen on another page or `?lang=en`; prod has no
switch there either.

**Divergences, all approximations:** a logged-in visitor of either page goes
to `offers.html` (prod's guest rule redirects to `/dashboard`, a dealer route
whose own rule sends a consumer on; the final stop was not traced); after
login the proto always goes to `offers.html`, where prod first honours a DAC7
form that is due or the page that asked for the login; "Muista minut" does
nothing; the two-factor step exists in prod but a consumer cannot turn 2FA on.

## Field errors — production's pattern, `field-errors.js`

Every form in the proto marks an empty or invalid field the way production
does (Jussi, 2026-12-10: "no proto-only design patterns where production
already has its own way"). The proto used to draw a 2px red outline, pulse
it twice and scroll to it, with its own messages; none of that is prod's.
Transcribed from the 2026-12-07 build:

| Field | Prod component | The field | Message |
|---|---|---|---|
| Text, number | `fields/Input`, `NumberInput`, legacy `elements/Input` | border red-500, fill red-500/10, `aria-invalid` | `<p>` red-500 14/16, 6px under |
| Textarea | `fields/TextArea` | same | 14px, 4px above and below |
| Dropdown | `elements/VueSelect` | no change (`vs--error` has no CSS) | medium weight, 21px line-height, 4px under |
| Phone | `elements/PhoneNumberInput` | no change | 14/20, 4px under |
| Option group, checkbox | `Chips`, the terms row | no change | `<div aria-invalid>` 14/16, 6px under |
| Front page hero | `LandingPageForm` → `MFieldInput` | plate pill border red-500; mileage border red-500 + fill red-500/10 | red-300 on the blue, 14/16, 6px under |

- **Messages are the server's.** An empty required field is "Pakollinen
  tieto" (`err.mandatoryInformation`, prod's
  `tenderform.error.mandatory_information`) everywhere in the funnel and the
  hero. Unticked terms: "Kenttä Käyttöehdot tulee hyväksyä."
  (`contact.termsError`). A malformed plate: "Tarkista rekisterinumero. Esim.
  ABC-123." DAC7: "Kenttä :attribute vaaditaan." (`dac7.fieldRequired`) with
  the field's label, plus prod's error toast (the first message and "(ja N
  muuta virhettä)"). Gone as proto-only: `err.required` ("Pakollinen
  kenttä."), `err.selectOne`, `err.selectionRequired`, the hero's "Syötä
  ajokilometrit" in place of "Pakollinen tieto". `contact.nameError`,
  `phoneError`, `emailEmptyError`, `emailInvalidError` and `hero.mileageError`
  stay only for the Price guess campaign pages (`santa.html`,
  `price-guess.html`), whose own look was asked for.
- **Funnel:** after a failed Jatka the page scrolls smoothly to the topmost
  `[aria-invalid="true"]`, centred (`TenderRequestDraftForm.vue`). Prod also
  adds a `highlight-error` outline, but its selector never matches, so nothing
  flashes. Errors clear when the seller leaves a filled field, picks an option
  or ticks the box. DAC7 keeps them until the next submit; the hero until the
  next submit too, except the mileage limit, which shows while typing.
- **The email field is `type="email"`**, so a malformed address is stopped by
  the browser's own check before the form runs, as in prod's contact step.
- **Details step:** an empty model is flagged even with no make chosen (prod
  sends `model_id` with the form either way).
- **Additional info step:** nothing to validate; its one question is optional.
- **Helper:** `FieldErrors.field(box, msg, {input, after, noBox, textarea,
  messageClass, clearOn})`, `.select()`, `.group()`, `.check()`, `.clear()`,
  `.scrollToFirst()`. A message's gap is measured from the field: a flex or
  grid column's own gap is taken off its top margin. Loaded on the five
  funnel steps, DAC7 and `hinta-arvio.html`; the front page hero and
  `hinta-arvio.html`'s forms use the same values in hand-written CSS.
- **Already prod and untouched:** `profile.html`, `login.html`,
  `reset-password.html` (server responses transcribed earlier).

## DAC7 page — `dac7.html`, prod's `PersonalInformationPage.vue`

Since the 2026-12-18 snapshot the form shows none of the seller's earlier
details: every field starts empty with its placeholder, for every seller, and
the henkilötunnus is always typed again (the masked henkilötunnus with
"Muokkaa" and the reuse of a saved one are gone). The page still opens from the
reminder email's signed link (two weeks) without a login, and the server's
checks run henkilötunnus first, then address, postal code and city. The
`dac7-login` arm (a login in front of the page) left the prototype with it; see
**Completed initiatives**.

## Decision onboarding — `v5`, running VWO test

Started 2026-12-11 from Timo's (PM) Slack thread: replace the decision page's
warm-up card with an onboarding that tells the seller how the offers work, what
happens after accepting and how negotiating works, because sellers hesitate
over what follows. Team input: Marko asked not to push counter offers on
offers that are already fair, and that loan copy never reads as "the buyer
pays my loan"; Henri suggested the same content in the Klaviyo flows
(Marketing's). Jussi: drop "skip", keep it quick to read and mobile friendly,
treat it as a platform for content tests.

- **`control`** is prod's warm-up card (`WarmUpCard.vue`), now transcribed
  exactly (rule 10). Prod shows it until `offers_seen_at` is set, so for a
  consumer seller on any outcome; the four price tiers share one card, no
  offers and expired keep their own.
- **`v1`** is Timo's sketch (`warmup.html` in his claude.ai artifact, "Offers
  onboarding prototype"), transcribed as drawn: markup, copy, illustrations
  with example figures, his CSS and step script. It replaces the card for the
  four price tiers only; no offers and expired keep prod's cards. Three steps
  in one grid cell (opacity fade), dots, Takaisin / Seuraava / Katso tulokset,
  "Ohita" top right. Two changes, both forced by being one page: "Ohita" and
  "Katso tulokset" reveal the offers in place (they linked to the decision
  page), and the arrow keys act only while the onboarding is shown. `?step=`
  stays, as in the sketch, and is dropped on reveal.
- **Copy in `v1` is Timo's draft**, kept as drawn, and two claims do not match
  production (2026-12-09 build): "Kaikki saamasi tarjoukset pysyvät voimassa"
  (only the negotiated highest offer is kept open; the second can expire while
  the seller waits for the dealer), and step 3 says nothing about an accepted
  counter offer closing the deal. "Two rounds" is right
  (`StoreNegotiationFormRequest`). When the dealer calls is said three ways in
  prod copy (as soon as possible, about one, about two business days); Ops
  picks one before any copy states it. Loan wording needs Ops/Legal.
- **EN** is a reading aid in `decision-i18n.js`, like the rest of the page.
- **Icons in `v1` are the sketch's**, not prod sprite picks; any other arm's
  icons follow the icon rule (Jussi picks from the sprite).
- **`v2` and the first `v4` left the prototype on 2026-12-15** (Jussi), when `v3`
  went to the team. `v2` iterated Timo's card (no skip, `check` bullets,
  offers / counter offers / accepting); `v4` was Claude's one-screen version
  (production's "Mitä tapahtuu seuraavaksi?" list, reopenable from the hero).
  Both are restorable from the git tag `decision-onboarding-v2-v4`. The id `v4`
  was reused on 2026-12-16 for the arm below; the two share nothing.
- **`v3`** (2026-12-15, Jussi's brief and a sample image; second pass the
  same day): a full-screen onboarding over the decision page
  (`#onboarding3`, `fixed inset-0 z-[60] bg-white`, like prod's
  `OFullscreenLoading`), no site nav or footer. A grey `×` in the screen's
  top-right corner (Reveal's close in slate-400) skips to the offers.
  - **Frame:** logo to "Takaisin" is one column, `max-w-md`, at most
    **700px** tall and centred, with at least 24px above and below; on a
    shorter screen it takes the height left and the illustration gives way.
  - Per slide: an illustration that fills what is left up to 350px tall, a headline, a short
    body; then `UiButton` primary `fw` ("Seuraava", "Katso tulokset" on the
    last), from slide 2 on with a secondary icon-only back button on its
    left (56px square, blue-100 / blue-800), and 20px under them the step
    count "1/3" centred, slate-500.
  - **Arrows are one mirrored pair from production's sprite** (Jussi,
    seventh pass): `arrow-left-bold` on the back button and
    `arrow-right-bold` after "Seuraava", both 18px; "Katso tulokset" has
    none. The sprite's `arrow-left` and `arrow-right` are two different
    drawings (the funnel's Jatka arrow is Heroicons, the B2B back arrow is
    not), so they cannot pair; `caret-*-bold` is the only other pair.
  - **No dots and no swipe** (Jussi, fourth pass): dots read as a swipeable
    carousel, and on a phone a sideways swipe is the browser's own back
    gesture, which leaves an onboarding shown only once. The touch-swipe
    handler went with them; arrow keys stay.
  - **Illustrations are production's own set**, none drawn:
    in slide order the front page hero's armchair seller
    (`homepage/hero-illustration.png`), `ok_auction.png` (unused in prod
    today) and `excellent_auction.png` (the warm-up's own image, the cheering
    pair with the check badge, last since 2026-12-15, Jussi). Swap freely.
  - **Slides:**
    1. "Tarjouskilpailu on päättynyt" over production's warm-up message,
       "Autosi kävi läpi koko tarjouskilpailun ja tavoitti satojen
       autoliikkeiden verkoston." (Jussi, third pass; the offer count and
       24 h validity it replaced are on the cards anyway).
    2. "Voit tehdä vastatarjouksen, korkein tarjous pysyy silti voimassa"
       (Jussi: the opportunity and the "during" both in the headline); body,
       shortened in the eighth pass: "Autoliike voi hyväksyä vastatarjouksesi
       tai nostaa tarjoustaan, useimmiten saman päivän aikana. Voit tehdä
       enintään kaksi vastatarjousta." "Nostaa", not "korottaa", so it does
       not read as the table's "Korotettu tarjous" (a final offer); "useimmiten
       saman päivän aikana" is prod's older reply-time wording.
    3. "Hyväksyttyäsi tarjouksen" (was "Kun hyväksyt tarjouksen", Jussi,
       2026-12-15); body Jussi's own (fourteenth
       pass): "Autoliike ottaa sinuun yhteyttä. Olemme tukenasi ilmaiseksi,
       jos tarvitset apua." (comma before "jos" added). **Never write that
       accepting makes the sale at once** ("Kaupat syntyvät heti" was drafted
       and is wrong, Jussi). Earlier lines dropped: "suosittelemme
       hyväksymään" (reached every price tier) and AutoVex-turva (an A/B arm
       some sellers never see).
       Illustration: the warm-up card's own `excellent_auction.png`, moved
       here from slide 1 (Jussi, 2026-12-15); slide 1 took the front page
       hero's armchair seller (`assets/29dce3a9-…png`). Tried
       and dropped: an AutoVex-turva card over a couple, the couple framed
       as an offer card, the leaning seller pointing at an AutoVex-turva
       panel or at a highest-offer card.
  - The warm-up card stays underneath; ×, Esc and the last button call
    `revealOffers()`. `?step=` as in v1. The last button's two labels are separate spans: proto-i18n did not translate a
    `textContent` swap back to a known string.
  - Measured: 700px frame with 50px above and below at 1280×800; at
    375×667 the illustrations are 241–349px; at 360×640 214–322px.
- **`v4`** (2026-12-16, an earlier version since `v5`; its facts and order
  still hold): `v3`'s frame with Timo's content structure. His
  feedback on `v3`: the design is good, but the content should explain which
  actions are available after the onboarding, what each one means, and answer
  the fears we know of. Jussi largely agrees. Drawn by its VWO snippet, not
  by `decision.html` (see **The VWO test** below); `?step=` does nothing here.
  1. **The results and the actions.** "Näin luet tuloksiasi" (Timo's own
     headline; it says why there is an onboarding) / "Näet korkeimman
     tarjouksen. Jos siihen ei kuulu auton noutoa, näet myös toiseksi
     korkeimman. Voit hyväksyä tarjouksen tai tehdä vastatarjouksen." One
     text for every seller (Jussi): naming two offers is wrong for a seller
     who sees one, and the reason for the second is worth telling. The reason
     is production's rule (`resolveSelectedOffers.js`): the highest alone when
     it includes pickup, else the top two. **Never say that the second offer
     includes pickup**: it is only the next highest. "Näet" (Jussi, over
     "saatat nähdä") is untrue in one case: a single bidder whose offer has
     no pickup.
  2. **Counter offer.** "Jos teet vastatarjouksen, korkein tarjous pysyy
     voimassa" / "Autoliike voi hyväksyä vastatarjouksesi tai nostaa
     tarjoustaan. Voit tehdä enintään kaksi vastatarjousta."
  3. **Accepting.** "Hyväksyttyäsi tarjouksen autoliike ottaa sinuun
     yhteyttä" / "Sovitte yhdessä luovutus- tai noutopäivän, ja auto pysyy
     sinulla siihen asti. Jos autossa on loppuvelkaa, autoliike maksaa sen
     pois ja vähentää summan kauppahinnasta." It answers two known fears (the
     car leaving at once, a remaining loan). **The loan clause never says the
     dealership "helps with" the loan** (Timo's wording; not true, Jussi):
     production's copy (`faq.php`, `auction.php`) says the dealership pays the
     loan off in full and charges the seller whatever exceeds the price.
     "Vähentää summan kauppahinnasta" holds in both cases and cannot read as
     money on top of the price (Marko's point).
  - **Counter offer before accepting is deliberate** (Jussi, 2026-12-16; it
    reverses Timo's order): slide 1 ends on the counter offer, so slide 2
    continues from it, and the onboarding ends on the decision we want. The
    hypothesis: ending there steers the seller towards accepting.
  - Illustrations follow the topic: armchair seller, cheering pair on
    accepting, `ok_auction.png` on the counter offer.
  - Timo's points 1 and 3 were narrowed to what production does: a counter
    offer goes to the highest bidder only, and only that offer is kept valid.
  - **Ops to confirm:** that the car stays with the seller until the agreed
    day, and the loan line. The rest of the copy is approved (Jussi,
    2026-12-16).
- **`v5`** (2026-12-16, the test's variant): Timo asked for bullets or icons, because each
  slide's two or three points were baked into one paragraph and the
  illustration was easier to spot than the message. `v4`'s order and facts,
  split: a short headline, then points with a bold lead and an optional line
  under it (`MNumberedSteps`' title and description, without numbers, which
  would clash with the "1/3" count). **Layout** (Jussi, 2026-12-16): logo and
  text left-aligned; lead 16/20 and detail 14/20, 16/24 both from 768px wide
  when the window is also 720px tall; the illustration takes all the room
  left, at most 448px wide in an 800px frame. **The buttons must be visible on
  a phone while the browser shows its bars**, so the frame's height is `svh`
  based (the height with bars), never the full screen's. All slides share one
  grid whose text row is as tall as the longest text, so the illustration and
  the headline never move between slides. **The "1/3" count sits above the
  headline, left-aligned, at every size** (Jussi), so nothing is below the
  buttons. Under 480px of height the illustration goes, under 400px (a phone
  held sideways) the gaps tighten. Measured at visible heights from 320 × 460
  up and sideways from 667 × 320: no scrolling; not yet seen in real Safari
  (the simulator needs a full Xcode). In dev mode the prototype bar lies over
  the bottom 30px, so `decision.html` ends the `v3`-`v5` screens above it:
  measure with the bar both on and off. **The texts are Timo's since
  2026-12-22** (Jussi): he edited them in Wingify on 17 December, and the
  snippet, the spec and the glosses now match the campaign word for word.
  Slide 1 has two points, slides 2 and 3 have three. "Neuvotella" and
  "neuvottelun" stay as Timo wrote them, though the C2B table rules
  "Neuvottelu" out. The loan lead, "Loppuvelka ei estä auton myyntiä", still
  does not say who pays: a lead saying the dealership pays the loan, scanned
  alone, reads as money on top of the price. Plain list dots; icons from the sprite are an idea for
  later, and Jussi picks them. Its own snippet, `vwo/decision-onboarding-v5.js`,
  with `v4`'s logic. `v4`'s file stays for the prototype only, and says so.
- **The VWO test runs in production since 2026-12-22, 12:42** (campaign #129,
  Timo's, built with their own Claude; the staging campaign pointed at
  `autovex.fi/decision/*`, so same-day test visits may be in its results).
  Change nothing in the code, copy or goals while it runs, and never try the
  slides on a real seller's ad: closing them marks the offers as seen.
  Checked after the launch: Wingify serves our file unchanged, and 20 fresh
  browsers on the local setup got the right page in both groups. Not checked:
  real accounts, Safari, real phones. B8 on staging was left out on purpose
  (Jussi, 2026-12-22): it was down before the launch and the code had passed
  the local checks. The snippets ARE
  the implementation, as for Seller protection: `decision.html` loads
  `vwo/decision-onboarding-v5.js` from `<head>` for `v5`. **Edit the snippet,
  never a proto copy**, then run `node bin/vwo-spec-sync.mjs`.
  - **A layer on `body`, not a change to the card.** Production redraws the
    warm-up card every time the seller returns to the tab (`refetch` on
    `visibilitychange` unmounts the page), which would wipe edits. It is found
    by `img[src*="excellent_auction"]` inside `.rounded-xl` with a button.
  - **Closing presses the card's own "Katso tulokset"**, so production sets
    `offers_seen_at`; nothing is stored in VWO. If the page is reloading when
    the seller closes, the press waits for the card. After a failed save the
    slides stay closed and production's card takes over.
  - **The 400 ms wait (`SETTLE_MS`), card hidden meanwhile, is for expired
    offers:** on a fresh load production draws this card for a moment before
    the reaction window arrives (findings DEC-20). Without it those sellers
    get a flash of slide 1 and are counted.
  - `vwo/decision-onboarding-baseline.js` is not used in the running test. It
    was the brief's comparison group, so that both groups count
    `decisionWarmupShown`; the campaign uses VWO's own Control, which runs no
    code, so that event comes from `v5` alone.
  - Images come from production's own build assets by their hashed names. The
    hash changes only with the file; `ok_auction.png` is unused in the app,
    so the developers must not delete it while the test runs.
  - **Checked on production's real `C2BDecision.vue`** (2026-12-16, snapshot
    2026-12-09): Business's engine copied to a scratch folder with a C2B
    fixture, headless Chrome, `v5` with 53 checks, plus runs together with the other
    tests' snippets. Not checked: VWO itself, staging data, Safari.
  - **Clashes:** Seller protection (#119) none on the page, both measure
    accepted offers; Nettiauto `v6` (#121) real, its warm-up note ends up
    under the slides in one group only; the survey and OP none.
- **Spec page** `design-specs/decision-onboarding.html` (rewritten 2026-12-16)
  is the test's brief: part 1 for the team (summary, **Decisions**,
  flow, live previews, who does what), part 2 the brief
  the test was built from, with where the campaign differs (B1 to B10), part 3
  earlier versions. **Each decision card ends in "Decision:"; write the
  answer there when Timo or Ops gives it**, and change its chip. Previews are
  iframes of `design-specs/decision-onboarding-preview.html` (production's
  trimmed warm-up DOM running the snippet; `?variant=v5&slide=2`). **No change
  log, no result figures, no closing-call figure.** Its copy table is static
  (the sync rule).
- **All five questions are settled** (Jussi, 2026-12-22): it runs beside Seller
  protection and before Nettiauto `v6`, on an even split with accepted offers
  as the main goal, and slide 3's two lines stay. The end rule and the order
  of the next tests are settled in the team but not written down here; ask
  Jussi or Timo rather than guess.

## Decision rejection survey — `v1` (design done)

Started 2026-12-15 from Timo's (PM) artifact "Offer rejection survey". `v1`
replaces `RejectConfirm` (the survey step of the reject flow, see **Reject
survey** above); the "Oletko varma" / QuickNegotiate step before it and the
thank-you after it stay prod's. Consumer only.

- **Jussi's calls (2026-12-15):** prod components, not Timo's styling (the
  modal's `NegotiationGuidance` title row with "Vaihe x/2" as its guidance, the
  funnel's Chips card around a native radio, prod's buttons); the step-2 pick
  enables prod's red "Hylkää tarjous" and never submits; no face rating.
- **Fix to Timo's model:** on step 1, picking the answer that is already
  selected moves on (clicking a checked radio fires no change, so a seller who
  went back and kept their answer was stuck). Step 1 moves on 250 ms after a
  pick; arrows move without moving on; Enter and Space confirm (handled on
  keydown: Chrome fires no click for Space on a checked radio).
- **Data, a proposal:** prod's field names (`rejected_reason` = step-1 id,
  `additionalReason` = step-2 id, `otherReasonText`, `dynamic_question`) plus
  `intent` and `form_version: 2`, and `reason` = the legacy code each answer
  maps to (`legacy` in `RS_REASONS`). Kept in `REJECT_FEEDBACK` like control.
- **The dealership side reads only that legacy code** (`tender_offers.
  negotiations_rejected_reason`): the label on the car in "Hylätyt"
  (`RejectedTeaser.vue`) and in "Keskeneräiset tehtäväni", and the final offer,
  blocked for `CAR_SOLD`, `GIVEN_IN_EXCHANGE`, `NOT_SELLING` in five places. So "Olen jo myynyt autoni" must keep storing `CAR_SOLD` and "En
  ole myymässä autoani lainkaan" `NOT_SELLING`. Not changed yet (Jussi); the
  spec lists what moves and seven prod logic issues, two now findings DEC-18
  (reason saved after the rejection; the push reads it from the request, where
  it never exists) and DEC-19 (three disagreeing code lists).
- **The server requires `StarRating` for `reject_feedback`**; without relaxing
  it every v1 save fails silently and no reason is stored.
- **Copy is Timo's draft, with one correction** (Jussi, 2026-12-16): his
  "Tarjottu hinta on liian alhainen" and "Mihin verrattuna hinta on liian
  alhainen?" read "Tarjous on liian alhainen" and "Mihin verrattuna tarjous on
  liian alhainen?" in the proto and the spec, since the C2B table rules out
  "hinta" for an offer received. The id `price_too_low` is unchanged. Timo's
  artifact had the old wording when read on 2026-12-15; do not copy it back.
- Code: `RS_REASONS`, `renderRejectSurveyV1`, `rsPaintFooter`, `.rs-*` CSS in
  `decision.html`; EN glosses in `decision-i18n.js`. The spec's answers and copy
  tables were generated from `RS_REASONS`; edit them by hand from now on.

## Login state — `loggedIn`

One flag, `store.loggedIn`, means "email verified" AND "logged in", because in
prod they are the same event: the app only knows the address is verified because
the seller returned via the email link, which logs them in. Renamed from
`emailVerified` for that reason.

The nav's first name is gated on it (`site-nav.js`, and `index.html`'s own
`syncNavLoginLabel`) — a filled-in contact step is not a session.

Logging in on `login.html` sets it, as that address (see **Login, login code
and password reset**). `offers` and
`decision` are logged-in-only contexts and set the flag themselves as part of
their scenario setup. `dac7` is not: prod opens it from the emailed link
without a login, so it reads the flag and its nav says "Kirjaudu" when it is
unset.

The URL param `?emailVerified=1` and the `emailVerified` postMessage keep their
names: those are the email link's contract, not the stored state.

**The contact step reads it too** (2026-10-05, Jussi's catch: an edit started
from the offers page still asked for the email). Prod's `PersonalInfo.vue`
switches on `user.has_complete_profile`, and every verified seller has one:
`HandleEmailVerificationCallback` fills the account's name, phone and terms
from the draft (since the 2026-11-24 snapshot only where the account has none,
or, for the phone, an invalid one, and a deleted account is no longer
restored: its link is refused), and the step always sends
`ready_to_sell_car: true`. So
`loggedIn` stands in for it. With it set, `contact.html`:

| | Not logged in | Logged in |
|---|---|---|
| Title / text | "Miten tavoitamme sinut?" + subtitle | `contact.titleLoggedIn` "Yhteystiedot" / `contact.subtitleLoggedIn` "Tarkista yhteystietosi" (prod's `*_for_login_user`) |
| Name, phone | shown | shown, prefilled from the store |
| Email | shown, required | hidden, not validated |
| Terms, marketing | shown, terms required | both hidden (`#contact-consents`) |
| Submit | "Lähetä ilmoitus" | unchanged |

Prod shows the terms checkbox again when newer terms are published
(`has_accepted_latest_terms`); the proto has no terms versions, so it never
returns. **Prod has no English for the two logged-in strings**, so the EN page
shows the Finnish. The `case 'contact'` completeness check on all five funnel
steps skips email and terms when `loggedIn`. This is control, not an arm: it
applies to any logged-in seller, including one starting a new draft. A seller
editing from the waiting screen (funnel success) before verifying is not logged
in and still sees the email field, as in prod.

## Duplicate-ad guard — `duplicate-info.js`

Shipped in the 2026-11-20 snapshot (findings FUN-22 fixed there). Prod refuses a
second consumer ad for the same car, at three points:

| When | Plate state | What the seller sees |
|---|---|---|
| Creating the ad on the front page | on auction, or another consumer ad in review or waiting for email verification | inline error under the plate field, `validation.registration_number_already_on_auction` "Auton lisääminen ei onnistunut. Tarkistathan ettei autostasi ole jo tehty tarjouspyyntöä." (no comma after "Tarkistathan" in prod; "tarjouspyyntö" is prod's word) |
| A step's save | another ad in review or waiting (step saves do not send the plate, so "on auction" passes) | full page `DuplicateInfo.vue`: "Autostasi on jo tehty ilmoitus!", the plate badge, the body, "Palaa etusivulle" |
| Publish | either | the same page |

The page is final: prod drops the browser's pointer to the draft, so it cannot
be reached again. On desktop the cream column stays empty; on a phone it is
hidden. `PublishDraft` also deletes the same owner's other open drafts for the
plate on publish (server side, nothing to show).

**Proto:** the plate's state is the Seed car row **Same car elsewhere**
(`?duplicate=review|auction`, `PROTO_MOCK.plateHeld()`). The front page shows
the inline error; every step's Jatka calls `DuplicateInfo.blockOnSave()` (the
contact step and a missing-photos re-submit `blockOnPublish()`), which marks
`store.duplicateBlocked` and turns the page into the duplicate state. A reload
keeps it while the plate is taken and lifts it once the row is cleared (prod's
reload behaviour is not known; open question). A blocked draft makes the front
page offer the form again. `success.html?scenario=duplicate-blocked` shows the
page without touching the store. Copy `hero.plateDuplicateError` (prod's own
English) and `duplicate.*` (working English; prod has none). Styles are
hand-written for the usual reason (script-built markup), prod classes kept on
the elements.

## Funnel entry by draft status — `funnel-guard.js`

**Steps save as the seller types.** Since the 2026-11-05 dump prod autosaves the
equipment, service and photo steps (`useStepFormAutosave`: a local journal plus a
server save on blur, or on change for photos), so leaving mid-step loses
nothing. The proto's steps always wrote the store on input, so it already
behaves this way.

Loaded in `<head>` of the five funnel steps, after `proto-mock.js`. It
reproduces what prod decides before any step renders (2026-09-30, from the
seller-edits-before-review assessment):

- **A submitted draft cannot open a step.** Prod's funnel routes a published,
  in-review or queued draft to its waiting/success screen on mount, and the
  draft save endpoint 422s those statuses. "Submitted" here is
  `successVisited` + photos complete + no rejection, so the photos-missing
  ending (publish refused, draft still `open`) keeps the funnel editable.
  **The lock runs in test mode only** (2026-09-30): a participant runs with
  `?mode=test`, while in dev mode the bar's Go to and Seed car are tooling and a
  seeded car IS a submitted draft, so the lock bounced every Go to off the
  funnel. Even in test mode it is skipped for `?scenario=`, `?plate=` (new draft
  from the front page) and `?mode=mobile`. Everything else in `funnel-guard.js`
  (the rejection doors, the in-review edit, the mid-edit booking) runs in both
  modes.
- **Prod has ONE rejected status; the reason tag splits it in two.** The
  advisor rejects in the review call and picks one call tag (a single select).
  If it is the ad-quality tag (`reject_due_to_ad_quality_tag_id`, 65 in
  Finland), the draft resource adds `missing_images` and the seller gets the
  missing-photos screen and email. **Any other tag** gives the plain rejected
  screen ("Ei hyväksytty", "Päivitä tarjouspyyntöä"). The tag names live in the
  prod database, not in the dump, so "other reason" cannot be listed. Scenario
  labels say so since 2026-10-05: success.html's group is
  `Rejected in the review call` with `Rejected — other reason` /
  `Rejected — missing photos`, and offers.html's are
  `Draft: Rejected — other reason` / `Draft: Rejected — missing photos`
  (that one used to read `Draft: Missing photos`). Ids unchanged.
- **A rejected draft has two doors back in, recorded as `store.rejection`:**

  | `rejection` | Door | Enters at | Jatka / re-submit | Outcome |
  |---|---|---|---|---|
  | `other` | "Päivitä tarjouspyyntöä" (`details.html?edit=rejected`, proto-only param for prod's in-page EDIT_DRAFT) | details (equipment); reg + mileage skipped | full funnel | **always back to review** (`ReviewRejections`) |
  | `missing-images` | prod's own `photos.html?step=add-images` | photos; back reaches services and details | photos Jatka skips additional info + contact | **no review** (`DoNotReviewAdQualityRejections`): published if logged in, queued if not |

  `store.rejection` IS the draft status while rejected: success.html renders
  the rejected screen organically from it, ahead of the photos check, and the
  step that re-submits (contact submit, or photos Jatka in `missing-images`
  mode) clears it, but only if photos are complete. offers.html's
  `draft-rejected` / `draft-rejected-images` scenarios write it. Both
  offers-page rejected buttons go where prod's `editDraft` goes: the
  missing-photos one to `?step=add-images`, the other to success.html. Prod
  opens the funnel without a step param, so it resumes the form state saved in
  Redis (`FormStateController`), and `CONFIRM_PUBLISHED` has no branch for
  `rejected`, so it stays on waitingForReview — the rejected screen. **That key
  expires at the draft's `expires_at` as of the last save: two weeks after the
  draft entered review.** Rejecting it later does not extend the key, so a
  seller who comes back after that starts from the funnel's first step
  (registration and mileage) instead. The proto models the first case only.
- **A refused re-publish shows the publish step's refusal.** The photos step
  offers skip and "not enough photos → continue" in every flow, and in the
  missing-photos flow both go straight to publishing. Too few photos lands on
  "Lisää vielä kuvat autostasi" with the draft still rejected. `FunnelGuard.recordPublishAttempt` either clears
  the rejection or sets `store.publishRefused`, which makes success.html render
  that screen instead of the rejected one — prod persists it with the form
  state, so a reload keeps it. Entering through either door clears the marker.
  Since 2026-12-08 the photos step's Jatka offers prod's "continue anyway"
  below the minimum too.
- **The ad-preview sheet IS prod's `CarDetailsCard`** (rebuilt 2026-09-30,
  `vehicle-card.js`). Prod opens that read-only card from the funnel preview
  and the offers page; the proto had followed `PreviewModal.vue`, which nothing
  imports — sections, price, contact, a delete link and per-step edit links,
  all gone. `advertFromStore` maps the store onto prod's field names and the
  card renders from those. **Three raw values are prod's, reproduced:**
  `fuel_type` and `drive_type` print as enum keys (`diesel`, `fwd`; CarCard
  translates them, this card does not) and `last_service_date` prints its key
  (`within_6_months`) because the translation beside it is commented out —
  worth a prod ticket. The VAT line sits above the "Varusteet" heading, also
  prod's. Copy is `carDetails.*` (prod's `tenderform.preview.*`); the old
  `modal.*` keys went with the sheet except `deleteConfirm`, which the front
  page still uses. Seed car's `sijainti` is now a postal code, `00100` — the
  field is one, and the card shows it as a postcode chip.
- **The offers edit modal is prod's `EditRequest.vue`** (transcribed 2026-09-30):
  prod's Reveal shell, its `TextArea` / `Input` / `DatePicker` / `Chips` and
  the 10-slot `ImageUpload` (hero plus a 3-column grid: the `columns: 5` prop is
  capped at 3 for a consumer seller) with prod's own placeholder silhouettes in
  `assets/edit-placeholders/` (the photos step uses the same folder), copy verbatim. **Chip order is prod's quirk:**
  numeric PHP keys re-ordered by JS, so the years run ascending with
  "… tai ennen" first and "En tiedä" after the months. It edits the funnel's own
  answers — `details.varustelu`, `services.korjaukset`, `services.radioGroups[2]`
  and `services.lastServiceDetail` (`before` ↔ "… tai ennen") — and the
  inspection date keeps a top-level key because prod reads it from the registry.
  Saving shows prod's success toast "Tarjouspyyntö tallennettu" through
  **`toastr.js`**, a transcription of `useToastr` + `_toast.scss`, shared so the
  initiative below can reuse it. Drag-to-reorder is not reproduced; photos
  added here join the `ulkopuoli` section, since prod stores one flat list.
- **Queued drafts never reach the offers page.** Prod's drafts endpoint returns
  in-review, rejected and open only, and `blankSlate` counts that filtered list,
  so a seller whose only ad awaits email verification sees
  "Valmiina myymään autosi? Aloita tästä!". Awkward, and prod's; `renderPage`
  filters the same way. **The `draft-queued` scenario was then removed**
  (2026-09-30, Jussi): no seller can reach it. The offers page needs a login,
  an ad is only queued when its seller has no verified account, and clicking
  the verification link both logs them in and publishes the ad, so the first
  offers page they can see is `live-no-bids`. The queued state lives on the
  success page ("Not reviewed — waiting for email verification").
- **An open draft resumes where the seller left off.** `funnel-guard.js`
  records `store.funnelPosition` on every funnel step, and success.html records
  itself when it renders the publish refusal. Both open-draft buttons on the
  offers page go there, or to details.html (prod's lookup → equipment step)
  when nothing is saved.

## Seller edits before review — shipped

**COMPLETED (2026-12-09).** Shipped in the 2026-12-07 build as designed; the
proto renders it unasked and the registry entry is gone (see Completed
initiatives for what production added). What is proto mechanism and stays:
`?edit=review&return=` (prod: `?edit=1&from=offers|waiting`), `store.reviewEdit`,
the bar's Advisor booking (now on every funnel step, success and offers, no
arm), `?booked=`, and `store.pendingToast`. Not modelled: the "closed" toast,
the "changes not saved" toast, and a server refusal of the completion on photos
(the funnel's own check stops it earlier). Below is the
record, written while it was `v1`.

Change 1 (2026-09-30, Jussi's shape): an in-review draft card on the offers
page gets the existing "Muokkaa tietoja" button, **only while no advisor has
booked it**. The success page's car card gets it too (`renderVehicleCard`'s
`primaryCta`, the slot prod's `CarCard` has and its funnel preview leaves
empty), for an ad **in review or queued for email verification** — queued ads
are editable by Jussi's call, but prod never lists them on the offers page, so
the waiting screen (funnel success) is their only entry. An edit keeps the review outcome the ad
was submitted with (`store.reviewable`). It links to `details.html?edit=review&return=<offers url>`;
`funnel-guard.js` stores `store.reviewEdit`, which lets a submitted draft walk
the funnel while the arm is `v1`. The walk is the **full funnel** (the review
decision is not re-run). Contact's submit
saves instead of publishing — `FunnelGuard.finishReviewEdit` returns the seller
to the page they started from with `store.pendingToast`, and offers.html or
success.html shows prod's success toast worded **"Tarjouspyyntö päivitetty"**
(Jussi's copy; the auction modal keeps prod's "Tarjouspyyntö tallennettu").
On success.html it
can sit beside the proto-only email toast; accepted, it is proto chrome. **No new screen; one new string, the toast wording.**

**Team meeting decisions (2026-10-05), now on the spec:** the review decision
is NOT re-run after an edit; the team follows the data on edited ads instead,
so every seller save after the decision must be recorded (change 1). The ad
stays in the review queue and bookable while being edited. Registration and
mileage are intentionally not editable. Editing during the auction is out of
scope. The only open question is contact details changing mid-edit. Change 1
now has its own behind-the-scenes list (save accepts in-review/queued, funnel
opens a submitted ad at equipment, last step saves without submitting, return
target, booked state, edit record). A call logged without a decision ends the
booking, so the button returns: "editable while no booking is active".

**Change 2, the booking during an edit (agreed):** the ad is
never edited in Filament and the funnel at once, and **nothing changes in
Filament or in how advisors pick an ad to book** (revised 2026-10-01, Jussi;
an expiring seller-editing hold that kept the ad out of the review list was
the earlier direction and is dropped). The booking wins: once an advisor has
booked the ad, the seller's next Jatka is refused and they land back where
they started with prod's **info** toast (blue, `toastr.js`) "Muokkaus ei ole
enää mahdollista. Soitamme sinulle pian!" (draft copy). Steps saved before the
booking stay saved. The only required change is the draft save refusing a
seller save while a booking is active; showing advisors that a seller edited is
optional. The proto shows the seller side only: a built-in prototype-bar
control, **Advisor booking** (`proto-bar.js`), on all five funnel steps and
success.html while `v1` is on. It books or clears `store.reviewBooked` and
shows the state on its button; `funnel-guard.js` ends an edit in progress on
the next page load. It was first a per-page action and missed photos (its own
tools panel) and the success page, which left no way to clear a booking.
Prod would lose the refused step's input; the proto has already stored it.

**Booked is world state, not a variant, and it has ONE source:**
`store.reviewBooked`, set from the bar's Advisor booking control, which is on
the offers page too. offers.html, success.html and the funnel all read it, so
it carries across every in-review scenario (including the call-timing copy
ones). It replaced a `?booked=1` scenario item on the offers page (2026-09-30,
Jussi): two ways to set one fact could disagree. **`?booked=1` / `?booked=0`
came back as a plain URL param on every page**, read by `proto-mock.js` after
any seeding, so a link reproduces the exact state; the bar control writes it
back into the address (a reload on offers/success, `replaceState` on funnel
steps), and an edit refused by a booking rewrites a `booked=0` in its return
URL. For a link to a teammate, include the arm too:
`offers.html?scenario=draft-in-review&seller-edits-before-review=v1&booked=1`. Prod shows nothing different
to the seller when an advisor books, so control renders identically either way
and `v1` simply drops the button. Booking is never blocked while the seller
edits; that reverse lock went with the hold.

**The stale button is spec-only, deliberately** (2026-10-01, Jussi). A seller
can have offers or success open with "Muokkaa tietoja" showing when an advisor
books; the spec and the team page say pressing it then shows the booked info
toast in place and hides the button. The proto does NOT simulate it: the bar's
booking reloads offers/success, so the button is simply gone, which reads
better in a demo. Do not change the reload to demonstrate the case.

**Three open questions were settled on 2026-10-01** and moved to a
**Settled** list under the spec's Open questions. What each rests on, from the
09-30 dump:

| Question | Answer | Rests on |
|---|---|---|
| Which details can be edited? | **Everything the funnel asks** — the edit IS the funnel | The equipment step's `EDIT_RETRIEVED_INFO` lets the seller correct make, model, year, spec, fuel, drive and transmission. Registration and mileage are shown read-only there and `UpdateDraft` drops them from the save, so they are **not** editable (now an open question: mileage is a review-segment input, only the advisor can fix it). Postal code IS saved (`handlePostalCode`); the team page once listed it as locked, which was wrong |
| Can the seller change their price estimate? | Yes when settled; **moot since 2026-12-17** | The funnel asks no consumer seller for a price any more |
| Should queued ads appear on the offers page? | **No, and no seller could see them** | The offers page needs a login, an ad is only queued while its seller is unverified, and the verification link logs in AND publishes |

Two rules follow from "everything": an edit's save has to pass the same checks
as a publish (the photo minimum), and the
review decision and GT-X estimate are not re-run though their inputs can change.

**New open question, contact details mid-edit.** `BookAction` books every
in-review draft sharing a phone number, so a changed number changes which
drafts get booked together. A draft save carrying an email sets it, increments
`email_updates_count` and queues the verification mail to it
(`UpdateDraft::handleEmail`), and the change-email action on the waiting screen (funnel success) is
offered only while that count is under `EMAIL_UPDATE_THRESHOLD`
(`can_update_email`). **The email half is settled by prod** (2026-11-05 dump):
a save whose address is unchanged no longer counts or resends the mail, so
walking the funnel again costs nothing; a changed address still does both.

**The auction-time edit question gained two reasons** for freeing the edit
modal: the edit becomes linear (one screen, one save, no walk to the end), and
the modal can leave out fields that should not change after submit — the
funnel offers all of them.

**What edits do to the review algorithm's analytics** (2026-10-01, asked by
Jussi). The algorithm is scored on the ad as submitted and its outcomes are
measured on the ad as it went live:

- **One observation per draft.** `review_engine_observations` is unique on
  `draft_id` and `RecordEngineObservation` writes with `updateOrCreate`, so a
  re-run would overwrite the decision that actually routed the ad.
  `ResolveEngineObservationOutcomes` fills the outcomes later (offers,
  distinct dealers, acceptance and price, the call tags).
- **Almost any edit changes an input** — `QualificationPayloadBuilder` reads
  nearly every funnel field, down to photo count and text lengths.
- **A rejected ad's re-publish does not re-run it**: `RouteDraftOnPublish`
  runs `DoNotReviewAdQualityRejections` and `ReviewRejections` before
  `DecideViaQualificationEngine`.
- **Who it reaches:** review-decided ads until booked (moderate — advisors
  already change them on the call); auto-publish ads only while queued for
  verification, the cleanest case since no advisor is in between; verified
  auto-publish ads cannot be edited at all.
- **The bias has a direction** — sellers fix weak photos, service history or
  price, so ad-quality and price-realism scores look less predictive than they
  are. The comparison with the legacy filters is less affected: both decide on
  the same pre-edit data.
- **Suggested MVP: flag, don't re-run** — record a seller save after
  `evaluated_at`, ideally with the changed fields. Size is unknown until the
  flag exists.

**The spec carries this in product terms only** (no class or table names, per
the spec-page rule); the team page (the org-only artifact) carries the class
names, the three-case table and the observation fields. Neither the
fair-offer ratio nor the endpoint security findings go on the public spec.

## Mock Funnel Data — `proto-mock.js`

Seeds `localStorage` as if a seller had walked the funnel. Loaded in `<head>`
(after `proto-mode.js`) so seeding happens before page scripts read the store.
Shapes were captured from a real funnel walk, not invented, so they match what
the pages actually read.

Solves two things the bar could not reach on its own:

- **Front-page hero states** come from funnel state, not a URL param, so
  `empty` / `draft-incomplete` / `draft-complete` / `in-review` /
  `auction-ongoing` / `auction-ended` / `deal-completed` were unreachable.
  `index.html` opts in with `data-proto-mock` on `<html>`; the bar drives them
  through the normal `?scenario=` param.
- **Car details on offers/decision/success** were blank unless you had actually
  walked the funnel. The bar has built-in **Seed car** and **Reset data** on
  every page.

**Seed car and Reset are named states, not a separate mechanism.**
Reset = `empty` plus every remembered variant forgotten, and it always returns to
`index.html` — clearing in
place would leave you on a mid-funnel or offers page with nothing to render.

**Pages after the funnel always have a car** (2026-10-20). `success.html`,
`offers.html`, `decision.html` and `dac7.html` seed the car at load when the
store has none, exactly as the Seed car button does (variant defaults
included), before the URL exceptions apply; test mode included. A seller cannot
reach those pages without a submitted car, so an empty store there was never a
real state, only a shared link opened on a fresh browser. The front page and
the funnel steps are left alone, because an empty store is real there.
`CAR_PAGES` in `proto-mock.js` is the list. Consequence worth knowing: a link
with only `autovex-exclusive=v2` shows the yes-seller's thanks on a fresh
browser (the seed answers yes when v2 is on); add `exclusive=no` for the other
case.

**Seed car is one button plus exceptions** (2026-10-20, replacing the two
mileage seeds). The button writes `draft-complete`: a submitted,
email-unverified draft with every funnel field filled, which can enter the
auction. Below it, `PROTO_MOCK.EXCEPTIONS` (in `proto-mock.js`) renders one row
each, in funnel order:

| Row | Param | Values | Writes |
|---|---|---|---|
| Same car elsewhere | `duplicate` | — none / review / auction | world state for the duplicate-ad guard in `autovex_proto_duplicate`: another consumer ad for the plate is in review or awaiting email verification, or the car is on auction. Seeds no car (the front page form is where the plate is typed); cleared by Seed car, Reset and `fresh=1`; carried by Copy test link. See **Duplicate-ad guard** |
| Car details | `lookup` | found (empty) / partial / not-found | the GT-X lookup outcome in `autovex_proto_lookup` (used by the details step's next fresh lookup, cleared by Seed car, Reset and `fresh=1`); on an existing car, the seven vehicle fields are rewritten to that outcome and every other answer is kept. Not found also leaves the ad without a price estimate (`store.noPriceEstimate`), which always sends it to review |
| Review | `review` | — from the car / yes / no | forced outcome in `autovex_proto_review` (survives a new draft, cleared by Reset) + `store.reviewable` |
| Photos | `photos` | complete / missing | all scenario photos, or two exterior ones (below the minimum → publish refused) |
| AutoVex exclusive | `exclusive` | — / yes / no | `contact.autovexVisibility`; yes or no switches `autovex-exclusive` v2 on, — switches it off |
| Logged in | `loggedin` | no / yes | `store.loggedIn` |

**Rules that make it work:** a row on an empty prototype seeds the car first,
and so does a link carrying an exception param in dev mode (since 2026-12-11,
so a spec page's link works on a fresh browser; test mode keeps an empty
prototype empty);
a change reloads with the row's param in the URL, so the address bar reproduces
the state for a shared link; the params are applied at load in TEST mode too
(after the auto-seed and `?booked=`), which is how a moderator link forces an
outcome; a row that needs a car is skipped when there is none. `price.html`'s
`isReviewable` honours the forced outcome before its mileage/age rule, so the
proto never models the real review criteria. **Answer rows:** an initiative in
`proto-mode.js`'s registry declares `answers: [{ param, arm }]`; proto-mode
switches the arm on when the param arrives without the arm's own param (it runs
before contact.html reads its arm in `<head>`), and Seed car's row sets the arm
in the URL. Seeding applies `seedDefault` when that arm is already on (AutoVex
exclusive → yes) and re-applies a forced review. The Seed car button drops the
exception params from the URL so the car is fresh. The button reads
`Seed car (N)` when exceptions differ from the seeded default. The test link
carries a forced Car details outcome as well as a forced review.

**The details step's three lookup states** (2026-10-20, from prod's
`EquipmentInfo.vue`). Prod has ONE switch, `has_vehicle_info`: true when all
seven vehicle fields are non-null (make, model, year, fuel, transmission,
drive, model specification — `TenderRequestDraftResource`). True → title
"Löysimme autosi tiedot!" and the summary card (`RetrievedVehicleInfoPreview`)
with **Muokkaa**; false → title "Täytä autosi tiedot"
(`equipment_info.title_not_found`) and the form (`RetrievedVehicleInfoForm`)
open, prefilled with whatever the lookup returned. **Partial and not found
differ only in that prefill**; the description, image, plate row and the rest
of the step are the same in all three. `details.html`'s `applyLookupLayout()`
applies the rule at load, as prod reads it from the saved draft, so filling the
form does not switch the layout mid-step. The lookup is
`PROTO_MOCK.lookupResult()`: the canonical car (VW Amarok, the same as Seed car;
it used to be a Mercedes placeholder), cut to make + model + year + fuel for
partial and to nothing for not found. A fresh lookup is the first visit, or any
`?plate=` entry from the front page. The Figma frames' notes ("show this only
if GTX is not found") describe a difference prod does not have; the proto
follows prod.

**The form was aligned to prod with it:** field order make, model, year, model
specification, fuel, drive, transmission; **model specification is optional**
(no `required` on prod's Input, so `isComplete('details')` on all five funnel
steps and the step's validation dropped it); fuel is prod's six
(`tender.fuel_types`: Bensiini, Diesel, Hybridi, Sähkö, Kaasu, E85/bensiini)
and drive is prod's three as chips, like transmission. Option values stay
Finnish so the store does not change language with the page. Year placeholder
is two years back and the maximum next year, as prod's. The summary card now
shows the transmission from the data too.

**Seed car's photos are the same assets `photos.html`'s own "Photos filled"
scenario uses** (`SCENARIO_PHOTOS` in `proto-mock.js`, mirroring
`_loadFilledScenario`'s file list) — one real car across every surface, not a
single placeholder image repeated. Covers all four sections that scenario
fills (ulkopuoli, sisatilat, huoltokirja, renkaat), stored as plain asset paths
rather than fetched-and-inlined data URLs: a plain path renders fine as a plain
`<img src>`, and `fillSlot`/`isPdf`/`isHeicDataUrl` only special-case strings
that start `data:`, so nothing on the photos step needs to know the difference.

`draft-complete` must satisfy every step's `isComplete()`, not just carry
plausible data. Three things bite:
- `services.radioGroups` stores the option's **label text** (`saveServices` in
  services.html), so the strings must match the rendered labels exactly.
- `services.bookType: 'paper'` is deliberate — `isComplete` only demands
  `tiedot` when the book is `digital` or `both`.
- `contact.kayttoehdot` and a non-empty `services.korjaukset` are both required;
  `details.avaimet` must be `'2 tai enemmän'`, not any other wording. They were originally a loose car-details merge that left
the store and the bar's scenario menu disagreeing, producing front-page
combinations you could not sensibly continue from.

The front page reports its live state via `scenarioCurrent: PROTO_MOCK.detect`,
so the menu tracks the store rather than the URL. On a `data-proto-mock` page
seeding drops `?scenario=` (it would otherwise re-seed the old state over the
new one); everywhere else the param is the page's own and survives, so seeding a
car on offers keeps the offers scenario you were looking at.

```js
window.PROTO_MOCK.seed('in-review');  // a named state
window.PROTO_MOCK.car();              // just the car, keep everything else
window.PROTO_MOCK.clear();            // first-time visitor
window.PROTO_MOCK.states              // { name: label }, consumed by the bar
```

Selecting a mock scenario **overwrites funnel progress** — that is the point,
the scenario *is* the state, but it means a half-finished walkthrough is lost.

## Negotiation states on the decision page

Prod has **three** of them, and the difference is the negotiation's status, not a
flag on the offer. `useC2BDecisionPageOfferMapping`'s `getOfferStatus` derives the
card status and `usePostAuctionStatus` derives the hero:

| negotiation | card status | badge | negotiate CTA | help line under it | hero |
|---|---|---|---|---|---|
| `PENDING` (0) — seller sent, waiting | `negotiation` | Odotetaan liikkeen vastausta · clock · amber | **Vastatarjous lähetetty** | shown | price tier |
| `COUNTER_OFFER_SENT` (7) — dealer answered | `negotiation` | Liikkeeltä on tullut vastaus · chats · lime | **Näytä vastaus** | shown | price tier |
| `STOPPED` (8) — dealer closed it | `negotiation_stopped` | Umpeutuu: mm:ss · hourglass · red | **Näytä vastaus** | **dropped** | **Neuvottelu päättyi** |

So yes — prod does communicate a closed negotiation on the decision page, in three
places at once: the hero swaps to `auction.auction_hero.negotiation_stopped`
("Neuvottelu päättyi" / "Autoliike on päättänyt neuvottelun. Voit edelleen
hyväksyä voimassa olevan tarjouksen tai jatkaa myyntiä kanssamme."), the badge
reverts to the reaction countdown, and `negotiationInfoText` is set to `null` —
the help text promises the standing offer survives a counter-offer, and once the
dealer has closed there is no counter-offer left to make. The reject-all banner
comes back too, because `highestOfferIsBeingNegotiated` is `waitingForDealer`,
false once stopped.

The negotiate button still renders (`showNegotiate: canBeNegotiated`) — it is how
the seller opens the thread to read the closing message.

**The proto reached none of this.** `offerDisplayProps` only ever produced
`negotiation`, so the `negotiation_stopped` branches that already existed in
`buildOfferCard` were dead; `HERO_COPY` had no entry, so the hero fell back to
`good_auction`; and `negBtnLabel` read `dealerReplied` **above its own `var`**, so
the hoisted `undefined` pinned the label to "Vastatarjous lähetetty" for the whole
negotiation — the dealer's reply never changed it. All four now derive from the
live `NEGOTIATIONS` thread through `negStatus`, which is also what the modal and
the bar's simulate actions use, so the card, the badge, the hero and the banner
cannot disagree.

One prod ordering NOT reproduced: prod checks expiry *before* both negotiation
branches (`dayjs().isAfter(expiry) && !hasPending`), so an expired offer with a
stopped negotiation reads `expired`. The proto keeps the negotiation status
ahead of its own expiry check. Unreachable today — every negotiation scenario
uses an `ACTIVE()` window — but it is a real divergence if that changes.

## Informed decision — the fair-offer treatment

**Record only since 2026-12-11.** `v1`–`v5` and everything below that draws them
(the result block, the price belief, the triage, the Nettiauto blocks, the
warm-up forks, the `fair_offer` flag and the bar's Fair offer field) are gone
from `decision.html`. Only `v6`, the VWO snippet, is on the bar. The sections
below explain the designs the spec's collapsed band still shows; restore any of
it from the git tag `proto-bar-before-cleanup`.

**Two blocks on the decision page, shown to a seller whose offer already clears
the team's fair-offer bar**, in `v1` only. Narrowed to that audience on
2026-09-11 as a tertial focus decision, not a design argument: both blocks make
claims that are only honest for a seller with a good offer.

| # | Block | Question it answers |
|---|---|---|
| 1 | `Tarjouskilpailun tiedot` | "is this a good offer" — prod's block, rebuilt |
| 2 | `Näitkö korkeamman hinnan muualla?` | "but I saw similar cars selling for thousands more" |

**The arm was three blocks wider and was cut back.** `Mitä voin tehdä?` (one
card per button), `Muistathan nämä` (three numbered reminders) and the loan and
handover items of `Muutama neuvo` are all gone — the team scoped the initiative
to the price belief alone. Their history is not worth carrying; what survived
of `Muutama neuvo` is block 2.

**Copy is placeholder and deliberately not polished.** The team locks the
Finnish once the shape is agreed, so there is no point spending on wording that
will be replaced.

### `v6` — the Nettiauto comparison, the PM's content in page styling (2026-11-18)

The PM's VWO test (September 2026, cancelled early because analytics could not
measure it yet; the Confluence page is the brief) is being taken up again. `v6`
carries its CONTENT (question title, resale-price explanation, an illustrative
example calculation 12 000 € + n. 3 000 € = n. 15 000 €, two check rows, a
warm-up note) in the decision page's own styling. Jussi's calls, 2026-11-18:

- **Figures kept.** The example calculation stays, footnoted as not about the
  seller's car. This overrides the "no figures" rule `v1`–`v4` were built on, for
  this arm only. The bar is blue-600 + slate-300, not green: green means accept
  on this page and the figures are not the seller's money.
- **The VWO snippet IS the implementation** (2026-11-19, Seller protection's
  pattern): `vwo/informed-decision-v6.js` is the variation's whole JavaScript,
  written against prod's DOM, and `decision.html` loads it from `<head>` for
  `v6`; the proto has no v6 drawing code of its own any more. **Edit the
  snippet, never a proto copy.** Its CSS is self-contained (`av-nt6-*`, explicit
  values, no Tailwind utilities except prod Section's `container mx-auto`), so
  it renders the same in prod and in the proto. Its heading icon is prod
  Section's `1.25em` (25px); the proto's own section headings draw 20px, a
  pre-existing proto divergence.
- **Own section, `#av-nt6`, directly after the insights section**, not inside
  it as the PM's was: the result-block test replaces that card, so a box inside
  it breaks if both run. The snippet finds the section by its `<h2>` text,
  `tiedot` or `tulos`.
- **Audience: everyone who can still reject**, as the PM's test. The gate is a
  `<button>` reading exactly "Hylkää tarjouskilpailu" on the page, plus a
  consumer offer card's distance row (the B2B decision page has the same
  section and button), so it hides while the seller waits for a dealer's reply.
  A MutationObserver keeps it in step without a reload. No `fair_offer` check,
  and `v6` stays out of `ID_ANY` so the result block stays off. A fair-offer
  gate in a VWO snippet would need the threshold, which cannot live in this
  repo.
- **Warm-up:** `#av-nt6-warmup`, a white `shadow-md` card under the warm-up card
  whose `img` is `excellent_auction` (the four price tiers); the snippet
  replaces the card's message only while it reads prod's own text, dropping
  `koko`, so another arm's copy there (AutoVex exclusive's thanks) stays. The
  note's body is 14px at every width, a step below the card's own 16px message
  so it does not compete (Jussi). Below md the illustration is hidden (Jussi
  agreed) and the note's title is 18px: measured, even a 120px illustration
  left the note ~160px below a 375×667 fold.
- **Layout = Seller protection's card:** two equal halves from 768px (text +
  `check-bold` rows left, example on a slate-100 panel right), stacked below.
  The text column is top-aligned with the panel's top edge (Jussi; aligning it
  to the panel's caption was tried and dropped). Body 16px, check rows 14px.
  Heading icon `ph-bold-info`, check icon `check-bold`, both Jussi's picks from
  the sprite. The total lives in the panel's
  caption (`Esimerkki pyyntihinnasta: 15 000 €`); the `=` sum line was removed.
  Section title: `Tarjouksesi vs. Nettiauton pyyntihinta`.
- **Copy follows the C2B terminology table, and Jussi iterates it**: an offer is
  never `hinta`; the dealer's listing is never `ilmoitus`. **A dealer's listing
  price is `pyyntihinta`, not `jälleenmyyntihinta`** (Jussi, 2026-11-18): it
  says the price is open to negotiation rather than a final sale price. The
  example's first part is `Sisäänosto`. `Tiesitkö?` dropped; no PM-original diff
  is kept anywhere (Jussi: not needed).
- **The spec is the VWO build brief now** (2026-11-18, Jussi):
  `design-specs/informed-decision.html` is part 1 (summary, design with live
  previews, state table, open questions), part 2 (build a VWO front-end A/B
  test, production vs. variant 6, even split assumed: B1 what, B2 where and when
  with prod's trimmed DOM, B3 copy, B4 behaviour, **B5 the build code**, B6
  tracking, B7 do not, B8 acceptance, B9 prototype) and part 3, a grey **"Not
  part of the next step"** band holding the old v1–v5 sections verbatim as
  collapsed `<details>`, all labelled earlier work. No changelog. B5 is pasted
  from the snippet by `bin/vwo-spec-sync.mjs` (run it after every snippet edit;
  the page flags a mismatch when served). The previews are iframes of
  `design-specs/informed-decision-preview.html?variant=v6` (`&page=warmup` for
  the warm-up): prod's trimmed decision DOM running the snippet, an 80px bar
  standing in for the nav, desktop frames 816px wide so the page inside clears
  768. B3's copy table is static, so a copy change in the snippet goes there by
  hand.
- **Prod hooks the brief relies on** (2026-11-11 dump): the auction-details
  `<section>` by its `<h2>` text (`Tarjouskilpailun tiedot`, or `tulos` if the
  result-block test renamed it); the red `<button>` "Hylkää tarjouskilpailu";
  the warm-up card's `img[src*="excellent_auction"]` and its message `<p>`;
  consumer-only via SP's distance-row hook, because **the B2B decision page has
  the same insights section and red button**. Prod styles bare `p`/`h3`/`ul`,
  so the brief's CSS sets every element's own size, leading and margin.
- **`v1`–`v5` are earlier work** (Jussi, 2026-11-19): the bar lists `v6`
  first and labels the rest "Earlier work · …"; they stay switchable for
  comparison until Jussi says to clean them up.

### `v3` — the Nettiauto bar (2026-09-28)

**`v1`'s argument in a different grammar.** `v1` walks a SEQUENCE — offer →
resale → advertised price. `v3` states the WHOLE first and shows the two parts
it is made of:

```
Nettiauton hinta vs. tarjouksesi
Jos vertaat hintoja, muista, että Nettiauton hinnat ja saamasi AutoVex-tarjous
tarkoittavat eri asioita. Nettiauton hinta ei kerro, mitä liike maksaa
autostasi.
Nettiauton hinta:                                              (bold, 16px)
┌────────────────────────────────┐      ┌╌╌╌╌╌╌╌╌╌╌╌╌┐
│ 🪙 Sisäänosto                     │  +   ╎ Jälleenmyynti ╎
│ Sinulle maksettava summa        │      ╎ Kulut, vast… ╎
└────────── 472px, grows ────────┘      └╌ 166px, fixed ┘
*Jälleenmyyntiin liittyy autosta riippuen valmistelua, kuluja ja myyjän vastuuta.
```

**THE THIRD TERM IS GONE BECAUSE THE BOLD LINE REPLACES IT.**
`Nettiauton hinta:` names the advertised price in words, so a chip for it would
be the same thing twice — once as a label, once as a box. It was
`Nettiauton hinta sisältää:` for one iteration; the colon alone now carries
"is made of", and the `+` below it makes the relationship explicit.

**A `+` SITS BETWEEN THE TWO TERMS (2026-09-28), AND IT IS A DELIBERATE RETURN
TO AN EQUATION.** Every other version of this block moved AWAY from `+`/`=`
towards arrows, on the recorded reasoning that *an equation asks to be solved
and a sequence does not*. `v3` reverses that: with `Nettiauton hinta:` above
it, the row now reads `Nettiauto price = your offer + resale`.

**What still holds the safety line:** no part carries a figure, and
`Jälleenmyynti` is still a phase word behind a dashed box, so there is nothing
to solve for. **What it costs:** combined with the fixed 472/166 split, this is
the strongest arithmetic invitation this block has ever carried. Worth watching
in testing specifically — the reader who "knows how they trick us" is the one
most likely to try the sum. That is the
whole structural difference; the chips, the card, the palette and the gate are
`v1`'s.

**Built from Jussi's Figma frame `7275:227`**, which he edited IN PLACE — it was
the `v1` frame synced there earlier the same day, so **that id now holds `v3`,
not `v1`**. His duplicate of the old `v1` sits beside it as `7276:40127`.
Geometry transcribed exactly: green FILL at 472px, the `+` at 10px, dashed
FIXED at 166px, **16px gaps** — measured 473 / 9 / 166 in the proto, which is
rounding.

**TWO THINGS TO WATCH, AND THE FIRST IS THE ONE THAT MATTERS:**

- **The bar states a PROPORTION where the chain stated none.** A 514/166 split
  says the seller's offer is roughly three quarters of the advertised price.
  Nothing numeric backs that, and `docs/` history records "the seller's own
  offer in a sized segment" among the rejected versions of this block — the
  objection being that a sized segment invites running the arithmetic
  backwards. **It survives here only because neither part carries a figure.**
  Putting a euro amount in the green part turns the schematic into a claim.
  That is the line this composition must not cross.
- **The screenshot Jussi sent and the Figma frame disagree on one word.** The
  screenshot's green chip reads `Saamasi tarjous`; the file reads
  `Sisäänosto`. The proto follows **the file**, on the reasoning that the file
  is the live artefact and the screenshot a snapshot of it. One-line change if
  that is backwards.

**THE SECOND SENTENCE POINTS AT THE SELLER'S OWN CAR NOW** (2026-09-28,
Jussi's final pass before showing the team). It read
`…ei kerro, mitä auton edelliselle omistajalle on maksettu` — a statement about
SOME car's previous owner, which the reader had to map onto themselves. It now
reads **`…ei kerro, mitä liike maksaa autostasi`**: their car, present tense,
no inference.

**This is the sentence `v1` and `v2` still carry in the old form**, and it is
the sharpest difference between the arms. The previous-owner framing was
chosen deliberately once — it defends nobody and gives a sceptical reader
nothing to bounce off — so the trade here is directness against that. Worth
naming in the team discussion rather than treating as a tidy-up.

**One grammar correction, applied in the proto and NOT in Figma.** The lead
reads `Jos vertaat hintoja – muista, että…` in the frame; Finnish puts a
**comma** after a fronted `jos`-clause, not a dash. The proto ships
`Jos vertaat hintoja, muista, että…`. Everything else in the copy is
grammatical as written.

**Measured:** `section-nettiauto` **284px desktop / 476px at 375px**, against
`v1`'s 252 / 548. Taller than `v1` on desktop (the extra bold line), **48px
shorter on a phone** — two stacked chips beat three, though the `+` takes a row
back (444 before it was added). Zero digits
anywhere in the section. Below 620px the bar stacks and takes an 8px gap, since
two full-width chips touching would read as one box.

**No spec page entry**, following `v2`'s precedent while the shape settles.

**`vastuu` IS OUT OF `v3`'s SUB-LABEL, AND ONLY `v3`'s** (2026-09-28, Jussi's
call after it was flagged). The dashed chip reads `Kulut, riski ja kate` here;
**`v1` and `v2` keep `Kulut, vastuu, riski ja kate`**, so the three arms now
differ on that string too and `decision-i18n.js` carries both keys.

**The idea is not lost, it moved.** The footnote still ends
`…ja myyjän vastuuta`, so in `v3` the liability is introduced there rather than
listed in the chip — which is arguably the cleaner division of labour: the chip
names the phase, the small print says what the phase involves. **It does mean
`vastuu` now appears exactly once in `v3`, in the footnote. Deleting the
footnote would take the block's load-bearing assumption with it**, which the
note below already says and now matters more.

**THE FIGMA NAMES ARE NOW WRONG FOR BOTH FRAMES AND I DID NOT CHANGE THEM.**
`7275:227` (now `v4` — see that section) and `7276:40127` (the old `v1`) both read
`✅ Tarjous vai pyyntihinta? — IN PROTO`. Two frames claiming IN PROTO is the
exact failure the marker convention exists to prevent, and neither title
matches its contents any more. Left alone because Jussi was actively editing
them; **rename before the next sync.**

### `v4` — the side-by-side comparison (2026-09-29)

**IT STOPS COMPOSING AND STARTS COMPARING, and that is the whole idea.** `v1`
walks a sequence (offer → resale → asking price) and `v3` states a whole and
shows its parts. Both are ONE row the reader has to resolve. `v4` is TWO
COLUMNS: what AutoVex pays on the left, what a Nettiauto listing is made of on
the right. The reader sets them beside each other instead of doing arithmetic —
the objection every version of this block has been designed around, answered
structurally rather than by withholding figures.

```
Nettiauton hinta vs. tarjouksesi                    (v3's heading, unchanged)
Jos vertaat hintoja, muista, että Nettiauton hinnat ja saamasi AutoVex-tarjous
tarkoittavat eri asioita. Tarjouksesi on kilpailutettu hinta, jonka autoliike
on valmis maksamaan autostasi nyt. Nettiauton hinta on pyyntihinta, joka
sisältää kaikki auton kulut ja katteen.

                                    Nettiauton hinta:      (slate-600)
                                    ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐
AutoVex-tarjouksesi:  (slate-950)   ╎ Kulut ja kate      ╎  slate-50 fill
┌───────────────────────────┐       ├╌╌╌ ONE SHARED EDGE ┤
│ 🪙 11 500 €               │       ╎ Sisäänosto         ╎
│ Sinulle maksettava summa  │       └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘
└──── 332px ────────────────┘       └──── 332px ─────────┘
*Jälleenmyyntiin sisältyvät autosta riippuen kulut, vastuu, riski, kate ja
tinkimisvara.
```

**THE BOTTOM ALIGNMENT IS THE ARGUMENT, AND NOTHING STATES IT IN WORDS.** The
green chip lands level with `Sisäänosto`, so the seller's offer sits exactly
where the dealership's purchase price sits and `Kulut ja kate` is visibly what
the listing adds ON TOP of it. Figma says `align:MAX` on the row; the proto is
`align-items: flex-end`, both columns hugging. **This is load-bearing layout,
not spacing** — take the alignment away and the two columns become two
unrelated lists. (An earlier pass did it with SPACE_BETWEEN on a stretched left
column; the frame moved to plain bottom-alignment and the proto followed. Same
result, simpler mechanism.)

**THE TWO GREY CHIPS SHARE ONE BORDER.** Figma sets a gap of **minus one**, so
their 1px edges land on the same line rather than drawing two. That is what
makes the pair read as one box — the listing price is the two of them together,
where a gap would make them two separate facts. CSS has no negative gap, so
`.na-cmp-stack > .belief-chip + .belief-chip` pulls itself up by `-1px`.

**IT READS THE SELLER'S OWN OFFER, AND IT IS THE ONLY ARM THAT DOES.**
`standingAmount(offer)` — the same definition the card and the accept handler
use, so a negotiation moves this figure with them. Verified: `?highest=12750`
renders `12 750 €` in the chip and the same figure on the card, twice on the
page and agreeing; a stored dealer reply moves it to the raised amount. `v1`,
`v2` and `v3` are static and zero-digit; **`v4` is the only one that can go
stale against the offer card if that call is ever changed.** It is a fact we
hold rather than an example we invented, which is what separates it from the
arithmetic every earlier version refused.

**THE CHIPS ARE LABEL-ONLY, AND THAT IS WHAT LETS THEM TAKE A TINT.** Every
sub-label came out over three passes — `Kulut, riski ja kate`, then
`Edelliselle omistajalle maksettu summa`, then `Edelliselle omistajalle`, then
nothing. The chips now carry a **slate-50 fill** with a **slate-400** dashed
border, and slate-500 on slate-50 measures **4.55:1** — passing AA by 0.05, the
exact number v2's chips hit on the same tint before they were moved to white.
It passes ONLY because there is no 12px text left in them; the 12px sub-labels
are what forced white in v2. **Reinstating a sub-label in these chips
reinstates that problem, and slate-500 would have to darken first.** The border
goes slate-400 for v2's own reason: white-on-tint is a 1.05 step, so the edge
has to carry the shape.

**THE BLUE LABEL IS GONE.** `AutoVex-tarjouksesi:` was `blue-600` for one
iteration and measured **4.52:1** — the thinnest margin anywhere on this page,
16px bold being outside WCAG's large-text allowance. It is **slate-950** now
(20.17:1), and the `-si` makes it the seller's own offer rather than a category.
The concern recorded against that blue is closed for this arm; it still applies
to every other `text-blue-600` on white in the product.

**`tinkimisvara` SURVIVES IN THE FOOTNOTE ONLY.** A draft between these versions
carried it in the lead as a verb; the frame replaced that clause. Worth knowing
when reading the arm: the one idea in this family that SHRINKS the perceived gap
rather than justifying it now sits in 12px small print. One-line change to raise
it.

**Transcribed from Figma `7299:40316`.** The id has changed twice — `7275:227`
held `v3`, then `v4`, and no longer exists; `7293:40268` and `7286:40154` are
copies left on the canvas. Geometry verified: card 720 (content 680), two 332px
columns at a 16px gap, column gap 8, chips pad 11 radius 8, green
`#F0FDF4`/`#22C55E`, dashed `#94A3B8` on `#F8FAFC`, label `#020617`. Measured
**331px desktop / 476px at 375px** against the frame's 329; the 2px-per-chip
difference is CSS border-box against Figma's stroke, same as every other arm.

**TWO THINGS KEPT FROM THE PAGE RATHER THAN THE FRAME**, both one-liners if
deliberate:

| Frame | Proto | Why |
|---|---|---|
| grey labels `#64758B` | slate-500 `#64748B` | one digit off the token, across three passes — a typo that has survived every edit |
| green amount `#166534` (green-800, 6.81:1) | `text-green-900` (8.70:1) | that colour lives in the SHARED `beliefChip`, so changing it moves `v1`, `v2` and `v3` too |

**IT STAYS TWO COLUMNS AT EVERY WIDTH, on Jussi's explicit instruction** — a
comparison that stacks stops being a comparison. Verified at 375px: columns
136px each, still side by side, bottoms still aligned, no horizontal overflow,
nothing clipped. The offer column's label wraps to two lines there and the
bottom alignment absorbs it.

**ITS WARM-UP IS ITS OWN NOW** (2026-09-30) — prod's card untouched plus one
info line under the CTA, where `v3` replaces prod's copy outright. See
**The warm-up screen** below for the fork and for the component the note reuses.

**FOUR FIGMA FRAMES NOW CLAIM `✅ Tarjous vai pyyntihinta? — IN PROTO`** —
`7299:40316` (this, the only true one), `7293:40268`, `7286:40154` (a `v3`
copy) and `7276:40127` (the old `v1`). Flagged on 2026-09-28 and again on
2026-09-29; it grows by one each iteration because the live frame is duplicated
rather than renamed. **There is still no mobile frame for `v4`** — the mobile
column's `7275:251` holds `v1`. The two-column-on-mobile rule came from Jussi
in chat, not from the file.

**No spec page entry**, following `v2`'s and `v3`'s precedent while the shape
settles.

### `v2` — the triage element (2026-09-23, first draft)

**THE THREE THINGS ON THE TABLE, AND THEY ARE TWO SEPARATE TESTS** (Jussi,
2026-09-24). Worth having straight before reading either arm, because it is
what makes keeping them apart matter:

| Test | Compares | Audience |
|---|---|---|
| 1 | the new **`Tarjouskilpailun tulos`** block against prod's chart | fair-offer sellers |
| 2 | that block **plus `v1`** against that block **plus `v2`** | undecided |

So `v1` and `v2` are not iterations of each other — they are the two arms of
test 2, and the result block is common to both. **Keep their design and their
content separate while ideating.** A shared sentence or a shared renderer that
"happens to fit both" is how a comparison stops measuring anything.


**`informed-decision=v2` keeps the auction-result block and replaces the
price-belief section with a triage:** the seller says what they are weighing up,
and only that branch answers. Same fair-offer gate as `v1`, same `EN_V1` forcing,
`section-triage` between the offers and the reject banner.

Four branches, and they are **the reject survey's own reason taxonomy asked
BEFORE the decision instead of after it** — hinta tuntuu matalalta · **näin
Nettiautossa korkeampia hintoja** · minulla on toinen tarjous · en tiedä
kannattaako myydä nyt. The Nettiauto argument is branch 2's answer rather than a
section every seller reads, so the doubt is named only by the seller who has it.

**BRANCH 2 NAMES THE SITE IN ITS LABEL** (2026-09-25, Jussi). It read
`Näin muualla korkeampia hintoja`; `muualla` made the seller translate their own
doubt before they could recognise it, and the doubt is almost always Nettiauto
specifically. The label now says so, which is also what makes the branch
self-selecting — a seller comparing against a trade-in quote or a private ad
should NOT open it.

**`Nettiauto` is a brand name and does not translate.** It stays `Nettiauto` in
the English gloss (`I saw higher prices on Nettiauto`), the same way
`Nettiauton hinta ja saamasi tarjous` already does in `v1`.

**The brand was already named in this initiative**, in `v1`'s section title and
in both retired ideation arms — so this is not a new exposure. It does still sit
under the standing constraint that **naming Nettiauto in seller-facing copy
needs legal and brand sign-off before production**, which is a decision for the
team rather than something the proto settles. The label is the FOURTH place the
brand appears in the arm; that is worth one line in whatever goes to legal, not
a separate question.

**Measured:** the longer label wraps to two lines at 375px — but so did the old
one (36 characters against 31, both past the one-line ceiling), so the button is
78px in both and nothing moved. `En tiedä kannattaako myydä nyt` already wraps
the same way, so two of the four labels take two rows on a phone by design.

**The counter-offer moves in with it.** In `v2` the card's negotiate button is
suppressed unless a negotiation already exists — `Näytä vastaus` survives, because
opening a reply is not an invitation to negotiate. The reasoning is the team's:
almost half of auctions reach a negotiation, many out of opportunity rather than
need, and each one adds days in which the seller can change their mind. So
accept is the card's only action and negotiating becomes a considered choice.

**Nothing is expanded on load** — the labels are the whole exposure, which is the
answer to the priming worry that kept euro figures out of the block in the first
place.

**COPY PASS 2026-09-24, JUSSI'S OWN WORDING, AND TWO THINGS MOVED WITH IT.**

**`Minulla on toinen tarjous` now ends in a counter-offer, not in "take the
other one".** It used to close with `Jos toinen tarjous on näillä ehdoilla
parempi, kannattaa ottaa se.` — honest, and it left the seller nothing to do
here. It now reads `…suosittelemme neuvottelemaan korkeimman AutoVex-tarjouksen
tehneen liikkeen kanssa samoista ehdoista`, followed by the same
**Tee vastatarjous** button the `low` branch carries. **The honesty is not
traded away** — the comparison sentence above it still names the terms that can
make a rival offer genuinely better (tied to buying another car, who handles the
paperwork and the liability, when the money lands), and the branch now points at
the thing the seller can actually change rather than at the door. Keep both
halves: the branch stops being honest the moment the comparison goes.

**So TWO branches offer the counter-offer, and they share one definition.**
`NEG_BTN` and `NEG_RUNNING` are declared once in `buildTriage`; each branch picks
by `hasNeg`. Adding a third entry point means reusing those, never a second
button string.

**`v2` CARRIES NO SELLER DATA AT ALL** (2026-09-24, Jussi's call, and it is the
rule for the whole block rather than a tidy-up). `buildTriage(offer)` reads the
offer's **id** and nothing else — no amount, no counts, no dates. Verified by
measurement: zero digits anywhere in `#section-triage`.

Three things follow, and the third is the reason:

- the result block directly above already prints this auction's figures, so
  repeating them taught nothing and created a second place they could go stale;
- nothing here can contradict the offer card or a live negotiation;
- **the block stops depending on the fair-offer gate to be true.** It is kept
  behind that gate today, but Jussi's note is that it should not have to be —
  and being static is what makes widening it a copy decision rather than a
  correctness one.

**EXACTLY TWO PHRASES STILL TIE `v2` TO THE FAIR-OFFER GATE**, both in the
`low` branch: `onnistuneen` and `suosittelemme hyväksymään`. Everything else in
the four branches is true of any auction at any price. Whoever widens the
audience rewords that one sentence and nothing else — which is why the
constraint is written at the branch, where they will be reading, and not at the
gate.

**The `low` branch lost its figures and gained the meaning.** It read
`25 autoliikettä perehtyi autoosi … yhteensä 138 tarjousta`, which restated the
row ~400px above it. It now reads `Korkein tarjous on onnistuneen
tarjouskilpailun tulos. Autoliikkeet perehtyivät autoosi ja korottivat
tarjouksiaan, joten hinta on se, mitä autostasi ollaan nyt valmiita maksamaan.`
A seller who opened this branch has already scrolled past the counts; what they
are missing is not the figures but what the figures MEAN. The closing clause is
the recorded `Nyt tiedät, mitä autostasi ollaan valmiita maksamaan.` reused, so
the two sections share vocabulary without sharing a sentence.

**THE DUPLICATION BETWEEN THE `low` BRANCH AND BLOCK 1 IS THEREFORE CLOSED**,
and it closed in the right direction: the result block keeps the figures and
the triage keeps the interpretation. It had been recorded a day earlier as an
accepted temporary overlap; it is not one any more, and it should not come
back — a branch that reprints the row above it is the shape to reject.

**The branch answers must stay honest in both directions.** That was the reason
`other-offer` used to end in "take it", and the replacement above is the first
time this rule has been traded against giving the seller an action. It held
because the comparison stayed; watch it in testing.

#### `v2`'s resale chain is its OWN function, not `buildBelief` with a flag

**`buildResaleChain()` (v2) and `buildBelief(amount)` (v1) are separate**, and
that is the fork the A/B above requires. A shared body with a `static` switch is
how two arms quietly converge, and converged arms measure nothing.

What IS shared is markup primitives only — `beliefChip()`, `BELIEF_ARROW`,
`BELIEF_FOOTNOTE`, hoisted to module scope. They carry geometry and no meaning,
so the two chains read as one visual grammar while owning their content
outright. **If `v2` ever needs a different chip SHAPE it gets its own
primitive** rather than a flag on that one.

| | `v1` — `buildBelief` | `v2` — `buildResaleChain` |
|---|---|---|
| first term | **`Saamasi tarjous`** · `Sinulle maksettava summa` | `Sisäänosto` · `Saamasi tarjous` |
| third term | `Autoliikkeen pyyntihinta` | `Autoliikkeen pyyntihinta` — **the same since 2026-09-28** |
| lead | opens on the CLAIM (`AutoVex-tarjoukset ja Nettiauton hinnat…`) | opens on the correction |
| middle term, footnote | identical today | identical today |
| reads seller data | yes | **no** |

**THE TWO ARMS ARE FOR INTERNAL DISCUSSION, NOT FOR A HEAD-TO-HEAD TEST**
(Jussi, 2026-09-28, and it settles a question this file raised twice). `v1` and
`v2` are how the team looks at two treatments side by side; **only ONE of them
is ever A/B tested, and it is tested against control.** So the fact that their
chains have converged — same third term, both static, one label pair and one
sentence apart — **is not a problem and should not be flagged as one.** Do not
keep them apart for the sake of a comparison that will not be run; keep them
apart only where the ideas genuinely differ.

The earlier table describing "test 2" as `v1` against `v2` was my reading, not
the plan. What is real: the result block is common to both, and whichever
treatment the team picks goes out against prod's chart.

The history below is kept because the reasoning still explains why each term
reads as it does; it no longer describes a difference between the arms. `v1`
used to open on the seller's own money, which was relatable and tied the block
to one auction — the inference "you are the previous owner" made FOR them
rather than by them.

**`Saamasi tarjous` IS WHAT PUTS THE SELLER BACK IN THE CHAIN** (2026-09-24,
Jussi). The sub-label was `Edelliselle omistajalle`, which described the OTHER
car — the one in the lead line — and left the seller to work out that they
stand in the same place. Saying `Saamasi tarjous` says it outright: the near end
is their offer, the far end is the number they saw advertised. **It names no
figure**, so `v2` stays static and the label is true at any price. So the arms
now differ on the FIGURE rather than on who the chain is about, which is a
cleaner thing for the A/B to measure than the version before it.

**The green and the coins stay on `Sisäänosto` even without a figure.** It is
still the money step and still the term the seller has to identify with; three
identical grey boxes would leave the sequence with no start. My call, not
Jussi's — flag it if the green now over-claims for a chip that names nobody's
actual euros.

**`Autoliikkeen pyyntihinta` closes `v2`'s chain** so the term the lead argues
about and the term the chain arrives at are the same words — and it keeps the
`ilmoitus` collision out of this arm entirely, which `v1` still carries in that
one label by Jussi's earlier call. **Measured:** it wraps to two lines inside
the triage panel from about 730px down (the panel's own 16px padding and border
make it narrower than `v1`'s card at the same viewport); `items-stretch` grows
all three chips together, so nothing overflows at any width down to 375px.

**`v2`'s TWO GREY CHIPS ARE WHITE NOW, AND THE FILL WAS ALSO A CONTRAST BUG**
(2026-09-25, Jussi asked for the colour; the second half came out of measuring
it). `.belief-chip` sets no background, so in `v1` the chips fall through to
the section's **white** card — which is where the recorded 4.76:1 for the
slate-500 sub-labels comes from. Inside `v2`'s triage panel they fell through
to its **slate-50** instead, and nobody had re-measured after the fork:
`Kulut, vastuu, riski ja kate` was at **4.55:1**, passing AA by 0.05. It reads
4.76 again now.

**WHITE IS THE ONLY FILL AVAILABLE, AND THAT IS A LIMIT RATHER THAN A CHOICE.**
Every tint tried behind those sub-labels on this page has taken them under or
to the edge of AA — 3.86 on slate-200, 4.32 on gray-100, 4.35 on blue-50. **Do
not give these chips a tinted fill**; if one is ever wanted, the sub-label has
to leave slate-500 first.

**The BORDERS do the separating, because white on slate-50 is only a 1.05
step.** Both go to **slate-400** — 2.45 against the panel, where the inherited
slate-300/slate-200 pair measured 1.42 on the solid chip, which is why
`Autoliikkeen pyyntihinta` still read as background after the fill alone.
**Both at the same weight**, deliberately: the old pair made the dashed term
darker than the solid one, which conflates "unknown" with "louder". At one
weight the DASH PATTERN is the only difference between them, so it is the only
thing carrying the meaning — and keeping that signal was Jussi's own condition
on the change.

**Scoped to `v2` by a `resale-paper` class on the two chips**, passed through
`beliefChip`'s `cls`, so `v1` is untouched — verified after: transparent fills,
slate-300 dashed, slate-200 solid, 264px. The green chip keeps its own
green-50 fill and green-500 border in both arms.

**THE CHAIN IS SYMMETRIC INSIDE THE PANEL, AND IT NEEDED ITS OWN RULES.**
`.triage-panel p` sets a 12px paragraph rhythm, so `v2`'s lead sat 12px above
the row while the shared `.belief-note` put 28px below it — lopsided, and only
in `v2`. `.resale-chain > p` and `.resale-chain .resale-note` now put **16px on
both sides**, which is the `mb-4` the markup always asked for, so the chain
reads the same inside a panel as it would standing alone. Both rules TIE with
`.triage-panel p` on specificity (one class plus one element), so source order
decides and they are placed below it deliberately — **keep them there.**

That is also why `v2` has its own footnote string rather than
`BELIEF_FOOTNOTE`: `v1` keeps the 28px it was given. Forking a twelve-word
string is what the arms being free to move apart actually costs.

**The `timing` branch is two paragraphs** (2026-09-24). It was one 250-character
sentence and it carried a grammatical error — `välttävät tarjoavansa autoista
jotka` — so it was rewritten rather than reflowed: the validity fact stands
alone, and the re-listing consequence and the dealership-memory point follow
together. My wording, not Jussi's.

**`v1` was verified unchanged at the time of the fork** — 264px at 1024,
`11 500 € / Sinulle maksettava summa`, `Ilmoituksen pyyntihinta`, 28px footnote
gap. All three of those have since changed; the height is 288px now. One
thing did cross over the day before the fork and has NOT been reverted: the
lead's second clause and the 28px footnote gap landed in both arms on
2026-09-24. Both are improvements to the same argument rather than v2-specific
ideas, so they were left in place; **open, if `v1` is meant to be frozen at its
pre-2026-09-24 wording, say so and it is a two-line revert.**

`hasNeg` tests `negStatus(...) !== null`, not truthiness — `negStatus` returns
**0** for a counter-offer awaiting a reply, so `!!` would re-invite a negotiation
that is already running.

**No spec page yet, deliberately** (the team's call while the shape is settling),
and all copy is placeholder like the rest of this initiative. The reject survey is
untouched and must stay that way: its reason mix is how we read whether asking
earlier changed anything.

### ONE gate, read once, and both blocks share it

`idShow` in `renderMain`:

- the arm is on;
- `pas` is in `DECISION_OPEN` — the four price tiers, a final offer or a closed
  negotiation;
- **and `req.fair_offer === true`.**

`buildInsights` takes it as an argument rather than deriving its own condition,
so the two blocks cannot drift apart, and **widening the audience later is a
one-line change here** rather than an edit per section. That widening is a
stated next step, which is why the predicate is named rather than inlined.

**THE THRESHOLD IS NOT IN THIS REPOSITORY AND MUST NOT BE.** The definition of a
fair offer is a separate discussion and `Claude-Figma` is public, so nothing
here computes one: `BASE` carries `fair_offer: true`, `?fair=0` flips it, and
the bar's **Auction settings** has a `Fair offer` field so the other case is one
click away. Production already identifies a fair offer on the front end, so the
real page reads a flag too — this is the data contract, not a proto shortcut.

**AND THE RULE COVERS PROSE, NOT ONLY CODE — IT NEARLY SHIPPED ONCE.** On
2026-09-18 the corrected fair-offer definition was recorded in THIS FILE with
the ratio spelled out, two screens above the paragraph that says the ratio
stays out. `CLAUDE.md` is tracked, so that would have published it. Caught on
2026-09-21 in a pre-push check, while the commit carrying it was still
unpushed; it was rewritten out of the commit rather than fixed in a later one,
because history is public too.

**So: before any push, grep the staged tree for the ratio, not just the diff.**
The leak arrived as an explanatory sentence in a note ABOUT the rule, which is
exactly where it is least likely to be looked for.

**Say REFERENCE PRICE, not "our estimate"** (2026-09-16, Jussi's term). A fair
offer is defined as a share of the reference price, and the DB field behind it is
named for an estimate — but the value it holds may be a **GT-X estimate, a sales
advisor's estimate given during the review call, or any later corrected value**.
Calling it "the estimate" implies one machine number and gets the denominator
wrong; the seller's OWN estimate is a different field again. **The ratio itself
lives outside this repo** — see the private notes, not this file.

**Outside the gate the seller gets PRODUCTION'S BLOCK, untouched** — the
three-column `dl`, the chart and the date row. Never a stripped-down version. A
thin auction (`VERDICT_MIN_BIDDERS`) lands in the same place, so the two
exclusions share one fallback.

### Block 2 — `Tarjous vai pyyntihinta?`

**REPLACED 2026-09-18, AND THE REPLACEMENT CAME OUT OF THE IDEATION SET RATHER
THAN FROM ANOTHER PASS AT THE ORIGINAL.** Jussi iterated in Figma across three
versions; this merges the old equation's three-term geometry with 2c's
sequencing. Everything below the next few paragraphs is the history of
`Näin vertaat tarjoustasi` — the safety mechanism, the palettes and the type
scale all still govern, the strings do not.

**What it is now:**

```
Tarjous vai pyyntihinta?
AutoVex-tarjoukset ja Nettiauton hinnat tarkoittavat eri asioita. Autoliikkeen
pyyntihinta ei kerro, mitä auton edelliselle omistajalle on maksettu tai
välttämättä mihin hintaan auto myydään.
┌──────────────────┐   ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐   ┌──────────────────┐
│ 🪙 Saamasi tarjous│ → ╎ Jälleenmyynti    ╎ → │ Autoliikkeen     │
│ Sinulle maksett… │   ╎ Kulut, vastuu,   ╎   │ pyyntihinta      │   (no sub-label)
└──────────────────┘   └╌ riski ja kate ╌╌┘   └──────────────────┘
*Jälleenmyyntiin liittyy autosta riippuen valmistelua, kuluja ja myyjän vastuuta.
```

**`vastuu` IS THE LOAD-BEARING WORD, AND IT IS AN ASSUMPTION THE BLOCK INVITES
RATHER THAN A CLAIM IT MAKES** (2026-09-18, Jussi's addition). It means the
dealership's responsibility for the car **after** it sells it on. The reasoning
the reader is left to complete: a dealership carrying that liability has reason
to put the car right first, so whatever a repair or a set of tyres cost is
already inside the advertised price. **The block never states this as fact and
must not start to** — "the dealership must repair it" is a claim about law and
practice we are not making.

**THAT IS WHY THE FOOTNOTE NO LONGER LISTS COSTS.** A list states as fact what
is really an assumption about one particular car, and it was always the weakest
half of the block: the old six-item version existed to outrun what a reader
could name themselves, and the four-item version had already lost that. The
footnote now says what reselling **involves** rather than what it **costs**,
hedged with `autosta riippuen`. **Do not turn it back into a list** — the
assumption is now carried honestly by `vastuu`, where a list carried it as fact.

**THE THIRD TERM SAYS `Autoliikkeen pyyntihinta` NOW** (2026-09-28, Jussi), so
the `ilmoitus` collision below is closed in BOTH arms. That word is the
SELLER's everywhere else in the product, and this label was the last place it
still named the dealership's listing.

**THE LEAD LINE IS THE WHOLE CORRECTION, and it is the strongest sentence this
initiative has produced.** It stops arguing about the SIZE of the gap and says
the advertised number is **silent about the seller's side**. The reader
completes the parallel themselves: that car had a previous owner who was paid
something invisible, and they are that person now. Nothing in it defends
anyone, which is what makes it survive the reader who already "knows how they
trick us" — there is no claim about fairness to bounce off, only a statement
about what a number omits.

**IT SAYS `Autoliikkeen`, NOT `Myynti-ilmoituksen`, AND THIS IS A GENERAL RULE
FOR THIS PRODUCT.** `ilmoitus` is the **seller's own word** everywhere else —
the funnel submits with `Lähetä ilmoitus`, the success screen says
`Ilmoituksesi tarkistetaan`, the price step labels their figure
`Pyyntihintasi`. A seller who published an ad twenty minutes ago reads
"myynti-ilmoituksen pyyntihinta" as **theirs**. It is the same collision that
killed `Auto-ilmoituksien pyyntihinnat…` an iteration earlier, where the fix
was `Muualla`; `Myynti-` does not close it, because their listing is a sales
listing too. **Never use `ilmoitus` for the dealership's listing.** The third
term moved to `Liikkeen pyyntihinta` for the same reason, so the collision is
gone from both places.

**ARROWS, NOT `+` AND `=`, AND THE MIDDLE TERM NAMES A PHASE.** An equation asks
to be solved; a sequence does not. `Jälleenmyynti` is a phase word where `Kulut`
was a quantity word — **you cannot subtract a phase**, which makes it a second
line of defence behind the dashed box rather than a rename.

**The third term lost its sub-label** (`Ilmoituksessa näkyvä hinta`). With
`Liikkeen pyyntihinta` naming the party, the gloss restated it.

**THE SECTION TITLE IS `Tarjous vai pyyntihinta?`, AND IT TOOK TWO PASSES TO
GET THERE** (2026-09-28, Jussi, `v1` only). It was
`Nettiauton hinta ja saamasi tarjous`, which named both things being confused
before the reader met a sentence. That went to `Tiesitkö?` — which names
nothing, and addressed the reader as someone who does not know, the one posture
the recorded reader for this block (*"of course I know how they trick us"*)
rejects. **`Tarjous vai pyyntihinta?` names the CONFUSION rather than the two
prices**, which is the job, without the quiz-question voice. The title-voice
risk recorded against `Tiesitkö?` is closed.

**The body keeps the claim sentence the title change forced**, and it earns its
place either way: `AutoVex-tarjoukset ja Nettiauton hinnat tarkoittavat eri
asioita.` states what the block is about in the block, not in its heading. The
old sentence follows as the support. **Keep that order** — flipped, the block
corrects something the reader has not been told is in dispute.

**THE LEAD OPENS ON AN INSTRUCTION NOW, AND THE SECOND SENTENCE LOST ITS
SECOND CLAUSE** (2026-09-28, Jussi, `v1` only). It reads
`Muistathan kun vertaat hintoja, että AutoVex-tarjoukset ja Nettiauton hinnat
tarkoittavat eri asioita. Autoliikkeen pyyntihinta ei kerro, mitä auton
edelliselle omistajalle on maksettu.`

`Muistathan kun vertaat hintoja` names the MOMENT the block is for — the seller
mid-comparison — which is work neither the title nor the claim was doing. And
dropping `…tai välttämättä mihin hintaan auto myydään` (added 2026-09-24) puts
the correction back to one clean claim: **`v2` keeps that clause, `v1` does
not**, so the two leads are now different in substance rather than only in
their opening.

**The footnote gap is 16px, matching the lead's own `mb-4` above the row.** It
had been 28px since 2026-09-24, when the footnote read as the row's next line
at 16px and the fix overshot; `v2` was equalised to 16 on 2026-09-24 and `v1`
now agrees. Measured 16/16 in both arms at 1024 and 375.

**Measured (2026-09-28):** `v1`'s `section-belief` **252px desktop / 548px at
375px**, against 288 / 560 before this pass and 264 / 536 before the claim
sentence. The shorter second sentence and the 12px of footnote gap are where
it went.

**A SPELLING NOTE, BECAUSE IT WILL COME BACK.** The third term was asked for as
`Autoliikeen pyyntihinta`; Finnish takes the double k — **`Autoliikkeen`** —
which is what `v2`, the lead sentence and the support-banner copy already use.
The proto ships the correct spelling.

**THE TWO ARMS' LEADS HAVE FORKED, AND `decision-i18n.js` NEEDS BOTH KEYS.**
They were the same string, so the dictionary held one entry; `v1`'s change
would have left `v2` rendering Finnish inside an English page. Both are listed
now. **Any future edit to one arm's lead has to add a key rather than replace
one** — the dictionary is keyed on rendered text, so a replaced key silently
drops the other arm's translation and nothing errors.

**THE LEAD GAINED A SECOND CLAUSE ON 2026-09-24** — `…tai välttämättä mihin
hintaan auto myydään.` Jussi's wording, and it closes the one hole the sentence
had: a seller could accept that the previous owner's figure is invisible and
still read the advertised price as what the car IS worth. It now says the
advertised number is not a sale price either. **It does this without naming a
discount or a rate**, which is what keeps the block out of the arithmetic it has
always refused to invite.

**THE FOOTNOTE SITS 28px BELOW THE ROW, AND THE RULE IS DOUBLED FOR A REASON
WORTH KNOWING.** It read as the row's next line at 16px. `.belief-note` is
hand-written (`mt-7` appears nowhere else on the page, so the Play CDN would
generate it a tick after this JS-built block renders) — and it is **doubled**,
`.belief-note.belief-note`, because in `v2` this block renders inside a triage
panel where `.triage-panel p` is a class PLUS an element and out-specifies a
single class, zeroing the margin. Measured 28px in both arms after the fix; it
was 0 in `v2` and 16 in `v1` before it. **A single class silently works in one
arm and not the other** — that is the trap, not the specificity itself.

**`vastuu` and `riski` are the two words doing the work.** Refurbishment a
sceptical seller calls markup; the risk that the car does not sell, and the
liability the dealership carries for it afterwards, are real asymmetries they
are being relieved of. They cannot be dismissed as padding, and — unlike a list
of costs — they are assumptions carried as assumptions. **Protect both if the
sub-label is ever shortened.**

**Measured after the claim sentence landed, superseded by the figures above:**
`v1`'s `section-belief` was **288px desktop / 560px at 375px** — the lead goes 2 lines to 3 on desktop and
4 to 6 on a phone, so the sentence costs 24px either way. Before it, and after
the 2026-09-24 second clause, it was **264 / 536**, against
228 / 500 before that — the lead takes a second line on desktop and a fourth on a
phone, and the footnote gap adds 12px. Below 620px the row stacks and
`.belief-op` rotates 90°.
Contrast unchanged: 8.70 for the figure and its sub, 14.63 for the two dark
terms and the arrows, 7.58 for the footnote, **4.76 for the slate-500 sub** —
the floor, passing only because the chip behind it is white.

**2b IS GONE (2026-09-18), 2c REMAINS.** Its self-contradiction was the defect
this replacement fixed, so it had nothing left to offer. Removed: the section
shell, the render gate, `buildListingPrice`, the three `.lp-*` rules and its
spec-page block. **The spec page still numbers the survivor `2c`** — the
numbering is not shifted, for the same reason change 4's was not: the team has
the page and a reference has to keep resolving.

**A REAL BUG CAME OUT OF THIS, AND THE LESSON IS ABOUT VERIFICATION, NOT THE
CODE.** Replacing `buildBelief` was done as index-based surgery — cut from
`function buildBelief` to the next comment banner — and `buildListingPrice` sat
*inside* that range. It went with it. `renderMain` then threw
`buildListingPrice is not defined` at 2b's gate, and **because the throw aborted
the rest of the function, every section after it stopped rendering — including
`Tarjouskilpailun tiedot`.** Jussi saw a section disappear that nobody had asked
to remove.

The verification pass after the replacement measured `#section-belief` and
declared it good. It was good. **Measuring the thing you changed does not tell
you what you broke** — after any edit to `renderMain` or the functions it calls,
list EVERY section with its hidden state and read the console, because one throw
silently truncates the page from that point down. Two cheap habits that would
have caught it: `document.querySelectorAll('section[id^="section-"]')` with
`.classList.contains('hidden')`, and an errors-only console read.

**Index-based cuts over a range you have not just listed are the hazard.** Prefer
an explicit start-and-end string pair whose contents you have read, and grep for
the removed symbol afterwards.

---

**History below: `Näin vertaat tarjoustasi`, the block this replaced.**


`buildBelief(amount)`. THREE TERMS, read left to right as an addition the reader
completes themselves:

```
Näin vertaat tarjoustasi
Muualla näkemäsi pyyntihinnat sisältävät myös auton myyntiin liittyviä kuluja.
┌──────────────────┐   ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐   ┌──────────────────┐
│ 🪙 Saamasi tarjous │ + ╎ Kulut            ╎ = │ Liikkeen pyynti… │
│ Sinulle maksett… │   ╎ Vaihtelee autoit ╎   │ Ilmoituksessa n… │   (no full stops)
└──────────────────┘   └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘   └──────────────────┘
*Kuluja ovat autosta riippuen esim. kunnostus, katsastus, säilytys,
markkinointi, arvonalenema ja kate.
```

**It came from Jussi's own Figma draft** (2026-09-14). He built the equation —
three terms, operators between, sub-label under each — directly in
`C2B Seller – Ad creation`, and this is that shape with two changes made when it
was turned into another version above his: the first term carries the seller's
real figure, and the costs term is marked unknown.

**ONLY THE FIRST TERM IS FILLED, BECAUSE IT IS THE ONLY ONE WE HOLD.** The offer
is ours to state — the real amount, the coins icon, and a filled chip. The
resale price and the costs are not ours, so they are outlines.

**THAT CHIP WEARS THE VERDICT TAG'S EXACT GREEN** (2026-09-14): `green-50` fill,
`green-500` border, `green-700` icon — the same three values as
the recommendation tag, verified against its computed styles rather than by
eye. It was blue-50/blue-600/blue-400, on the reasoning that green is the
accepting direction and this block is not the recommendation. **Jussi's call
reverses that, and it holds:** the green term IS the money the seller gets by
accepting, so here green points at the same act the verdict recommends instead
of competing with it.

**EACH CHIP NOW BORROWS A WHOLE EXISTING COMPONENT'S PALETTE, TEXT INCLUDED**
(2026-09-15, Jussi's call, and the reason given was that it simplifies the
build):

| Chip | Borrowed from | Label | Sub-label | Icon |
|---|---|---|---|---|
| the seller's offer | the `Suosittelemme hyväksymään` tag | green-900 | green-900 | green-700 |
| `Kulut` · `Pyyntihinta` | `AuctionStats` | slate-800 | **slate-500** | — |

So the green chip is now **colour-identical to the verdict block** — green-50
fill, green-500 border, green-700 icon, green-900 text at both sizes, exactly
what that block already uses — and the two outline chips are AuctionStats' own
value/label pair, whose figures were already slate-800 bold and whose labels are
slate-500.

**This replaces the earlier rule that the label text stays slate-800 so the
three terms read as one set.** That kept the container and its contents on
different systems, which is the thing a dev has to special-case: there are now
two palettes on this page and each chip takes one whole. The set still reads
together because the geometry is identical across the three.

**The footnote stays slate-600**, not slate-500 — it is the block's own small
print rather than a label inside a borrowed component, and slate-500 is close to
its AA floor (see the table below).

**THE COSTS TERM IS DASHED, AND THAT IS THE WHOLE SAFETY MECHANISM.** Every
earlier version of this block had to stop the seller running the arithmetic
backwards, and each did it by hiding a boundary — a gradient with no locatable
edge, then no fill at all. An equation cannot hide its terms, so it says the
quiet part instead: the box is dashed and its sub-label reads
`Vaihtelee autoittain`. **A dashed box reads as a blank to be filled, not as a
quantity**, so there is nothing to subtract from and no proportion is claimed.
**Filling that chip, or giving it a figure, breaks the block.**

The sub-label was `Vaihtelee autoittain – emme tiedä tarkkaa summaa.` and was cut
to two words. The dash clause was the picture apologising in prose — the dashed
box already says it, and a term in an equation should read as a term.

**THE LEAD LINE NAMES WHERE THE SELLER SAW THOSE PRICES, AND THAT IS ITS WHOLE
JOB** (2026-09-16). It used to open `Auto-ilmoituksien pyyntihinnat…`, which on
this page is genuinely ambiguous — the seller has an `ilmoitus` of their own,
made twenty minutes ago, and nothing in that phrase says otherwise. **`Muualla`
is the fix, in one word.** It cannot be read as their own ad.

It also lost its second sentence (`Huomioi tämä, kun arvioit…`), which was the
instruction — and the section header `Näin vertaat tarjoustasi` already gives
that instruction, so the lead only has to point at the prices. **180 → 78
characters**, four lines to one on desktop and five to three on a phone.

The costs stay **unattributed** (`auton myyntiin liittyviä`, not
`liikkeen kulut`). Naming the party would be clearer and the footnote already
says `kate`, but it invites the resentment this block exists to avoid.

**THE FOOTNOTE IS A LIST BECAUSE LENGTH IS THE POINT — and it was cut anyway**
(2026-09-16, Jussi's call, on length). It named three FACTORS, then NINE costs,
and now **six**: `kunnostus, katsastus, säilytys, markkinointi, arvonalenema ja
kate`. Gone are `takuu`, `kuljetus` and `rahoitus`; the closing sentence about
the car and the market folded into `autosta riippuen` at the front.

The reaction to aim for is still **"I had not thought of half of those"**, and
that only lands if the list outruns what the reader could have listed
themselves — **so the floor is real, and six is close to it.** Do not cut
further without replacing the mechanism. What was traded for is legibility: 168
→ 103 characters, five lines to three at 12px on a phone.

`esim.` still does the hedging: examples of what a dealership adds, not an
exhaustive or audited list. **No figure against any of them, `kate` least of
all** — a euro amount there hands the seller something to resent rather than
something to understand.

**THE FIRST TERM NO LONGER CARRIES A FIGURE** (2026-09-28, Jussi). It read the
STANDING offer via `standingAmount(offer)` — the same definition the card and
the accept handler use — and it now says `Saamasi tarjous`. `buildBelief()`
therefore takes no arguments, and **`v1` is as static as `v2`**: measured, zero
digits anywhere in `#section-belief`. Nothing in the block can go stale against
the offer card, and a negotiation moves nothing here. Restoring the figure
means restoring the parameter and its call site together.

**THESE TWO BLOCKS ARE ON THE SITE'S BODY SCALE, NOT THE DECISION PAGE'S OLD
14px** (2026-09-14). Prod styles the `p` ELEMENT `text-base leading-snug
sm:text-lg`, so bare body copy anywhere in the product is 16px, and the proto's
funnel steps — whose paragraphs carry no size class — render at 16px too. The
decision page only looked like an exception because these blocks set `text-sm`
explicitly: prod's own `C2BDecision.vue` contains exactly TWO `text-sm` uses and
both are a deliberate override on the support banner, not a page convention.

| Role | Class | Size |
|---|---|---|
| body copy — the verdict's lead line, the headline's paragraph, the lead line above the equation, chip labels, operators | `text-base` | 16 / 24 |
| fine print — the verdict's recommendation sentence, chip sub-labels, the footnote | `text-xs` | 12 / 16 |
| block 1's headline | `font-display text-xl font-bold leading-snug` | 20 / 27.5 Barlow |
| **`AuctionStats`, untouched** | `text-xs xs:text-sm` | its own, transcribed from prod |

Verified against `price.html`, where the funnel's own body copy measures 16px
and its hint lines 14px.

**THE MIDDLE TIER WENT AWAY, AND THAT IS JUSSI'S CALL** (2026-09-14). The sweep
had put every small string on `text-sm`; he named five that belong at 12px
instead, so the blocks now run 16 or 12 with nothing between them:

- `Sinulle maksettava summa` · `Vaihtelee autoittain` ·
  `Ilmoituksessa näkyvä hinta` — the three chip sub-labels
- `*Kuluja ovat autosta riippuen esim. …` — the footnote
- `Pidämme korkeinta tarjousta…` — the verdict's recommendation sentence, **now
  deleted with the block it sat in** (2026-09-16); the 12px tier is what the
  replacement `Suosittelemme hyväksymään` tag inherited

**The shape this leaves:** a 16px term with a 12px gloss, repeated in every
chip — and in block 1 a 12px tag over a 20px headline, so the label is the
quietest thing in the row and the payoff is the loudest.

**The headline went UP a notch at the same time** — `text-lg` → `text-xl`, so
20px Barlow bold between the 12px tag above it and the 16px paragraph below. It
is the payoff line and reads as the block's own title rather than as a bolder
sentence. At 375px it wrapped to three lines while it was the long
`Nyt tiedät…` string; the shorter `Autosi arvo on nyt tiedossa!` takes **two**.

**Heights, after every pass so far.** Auction details 353 → 397 → 368 → 288 →
**254** desktop and 470 → 558 → 543 → 380 → **379** on a phone; price belief
252 → 272 → 260 → **220** and 532 → 644 → 596 → **508**. **Both blocks now sit
well below where they started** while carrying 16px body copy — auction details
is **99px shorter on desktop and 91px shorter on a phone** than the original —
368 → 288 from dropping the painted block and the third sentence, then 288 →
**254** when the tag moved onto the headline's line and stopped costing a row of
its own. Phone: 543 → 380 → **379**, since stacked it still takes that row.

**Contrast, measured against the rendered pixels:**

| Label | On | Size | Ratio |
|---|---|---|---|
| `Suosittelemme hyväksymään` — green-900 | green-50 | 12px/700 | **8.70:1** |
| `11 500 €` — green-900 | green-50 | 16px/700 | **8.70:1** |
| `Sinulle maksettava summa` — green-900 | green-50 | 12px/400 | **8.70:1** |
| `Kulut` / `Liikkeen pyyntihinta` — slate-800 | white | 16px/700 | **14.63:1** |
| chip sub-labels — slate-500 | white | 12px/400 | **4.76:1** |
| the footnote — slate-600 | white | 12px/400 | **7.58:1** |

All against 4.5:1, all AA. **The slate-500 sub-labels clear it by 0.26**, which
is the whole margin — they pass because the chip behind them is WHITE. Every
recorded slate-500 failure on this page was against a tint (3.86:1 on slate-200,
4.35:1 on blue-50, 4.32:1 on gray-100), so **putting any fill behind those two
chips breaks their contrast**, not just their meaning.

**The operators sit on the row's centre line.** `.belief-op { align-self:
center }` in hand-written CSS, not a `self-center` utility: the row is
`items-stretch` so the three terms match the tallest, and without this the `+`
and `=` stretch with them and settle at the top of a chip's height. Hand-written
for the usual reason — the Play CDN generates utilities a tick after the render,
which would drop the operators on first paint.

**THE THIRD TERM IS `Liikkeen pyyntihinta`, AND IT WRAPS IN ONE NARROW BAND**
(2026-09-16). It was `Pyyntihinta`; naming the dealership says WHOSE asking
price and reinforces the lead line's `Muualla`. Note this runs the opposite way
to the lead line, which deliberately leaves the COSTS unattributed — naming the
party is clarifying on the price and resentment-inviting on the costs.

It is 160px at 16px/700, against ~182px of chip at full width, so measured:
**one line at 730px and above, two lines between 620 and ~715px** (the section
goes 220 → 244 → 300 as the column narrows), and one line again below 620 where
the equation stacks to full-width rows. The wrap is not a break — `items-stretch`
grows all three chips together and nothing overflows — but a longer label than
this would wrap on a laptop, so **that is the length ceiling for a chip label.**

**Below prod's `sm` it stacks** — three ~200px terms cannot sit in a 287px
column — and the operators become row separators. `.belief-eq.belief-eq` is
doubled for the same reason every other rule in this block is: `.belief-eq` and
Tailwind's `items-stretch` / `gap-3` are one class each, so source order decides,
and the Play CDN appends its utilities after the page's own `<style>`.

**NO ALTERNATIVE ROUTE IS NAMED** — not a private sale, not a trade-in, not
another dealership. The block answers why the advertised number was bigger and
stops.

**What the earlier versions were, in one line**, since the reasoning still
applies: a bordered list of rows (read as a FAQ), a two-bar equation, one
stacked bar with a legend, the bar self-labelling, the previous-owner framing,
the seller's own offer in a sized segment, a gradient with no locatable edge,
and no fill at all. **The rule that survived all of them: if a revision needs a
paragraph to make the picture land, the picture is wrong.**

### The ideation set that produced block 2 — both arms removed (2026-09-18)

Two extra treatments ran beside the original block for one day so the team could
compare approaches rather than read one. **Both are gone from the proto**; the
block above absorbed what worked. Kept here because the reasoning outlived them.

| Arm | What it tried | Outcome |
|---|---|---|
| **2b** `Nettiauto-hinta on eri asia` | two side-by-side cards, a listing price with its inclusions tagged against the seller's figure | **Removed.** It asserted what a Nettiauto price IS and then qualified itself in its own footnote two lines later |
| **2c** `Nettiauto-hinta on tämän ketjun päässä` | a five-stage chain, no body copy at all | **Removed.** Its sequencing survived as the arrows in block 2 |

**What the set proved, and it is the part worth keeping:**

- **A sequence beats an explanation for this reader.** Sellers tell us in testing
  they already know how this works — "of course I know how they trick us" — and
  that reader dismisses an explanation. Arrows made it into block 2 for this
  reason; `+` and `=` did not survive.
- **Never state a claim in a block and negate it in that block's own small
  print.** 2b's defect, and the reason block 2's lead says what a price does NOT
  tell you rather than what it IS.
- **Name actions, not costs, when the reader is suspicious.** 2c's middle steps
  said `Kunnostaa ja katsastaa` (what a dealership DOES) rather than
  `kunnostuskulut` (what it CHARGES). An argument reads as us defending the
  buyer. Block 2's `Jälleenmyynti` is the same instinct in one word.
- **Attribution plus margin together reads as a grievance.** 2b attributed the
  costs to the dealership and kept `kate` out for that reason. Block 2 does the
  reverse — it carries `kate` in the sub-label but attributes the phase, not the
  party — and that trade is live, not settled.
- **Five stages was too many for one row.** Nine items including arrows left the
  terminal node on exactly its label's width; three terms breathe.

**One bug, and the lesson is about verification.** Replacing `buildBelief` was
done as an index-based cut whose range also contained `buildListingPrice`, so
that function went with it. `renderMain` threw at 2b's gate, and **a throw
aborts the rest of the function**, so every section below it stopped rendering —
including `Tarjouskilpailun tiedot`. The verification pass had measured the
block that changed, found it correct, and reported it. **Measuring what you
changed does not tell you what you broke:** after any edit to `renderMain` or
what it calls, list EVERY section with its hidden state and read the console in
a FRESH tab — this pane retains console messages across reloads, which nearly
produced a second false report.

### The value of the auction belongs in block 1, not block 2

Asked for on 2026-09-14 and placed deliberately. The seller's dilemma is real —
a local dealership offers 10 000, the auction returns 11 500, they have seen
listings at 13 500, and they cannot see what AutoVex was worth. But **block 1
already makes the competition argument**, so the payoff is its missing last line
rather than a new section. Putting it in block 2 would have been a third
statement of the same argument on one page, which is what killed
`Muistathan nämä`.

The line is **`Nyt tiedät, mitä autostasi ollaan valmiita maksamaan.`** — the
auction's value stated as KNOWLEDGE, which is what the sellers who carry the
result to a local dealership have already worked out for themselves.

**Deliberately NOT a comparison against what one dealership would have offered.**
Two reasons, and the second is the stronger:

- **We hold no such figure.** There is no counterfactual on the page. The
  closest proxy is the spread between the lowest and highest bid, which both
  reveals that somebody valued the car well below the top bid and overstates our
  own value, since the lowest bidder is the least interested dealership rather
  than a typical one.
- **"We beat a single dealer by X" invites the seller to go and check.** That
  costs decision time, which is one of the tertial's own key results — and the
  paper-to-dealership behaviour proves sellers already have the instinct.

**The paper-carrying behaviour stays off the page** for the same reason. It is
good evidence the auction creates value and naming it tells sellers to do it.

**Delete, if the idea is dropped** — the registry entry, the page's declaration,
the arm reader, `buildBelief` / `buildResaleChain` / `buildNettiauto` /
`buildNettiautoCompare` / `buildTriage`, `buildAuctionVerdict` +
`VERDICT_MIN_BIDDERS`, the five `section-*` blocks (`belief`, `nettiauto`,
`nettiauto-compare`, `triage`, plus the verdict inside `insights`), the
`beliefChip` / `naCmpChip` / `BELIEF_*` primitives and the `.belief-*` /
`.na-bar` / `.na-cmp-*` / `.resale-*` rules, `WARMUP_COPY_V3`, `fair_offer` from `BASE` and
the `fair` field, the `idShow` gate (put `buildInsights` back to `APR_V1` alone
for both the grid and the chart's top rule), `if (ID_V1) { EN_V1 = true; }`,
this initiative's keys in `decision-i18n.js`, and the spec page.

### It used to SUBSUME Enhanced negotiations — gone with that initiative

**Removed 2026-10-16:** Enhanced negotiations is completed, so its changes are
the default view and the forcing line went with the arm. History:

`if (ID_V1) { EN_V1 = true; }` in `decision.html`, immediately under the
`ID_V1` declaration, and that is the whole mechanism. Two reasons:

- **A demo of this arm beside the OLD cards, status lines and modal would be a
  review of a page that will never exist.** This is where the whole decision
  page is being reconsidered, so it has to show the whole thing.
- **The colour system is only legible when both halves are on.** Enhanced
  negotiations establishes green accepts / blue negotiates / red rejects on the
  buttons and in the modal; Informed decision now carries the same three through
  the new sections. Neither reads as a system alone.

**`enhanced-negotiations=v1` is UNTOUCHED and stays reviewable by itself** — it
is real work in development. The dependency runs one way only; nothing about
this reaches that initiative, its spec or its scope. Verified: the arm alone
still renders the green accept button, the rebuilt modal and prod's own insights
block, with none of the ideation sections.

The reassignment deliberately sits at the `ID_V1` site rather than being folded
into `EN_V1`'s own declaration, so the coupling lives in the one place it is
decided. **Delete those two lines and Enhanced negotiations is unaffected.**

**THE SPEC PAGE DESCRIBES WHERE THE IDEA IS, NOT HOW IT GOT THERE** (2026-09-14,
finalised for the team). No iteration history, no rejected versions, no colour
archaeology — that all lives here in CLAUDE.md instead. Section 2 is three
paragraphs; the `Three things, each doing one job` list is gone.

**It carries THREE changes, not two.** The warm-up removal had been built in the
proto and described only here, so the spec page had nothing to review — a dev
reading it would have shipped two blocks and left the screen standing. It is now
`3 — The warm-up screen goes`, with a replica of the screen being removed and a
`Try it` link on `?scenario=new-offers`, the only state that reaches it.

**Its two `What the block shows` cards are the PROTOTYPE'S OWN MARKUP,
transplanted** — section `<h2>`, its icon, the white card, everything — on a
`#EEF6FA` stage (the decision page's own background) at `max-w-3xl` with `p-6`,
which puts the card at **720px, the exact width it renders at on the decision
page**. Verified by probing both pages and diffing computed styles rather than by
eye: width, height, padding, radius, font size, weight, line-height and colour
all match, at 375px too.

Two things that transplant needs, and they are the only divergences:

- **`screens: { xs: '460px' }` added to the spec page's Tailwind config.** The
  replicas use `xs:` variants and this page has no prod screens. Only `xs` is
  added — porting the whole scale would move the page's own `sm`/`md`/`lg`.
- **The block-1 headline carries `style="color:#000"`.** Its `h3` has no colour
  class and inherits, which is black on the decision page and slate-900 here.

**Re-transplant after any change to either block**, the same way the copy is
kept in step. An EN gloss sits below each card, outside the stage, so the
replica stays pixel-exact.

**Check the NESTING when you re-transplant, not just the classes.** Block 1
carried a stray `</div>` that closed the white card early (fixed 2026-09-16),
which threw the AuctionStats row out of the card and the EN gloss out of the
stage. The browser recovers silently, so it looks like a styling problem and is
not. The cheap check is structural rather than visual: on both pages the
verdict block AND the stats row must be descendants of
`.w-full.p-5.bg-white.rounded-xl`, and at 1024px that card measures 720 with
the stats grid at 680 and its top 238px below the card's — identical numbers on
the decision page and the replica.

### The Figma file — addresses, and how to verify work in it

The decision page also exists as two live screens in Figma, built from the proto
and kept in step with it by hand. **Everything below is an address; none of it
is derivable from the repo, so it is written down here.**

| What | Where |
|---|---|
| File | `C2B Seller – Ad creation`, fileKey `sHQk3FUhEZM7EFbYaAcjxX` |
| Page | `Decision page (AI drafting)` — `7028:39536` |
| Canvas | `Frame 1` — `7028:39537`; everything lives inside it |
| Desktop screen (1440) | wrapper `7030:5` · nav `7030:6` · content column `7030:7` |
| Mobile screen (375) | wrapper `7030:8` · nav `7030:9` · content column `7030:10` |

Sections, desktop then mobile: Hero `7030:11` / `7030:17` · Offers `7030:12` /
`7030:18` · Tarjouskilpailun tiedot `7030:13` / `7030:19` · **price belief —
LIVE: `7275:227` / `7275:251`** (2026-09-28) · Tarvitsetko apua? `7030:15` / `7030:21` ·
FAQ `7030:16` / `7030:22`.

**FIGMA KEEPS EVERY ITERATION; THE PROTO KEEPS ONLY THE CURRENT ONE.** Jussi's
instruction (2026-09-18): *always just add the latest, never remove any of the
iterations there.* So a block removed from the proto STAYS on the canvas, and
the superseded price-belief versions now sit under the live one on both screens:
`7231:227` / `7234:227` (the 5-stage chain, with Jussi's own rewrite on the
desktop copy), `7048:227` / `7030:20` (the original equation) and
`7232:227` / `7234:261` (the two-card version).

**The `✅ … — IN PROTO` / `◻︎ Superseded — … (not in proto)` markers are how you
tell which is which, and they are the ONLY thing to update when a version is
retired.** Renaming is not removing; four frames all claiming IN PROTO would
make the marker worthless. The mobile column now carries the markers too — it
never needed them until it held iterations.

**Local components** (build once, place instances — do not hand-build copies):
`Offer card` `7038:5`, `FAQ row` `7041:71`. The lower offer card is an instance
with the counter-offer action hidden.

**Synced again 2026-09-18 — the two new price-belief treatments.** Both were
built by CLONING `7048:227` (desktop) and `7030:20` (mobile) rather than from
scratch, which is the method to reuse: the clone inherits every convention in
one step — section frame VERTICAL gap 20, heading HORIZONTAL gap 10 with a 20×20
`icon/info` holding a `#2890FF` vector, Title Barlow Bold 20/24 `#134195`, Card
VERTICAL pad 20 gap 16 radius 12 white, Lead DM Sans 16/24 `#334155`, chips
pad 11 radius 8 (`#F0FDF4`/`#22C55E` own, `#E2E8F0` solid, `#CBD5E1` dashed),
Sub and Footnote DM Sans 12/20. Building fresh would have meant re-deriving all
of it and getting some of it wrong.

**Two Figma-specific translations the browser does not need.** Flex ratios have
no Figma equivalent, so the chain's ends are FIXED 174px and its steps FILL,
which self-balances to 72px against the browser's 69. And the mobile chain uses
a literal `↓` where the proto rotates its `→` 90° in CSS — the rendered result
is what the file should show, not the mechanism.

**THE DESKTOP CHAIN WAS REWRITTEN IN FIGMA WHILE THIS SYNC WAS RUNNING**, by
Jussi, and it was left exactly as he made it. It now reads
`Näin Nettiauton hinta muodostuu` over
`Maksettu myyjälle → Kunnostus ja valmistelu → Myyntikulut ja kate →
Ilmoituksen pyyntihinta`, with a closing line
`Pyyntihinta ei siis kerro sitä mitä edelliselle omistajalle on maksettu.`
**Figma is ahead of the proto on that block** — note that his stages name COSTS
(`Myyntikulut ja kate`) where the proto's name ACTIONS, which is the deliberate
distinction recorded in the 2c section above. Resolve which way it goes before
syncing that block in either direction.

**Synced to the proto on 2026-09-17.** What that pass changed, so the next one
knows what is already there: the `Verdict` frames (`7033:10` desktop, `7035:10`
mobile) were **deleted** with the painted green block, and a
`Tag / Suosittelemme` frame added in their place — desktop `7134:227` inside a
new `Topline` row `7134:229`, mobile `7134:230` as the first child of the copy
column. Desktop puts headline-then-tag in one HORIZONTAL row (headline FILL, tag
HUG, so the tag lands right); mobile stacks tag-then-headline. The belief block
took the new lead line, the six-item footnote, `Liikkeen pyyntihinta`, 12px
sub-labels, and the green-900 / slate-500 chip palettes.

**Heights do not match the browser exactly, and should not be chased.** Figma
lays text out itself, so the same copy breaks differently: auction details
**252 / 384** against the proto's 254 / 379, belief **226 / 526** against
220 / 508. Verify the SEMANTICS — copy, size, weight, colour, child order —
which do match exactly.

**The illustration's imageHash is `a0e1977c4c8cd9d7496af50e799134be8a09da66`.**
The Plugin API cannot fetch a URL, so a raster image gets in via `upload_assets`
and is then reused by setting that hash on another node's fills. It is no longer
on either screen — the seal replaced it — but the hash is the only way back
without re-uploading.

**SYNCED 2026-09-28 — `v1` AS `Tarjous vai pyyntihinta?`.** Desktop `7275:227`,
mobile `7275:251`, both named `✅ Tarjous vai pyyntihinta? — IN PROTO` and both
cloned from their own column's previous live frame, per the method below. Text
verified string-for-string against the proto; heights 254 / 558 against the
proto's 252 / 548, which is the usual Figma text-layout difference and is not
worth chasing.

**THREE THINGS THE FILE HAD DRIFTED ON, ALL FOUND BY READING IT FIRST:**

- **`7236:227` NO LONGER EXISTS.** The desktop id recorded here as the live
  price belief returns MISSING; it was removed in Figma between sessions. The
  desktop live slot was `7239:39996`.
- **That frame carried the wrong name** — `◻︎ Superseded — ketjun päässä /
  5-stage chain`, which it has never contained. Flagged here on 2026-09-18 and
  now **corrected** to `◻︎ Superseded — Nettiauton hinta ja saamasi tarjous
  (not in proto)`, which is what it holds.
- **Mobile's `✅ IN PROTO` frame was well behind the proto** — `Liikkeen
  pyyntihinta`, `Kulut, riski ja kate` and the old six-item footnote, i.e. the
  2026-09-16 state. The marker said IN PROTO for twelve days while it was not.
  **A `✅` marker is a claim that has to be re-checked, not trusted** — read the
  frame's text before treating it as the current one.

**The two columns archive differently, and each was left in its own pattern.**
Desktop keeps the live screen at 0–5 and every iteration below the FAQ, so the
superseded frame was moved to the end. Mobile stacks its iterations directly
under the live one, before `Tarvitsetko apua?`, so it only had to shift by one.
Do not normalise these to each other without asking.

**THE DRAFT VARIANTS ARE GONE, AND NOT BY ME** (checked 2026-09-18). The desktop
column used to hold five versions of the price-belief block —
`7030:14` (`◻︎ Superseded — gradient bar`) and Jussi's three drafts
`7046:39852`, `7046:39819`, `7046:39787`, plus the stale lead string
`7046:39858`. **All five return MISSING and the column's first read that day
already listed only six children with no drafts among them**, so they were
removed in Figma before this session touched the file. The standing instruction
not to rename, reorder or delete Jussi's drafts still holds for any he makes
next; there is simply nothing left to protect from the old set.

**`figma.getNodeById` LIES ABOUT THIS — use `getNodeByIdAsync`.** The sync getter
returns null for any node outside the currently loaded subtree, so it reports a
live node as missing. Both were run here before concluding anything; only the
async answer is evidence.

**THE DESKTOP COLUMN STILL USES THE `✅ … — IN PROTO` MARKER** and the two new
sections carry it. Mobile holds no variants, so its sections stay unmarked —
that is the file's own convention, not an oversight.

**VERIFY BY MEASUREMENT, NOT BY SCREENSHOT.** The in-app browser pane returns
blank frames intermittently on this page — a scroll-then-capture race that no
amount of waiting reliably fixes — and `node.screenshot()` in Figma is fine but
only shows one node. Every claim about this work was checked by reading computed
styles and rects and diffing them against the proto: font size, weight,
line-height, colour, padding, radius, width, height. That is also how the
replica fidelity was proved, and it is stronger evidence than an image. **A
blank screenshot is a tooling artefact, not a broken page** — re-measure rather
than re-building.

Two divergences the Figma build needs, both deliberate: the spec page carries
`screens: { xs: '460px' }` (only `xs`, so its own `sm`/`md`/`lg` do not move),
and the block-1 headline pins `color:#000`, since that `h3` inherits and the
spec page inherits slate-900 where the decision page inherits black.

**All its Finnish copy was written by me and nothing is approved.** The spec
page says so in its first card, in a warning-coloured status chip and in the
hero. Same category as Seller file upload's draft copy, but weaker: that one is
a proposal awaiting sign-off, this one is a conversation starter.

### The warm-up screen: removed, then brought back for two arms of three

`showWarmup = !req.offers_seen_at && !ID_V1`. Prod's warm-up is a full screen
standing between the seller and their offers: an illustration,
"Hyvä tarjouskilpailu takana!", one line about the auction reaching hundreds of
dealerships, and a button to see the results. **That is now what the rebuilt
auction-details block says on the decision page itself** — same illustration,
same claim, and the figures behind it — so keeping both makes the seller read
the same thing twice, once behind a click, and only the second one carries the
evidence.

**BROUGHT BACK FOR `v1` AND `v3` ON 2026-09-28** (Jussi). The gate is now
`showWarmup = !req.offers_seen_at && !ID_V2` — **only `v2` still removes it**,
because its triage asks the seller to name their own doubt and a screen that
pre-empts one gets in the way of that. Everything below describes why it was
removed in the first place and still applies to `v2`.

**`v3` KEEPS THE SCREEN AND RE-AIMS IT.** Prod's card is a beat before the
reveal that celebrates the auction. `v3` spends that beat planting the
Nettiauto distinction BEFORE the number lands, so the seller reads their offer
already holding the right frame instead of forming a reaction and meeting the
correction a screen later. That inoculation is the argument for keeping a whole
screen; without it the card is a click between the seller and their offers.

| | heading | body | CTA | note under the CTA |
|---|---|---|---|---|
| `control`, `v1` | `Hyvä tarjouskilpailu takana!` | `Autosi kävi läpi koko tarjouskilpailun…` | `Katso tulokset` | — |
| **`v3`** | **`Pidä mielessä, kun vertaat hintoja`** | **`Nettiauton hinnat eivät vertaudu tarjoukseesi. Tarjouksesi on summa, jonka saat autostasi nyt.`** | **`Ymmärrän, jatka`** | — |
| **`v4`** | prod's, unchanged | prod's, unchanged | prod's, unchanged | **`Muistathan, että Nettiauton hintaa ei kannata verrata saamaasi tarjoukseen. Pyyntihinta ei ole sama asia kuin saamasi tarjous.`** |

**`v3` AND `v4` TAKE OPPOSITE APPROACHES TO THE SAME SCREEN, AND THAT IS THE
POINT OF HAVING BOTH** (2026-09-30, Jussi's Figma edit). `v3` REPLACES prod's
celebration with the correction, so the seller reads the point instead of the
congratulation, and the CTA becomes an acknowledgement. `v4` leaves every word
of prod's card alone — badge, illustration, heading, body, `Katso tulokset` —
and APPENDS one info line under the button. Lower blast radius: nothing prod
says is taken away, and the screen stays the beat it always was rather than
becoming a small gate. It is the same additive-versus-replacive split the two
arms' decision-page blocks do not have, so the warm-up is where the team can
see that trade on its own.

**THE LOOKUP HAD TO FORK, and reading `v4` out of `WARMUP_COPY_V3` would have
given it `v3`'s heading and CTA.** `armWc` now picks `WARMUP_COPY_V3` for `v3`
and `WARMUP_COPY_V4` for `v4`, and the result is SPREAD over prod's entry field
by field — so an arm naming only a `note` inherits prod's copy rather than
blanking it, and prod's wording cannot drift out of step with `v4`.
`WARMUP_COPY_V4` therefore carries one key.

**THE NOTE IS THE FUNNEL'S OWN INFO LINE, REUSED RATHER THAN REDRAWN** (Jussi's
instruction: *the same component as the (i) info blocks in the funnel steps*).
`price.html` puts it under the estimate field and under the seller-intent
question: a 16px blue-600 glyph, `flex items-start gap-2`, `mt-0.5` on the icon
and `font-dm text-sm text-slate-700` on the paragraph. Transcribed verbatim,
left-aligned inside the card's centred column. Measured **10.35:1**.

**Three numbers in the Figma instance differ from that component**, and the
proto follows the component because that is what "the same component" means —
one-liners if any is deliberate: the frame's instance draws **gap 4** against
the funnel's 8, its text at **12px/14** against the funnel's 14px, and in
**black** against the funnel's slate-700. The instance still carries the
component's original English string in its layer name
(`Dealerships that offer pick-up option…`), which is what identifies the source.

**PRICE TIERS ONLY, same as `v3`.** Verified: `?scenario=no-offers` renders
prod's own `Ei tarjouksia tällä kertaa` card with no note. Verified too that
`control`, `v1` and `v3` show no note, that the CTA still calls
`revealOffers()` and lands on the compare block, and that the line translates
(zero Finnish left in the card after switching).

**IN FIGMA: `7280:238`, and its NAME IS NOW WRONG** — it reads
`✅ Warm-up — v3 / Nettiauto framing (IN PROTO)` and holds `v4`'s design. There
is no frame left matching what `v3` renders. `v3` was kept as it was because
the ask named `v4`; **if `v3` should take this screen too it is a one-line
change** (point its lookup at `WARMUP_COPY_V4`), and then `v3`'s own copy has
no frame either way.

**`v3`'s copy is JUSSI'S** (2026-09-28). My first draft
(`Ennen kuin katsot tarjouksia`) was a starting point he then redrafted in
Figma; this is that version. `eivät vertaudu` is the sharper move — it says the
two numbers are **not comparable** rather than explaining what each one is, so
the seller is not invited to do the comparing better.

**THE CTA CHANGED TOO, AND IT IS THE ONE THING HERE THAT ALTERS WHAT THE SELLER
DOES.** `Katso tulokset` opens a reveal; **`Ymmärrän, jatka`** asks them to
acknowledge the point before the number appears, which turns the screen from a
beat into a small gate. Everything else on the card is prod's — badge,
illustration, layout — so it still reads as the same component.

**The CTA is arm-dependent now.** `#warmup-cta` takes `wc.cta` and falls back
to prod's `Katso tulokset`, so an arm that names no CTA keeps prod's label and
nothing else on the page has to know the button varies. Verified: the button
still calls `revealOffers()` and the reveal works — the label changed, not the
mechanism.

**One grammar correction, as with the block.** Jussi's heading reads
`Pidä mielessä kun vertaat hintoja`; a `kun` clause takes a comma in Finnish, so
the proto ships `Pidä mielessä, kun vertaat hintoja`. **A missing internal comma
is an error, not the heading convention** — dropping a terminal full stop in a
heading is a style choice, this is not. The Figma frame still has it.

**PRICE TIERS ONLY.** `WARMUP_COPY_V3` covers the four tiers and nothing else;
`no_offers` and `offers_expired` fall through to prod's own cards, because a
comparison against dealership asking prices means nothing to a seller with no
offer to compare. The lookup is
`(ID_V3 && WARMUP_COPY_V3[pas]) || WARMUP_COPY[pas] || WARMUP_AUCTION_ENDED`,
so the fallback chain is unchanged for every other arm and state.

**IN FIGMA:** `7280:227` (v1/control copy) and `7280:238` (v3), appended to the
desktop column as iteration frames. The illustration came back via the recorded
`imageHash` — the Plugin API cannot fetch a URL, so that hash is the only route
without re-uploading, which is why it is written down. Both 720×266.

`control` keeps it, because it is prod. Nothing else changes: `revealOffers()`
stays wired for control, `postAuctionStatus` is untouched, and the warm-up copy
table below still describes what control renders.

### The auction-details block, rebuilt (2026-09-11)

**The third block is prod's own `Tarjouskilpailun tiedot`, not a new section.**
Today it reports two figures and draws the bid progression, and it answers a
question the seller is not asking. The one they ARE asking is *is this a good
offer?*, and two bare numbers only answer it for a reader who already knows how
a C2B auction works.

**The chart is the clearest case of the problem, which is why it is what goes.**
It draws the bids RISING, which looks like evidence and is really just the shape
every ascending auction makes. True, decorative, settles nothing. The date row
goes with it. The two figures stay.

In their place, `buildAuctionVerdict` reads those same figures back as the
argument they are, in the **warm-up screen's own shape** — illustration,
headline, one paragraph — at the scale of a block inside a card.

**ORDER: verdict, then the explanation, then the figures** (2026-09-11). The
stats row used to lead and now closes. Read that way the block answers "is this
a good offer?" in its first line and spends the rest earning it, instead of
opening on two numbers whose relevance the seller has to take on trust until
they reach the sentence at the bottom — **evidence reads better after the
claim.** `buildAuctionVerdict` takes the stats markup as an argument rather than
building it, so the two arms that draw that row keep one definition of it.

**REWRITTEN 2026-09-21, FROM JUSSI'S FIGMA VERSION — THE SECOND REWRITE IN
FOUR DAYS, AND IT REVERSES PART OF THE FIRST.** The section is
`Tarjouskilpailun tulos` — which **resolves the open question below** about
prod's `tiedot` underselling a block that had stopped being a record. What it
says now:

| Part | Copy |
|---|---|
| tag | `Suosittelemme hyväksymään` *(unchanged)* |
| headline | `Paras hinta autostasi on nyt selvillä!` *(unchanged)* |
| body | `25 autoliikettä perehtyi autoosi ja kilpaili siitä tekemällä yhteensä 138 tarjousta. Korkein tarjous on kilpailun tulos, jonka suosittelemme hyväksymään.` |
| row | `Autoliikkeitä 25` · `Tehtyjä tarjouksia 138` |

**THE HEADLINE CLAIMS THE BRAND'S OWN PROMISE**, closing the front page's
`Paras hinta autostasi` at the moment the seller can act on it. It is only
defensible because the gate is the offer amount — see the corrected note below.

**THE COPY ANSWERS "where are the other 136 offers?", AND THE THIRD CELL THAT
USED TO ANSWER IT IS GONE.** This is the reversal: on 2026-09-18 a
`Korkein tarjous 11 500 €` cell was added on the reasoning that a row which
NARROWS — dealerships → bids → the winning price — resolves the contradiction
by ending on the number on the offer card. It does, and it cost too much: the
amount is already the largest thing on the offer card directly above, so the
cell restated it in a smaller font, and it duplicated the belief block's own
chip further down the same screen. **Jussi named that duplication himself** —
same number, two terms, two visual styles.

**THE SENTENCE DOES THE SAME WORK FOR NOTHING.** `25 autoliikettä … tekemällä
yhteensä 138 tarjousta` states both figures IN ONE CLAUSE, so the gap between
them is a fact about how the auction ran rather than a contradiction the reader
has to resolve. Two bare counts in a row cannot do that — they print 25 and 138
side by side and leave the seller to decide whether 136 offers are being
withheld. `Korkein tarjous on kilpailun tulos` closes it: the rest were
**superseded, not hidden**.

**SO THE COUNTS ARE BACK IN THE COPY, AND THE DUPLICATION WITH THE ROW IS
DELIBERATE.** A pass on 2026-09-14 took `25 autoliikkeen ammattilaista` OUT of
the body precisely because a cell 100px below printed 25 — the rule then was
"the count appears once". That rule is now overruled: a figure repeated in a
sentence that EXPLAINS it is not the same as a figure printed twice. **Do not
"fix" this by removing the numbers from the copy again** — the sentence stops
working without them.

**`perehtyi`, NEVER `arvioi`** — and note the singular. The subject is
`25 autoliikettä`, which takes a singular verb in Finnish; the previous version
had a plural subject (`ammattilaiset perehtyivät`). `arvio` is exactly what a
sceptical seller dismisses ("se on vaan arvio") and it is the product's own word
for the machine estimate. An intermediate Figma version also had it in the wrong
case — `perehtyä` takes the illative, `autoosi` not `autosi`.

**THE BLOCK READS NO EURO FIGURE AGAIN, which is what it was designed for.**
`buildAuctionVerdict(buyers, offerCount, statsHtml)` takes the two counts and
nothing else, so nothing here can go stale against the number beside it and it
works unchanged on a final offer. The three-cell version's obligation —
"a figure here must always read `standingAmount`" — no longer applies, and
reinstating any amount in this block brings it back.

**`Tehtyjä tarjouksia`, not prod's `Tarjouksia yhteensä`.** Past tense, because
the auction is over and the block reports a result rather than a total in
progress.

**`AuctionStats`' `cells` PROP IS STILL LOAD-BEARING even at two cells**, and
that is not obvious: the default row is the same COUNT but prod's own labels in
prod's own order (bids first). This row leads with the dealerships and renames
both cells, so it is still a content override rather than the default. `cells`
(`[{label, value, icon}]`, pre-formatted by the caller) replaces the defaults
when passed and is absent everywhere else, so **the offers page and Asking price
removal are untouched** — verified after this change: the offers page still
renders `Tarjouksia yhteensä / Tarjoajat`. Passed as JSON in `data-cells`;
malformed JSON falls back to the default cells rather than to an empty frame.
**The component did not change here, so the bundle needs NO rebuild** — this
edit is `decision.html` only.

**Measured, two cells:** 254px desktop / **403px at 375px**, against the
three-cell version's 254 / 517 — **114px back on a phone**, because two cells
clear the container query's 220px threshold where three did not clear its 320px
one, so the row stays side by side instead of stacking. Both labels hold one
line down to **360px viewport** (272px container); at 320px `Tehtyjä tarjouksia`
takes two 12px lines, unclipped, and `mt-auto` keeps both values on the same
baseline so the row stays level. The body is 6 lines at 375px — the longest it
has been, and the price of carrying both figures in prose.

**One repetition shipped knowingly:** the body ends `jonka suosittelemme
hyväksymään` and the tag says `Suosittelemme hyväksymään`, ~60px apart. It is
Jussi's own Figma copy and was built as drawn; flagged for the copy lock rather
than edited in passing.

**THE PAINTED VERDICT BLOCK IS GONE; THE RECOMMENDATION IS A TAG**
(2026-09-16, Jussi's call). `Loistava suoritus!` and its sentence are replaced by
one green tag, **`Suosittelemme hyväksymään`**, sitting immediately **above the
headline and right of the 48px seal** — the first line of the copy column rather
than a block of its own above the row.

It keeps the verdict palette exactly (`green-50` fill, `green-500` border,
`green-900` text) because the belief block's own first chip borrows that palette
and needs a reference point on the page. The shape is the warm-up badge's
(`px-2 py-1 text-xs rounded border`), so there is one tag idiom rather than two.
`ICO_GAVEL` went with the block and is deleted.

**PLACEMENT CARRIES THE EXCLUSIVITY, AND THAT IS THE POINT OF IT**
(2026-09-16). This tag is shown ONLY to a seller whose offer clears the
fair-offer bar, so it must not read as the block's first line — a line everybody
gets. From prod's `sm` it is pulled to the **far right of the headline's own
line**, hanging off the opposite corner with its right edge flush to the card's
content box, and the headline reclaims the top-left beside the seal. Below `sm`
the column cannot hold both, so it stacks with the tag on top.

`.verdict-topline` is hand-written CSS: DOM order is **tag, then headline**, and
`flex-direction: row-reverse` flips that visually so the markup keeps the tag
first for a screen reader while the eye reads headline-then-tag. Hand-written
for the two usual reasons — the block is injected by JS, so Play CDN utilities
land a tick late, and a single-class rule would tie with Tailwind's own
utilities and lose on source order.

**Measured at the breakpoint**, which is the tight case: at exactly 620px the
headline holds one line at 265px beside the 191px tag, with no overflow; at
768px the headline has 398px. The tag is 191px natural against a 223px column at
375px, so it holds one line stacked too.

**What this trades.** The recommendation loses its sentence and keeps only its
verb, so the block no longer argues for accepting — it labels. That also ends the
"only painted block in the arm" reasoning: nothing in this section is painted now
except the tag itself. Measured: green-900 on green-50 is **8.70:1**, and the tag
is 191px natural against a 223px column at 375px, so it holds one line.

| Part | Copy | Job |
|---|---|---|
| **1 — tag** | `Suosittelemme hyväksymään` | AutoVex's view, stated in three words |
| **2 — headline** | `Autosi arvo on nyt tiedossa!` | the payoff — knowledge, not a number |

**The headline has carried four shapes.** `Autostasi kilpaili 25 autoliikettä.`
(a count, duplicating the stats row) → `Nyt tiedät, mitä juuri sinun autostasi
maksetaan.` (`juuri sinun` doing the anti-generic work) → `Nyt tiedät, mitä
autostasi maksetaan juuri nyt.` (`juuri nyt` trading that for urgency) → the
current `Autosi arvo on nyt tiedossa!`, which drops both and states the payoff as
a fact. **Nothing in the block now says the offer expires**, and **the
anti-generic job rests entirely on the body**, which carries it twice
(`perehtyi autoosi`, `Laskettuaan sille tarkan hinnan`).
| **2 — body** | `25 autoliikkeen ammattilaista perehtyi autoosi. Laskettuaan sille tarkan hinnan, ostajat korottivat vielä tarjouksiaan voittaakseen kilpailun.` | **who priced the car and how they competed** |
| **3 — stats row** | `Tarjouksia yhteensä` / `Tarjoajat` | the evidence, closing rather than opening |

The row order is **seal · (headline + tag on one line, then body) · stats** from 620px, and **seal · (tag, headline, body) · stats** below it.

**`Loistava suoritus!`, NOT `Hyvä tarjouskilpailu`** (2026-09-14; the string was RETIRED on 2026-09-16 with the block it led, but the reasoning still governs any future verdict wording). Jussi's call,
and the reason is worth keeping: `hyvä` invites the question of what a BETTER
auction would have looked like, which is exactly the doubt this block exists to
close. A superlative leaves nothing above it. Do not confuse this string with
the warm-up screen's `Hyvä tarjouskilpailu takana!`, which is prod's and
unchanged — `control` still renders it.

**The badge and the recommendation are ONE block** (2026-09-11). They were a
lime `UiBadge` above the headline and a blue strip below the body — two green-ish
elements saying the same thing at two lengths, in two borrowed colours: lime from
the warm-up badge, where it reports a status, and blue from the options section's
promoted card. Neither was the colour of the action being recommended. Now one
`border-green-500 bg-green-50` block with the badge text as its bold lead line,
in the same green the accept column's title carries, because green means one
thing on this page: this is the accepting direction. **It is the only painted
block in the whole arm** — the options columns above it were unpainted after it
was built, and that is deliberate: this one states a recommendation in AutoVex's
own voice, which is the one thing here that earns a box.

Folding it down also lets the right-hand column open on the headline, which gives
the section a clean arc — the fact, then why it means anything, then the
conclusion.

**No rules anywhere in this block.** A `border-t` between the stats grid and the
illustration read as a second line boxing the illustration in rather than as a
separator, since the grid already carries its own frame. Each part carries its
own frame or none, and 20px of space does the separating.

**THE TWO FIGURES ARE DIFFERENT NUMBERS NOW, and that is the point of the row.**
Every open-decision scenario used to seed `offer_count: 25, buyers: 25`, so
"Tarjouksia yhteensä 25 / Tarjoajat 25" read as one number printed twice and
neither label had to be understood. They are **138 bids from 25 dealerships**
(2026-09-11) — prod's own meaning, where a bidder can bid many times — which is
also what makes the headline's "25 autoliikettä" unambiguous: it is the
bidder count, not the bid count.

It is changed in the SCENARIO data, not in the arm, and deliberately so. The
number of bids is a state of the world a real seller could be in; an arm is a
design candidate. Letting a variant rewrite world state would break the split
the whole prototype bar is built on, so control shows 138/25 too — and it is
more faithful to prod than 25/25 ever was.

**AND BOTH PAGES NOW READ ONE DEFINITION OF THEM** (2026-09-21). The counts and
the reaction window live in `proto-mock.js` as `window.PROTO_AUCTION`
(`reactionSeconds` 86400, `endedBids` 138, `endedBidders` 25), because prod
reads both pages off the same tender request and the proto was contradicting
itself across the navigation:

| | was | now |
|---|---|---|
| reaction window, decision page | `REACTION = 7200` (2 h) | prod's `app.reaction_time_for_offers`, config default **86400** |
| reaction window, offers page | a literal `24*3600` | the same constant |
| live auction counts | `offer_count: 2, buyers: 2` | `LIVE_BIDS` 84 / `LIVE_BUYERS` 19, mid-flight towards the ended pair |
| ended auction counts | `offer_count: 3, buyers: 3` on twelve fixtures | `ENDED_BIDS` / `ENDED_BUYERS` |

`offers.html` pins `sharedOffers` / `sharedBidders` next to the `sharedExpiry`
it already pinned, and `decision.html`'s `auctionCounts(req)` prefers that pair
when the scenario matches, falling back to its own fixture on a direct load.
**The clock was the louder half**: a final offer rendered a 1 h countdown where
prod's `FinalOffer` RESETS the window to a full 24 h (`expires = now()` on the
request, `now() + reaction time` on the offer), and the seller's own clock is
computed request-side anyway — `SellerTenderOfferResource` returns
`expires->addSeconds(reaction_time_for_offers)` and does not read
`tender_offers.expires_at` at all, with a comment saying it should. Measured
after the change: 23 h on a direct load, 19 h 59 m arriving from the offers
page, which is that page's own pinned expiry.

**One car across every surface, too.** The five draft fixtures on `offers.html`
carried a hardcoded `XYZ-789 / Toyota Corolla 2019` while `BASE` on the same
page already read the funnel store, so one account could list two cars;
`decision.html`'s `BASE` hardcoded a third. Both now read the funnel car
(`DRAFT_CAR` and `_funnelCar`). The plate lookup still returns one fixed car
(since 2026-10-20 the canonical Amarok, cut down by Seed car's Car details row)
whatever plate is typed — accepted, deliberately, rather than shipping a
catalogue of placeholder makes into the proto.

**It made the control chart honest and duller.** `genInsights` floors every
increment at 50 €, so 138 bids across a ~4 000 € range could not be drawn and
the generator fell back to an even ramp — a straight diagonal. The dense branch
now keeps the same uneven weighting and only drops the strictly-increasing rule,
giving a staircase (67 distinct levels across 139 points). At chart scale each
50 € step is ~2.5px, so it still reads as close to a straight climb: that is
what 138 bids over that range actually looks like, and the old varied line was
an artefact of pretending there were 25.

**THE COPY WAS INVERTED AND CUT BY HALF** (2026-09-14). It ran 232 characters
across three sentences and took six lines on a phone, sitting between a green
block that states the conclusion and a stats row that shows the evidence —
three layers all arguing the same thing, with `25` printed twice about 100px
apart. The payoff line was promoted to the headline and the mechanic demoted to
one short paragraph. **120 characters, two lines on desktop, and the section
went 457 → 333 desktop / 576 → 430 on a phone.**

One job per layer now: **the verdict recommends, the middle says what happened,
the stats give the scale.**

**THE BODY ANSWERS THREE THINGS SELLERS ACTUALLY SAY, and each is a reject
reason from user testing** — this is why it reads as it does and why none of the
three words are decoration:

| Phrase | The belief it answers |
|---|---|
| `ammattilaista perehtyi autoosi` | sellers do not know a person looked at all. `autoosi`, not `ilmoitukseesi` — it lands on the car rather than on a document |
| `Laskettuaan sille tarkan hinnan` | the direct answer to "you just pull prices for similar cars": each dealership priced THIS car before bidding |
| `korottivat vielä tarjouksiaan voittaakseen kilpailun` | the auction was a real contest, not 25 sealed envelopes — see the correction below |
| ~~`jatka myyntiä autoliikkeen kanssa`~~ | **CUT 2026-09-16.** It answered "the dealership is the counterparty, which research says consumers prefer to a website or a stranger at the door" — and it was the only line naming the dealership as the buyer. **Watch this in testing:** "does AutoVex buy the car?" is a live misconception and nothing in the block addresses it now |

**That line is now gone entirely.** It was `Kaupan teet suoraan autoliikkeen
kanssa`, became the call to action `Hyväksy tarjous, ja jatka myyntiä
autoliikkeen kanssa` (2026-09-14), and was cut with the verdict block
(2026-09-16). The recommendation it carried moved into the tag; the
counterparty claim was not replaced.

**THE COMPETITION CLAUSE ALSO DECODES THE STATS ROW, which nothing else on the
page does.** `138 tarjousta / 25 tarjoajaa` is a contradiction to a seller who
does not know a dealership may bid more than once. "They saw each other's offers
and raised their own" is the only sentence that explains the gap — which is why
it sits directly above the row rather than anywhere else.

**Do not compress this to one sentence.** Each clause is load-bearing against a
different objection; at 191 characters the length is already the floor.

**THE AUCTION IS NOT BLIND, AND THIS NOTE USED TO SAY IT WAS** (corrected
2026-09-14). An early draft of this block argued from blind independent
valuation — "each dealership priced the car itself and did not see the other
offers" — Jussi replaced the copy, and the note left behind here recorded
"blindness is true". **It is not.** Dealerships see each other's bids, the
auction runs to a deadline, and they raise their bids inside that window. That
is what `Tarjouskilpailu` means, and it is why the copy now says so outright.

Do not reinstate any framing built on sealed bids. The correct argument is the
stronger one anyway: a contested auction beats the best of 25 independent
guesses.

**The closing strip names no euro figure** — `korkeinta tarjousta` points at the
card above instead, so it cannot go stale against the number beside it and the
sentence works unchanged on a final offer. That is why `buildAuctionVerdict`
takes `buyers` and nothing else: no amount is read in it at all. It is the only
place on the decision page where the service states a view on the offer rather
than reporting it, and since Jussi's pass **the only place that recommends an
action outright**.

**The stats row takes Asking price removal's grid, in this arm too.** `APR_V1 ||
ID_V1` — not a combination (the bar allows one arm at a time) but this arm
asking for the row the other one proposes, because a row that looks like a spec
sheet is the wrong frame for an argument. The chart's top rule follows the same
condition: a framed stats row above it makes `border-y` read as a doubled line,
which is the same fix Asking price removal already documents.

**THE ILLUSTRATION IS GONE; A 48px SEAL-CHECK STAMPS THE BLOCK INSTEAD**
(2026-09-14). Marketing is phasing the illustrations out product-wide, and at
48px the block stops being a picture beside a paragraph and becomes one line
with a stamp on it. `excellent_auction.png` STAYS IN THE REPO — `control`'s
warm-up screen still draws it.

**THE SEAL IS BLUE-600, AND THE COLOUR IS THE ARGUMENT.** This page assigns blue
to what AutoVex does — the section icons, AuctionStats' figures — and green to
the accepting direction. So blue also carries the sentence underneath it:
**AutoVex ran the auction, the dealership made the offer, accepting it is the
green act.**

Green was the obvious choice and is wrong: a green seal 40px under the green
verdict block is the recommendation stated twice in colour, which is the exact
fault that merged the old lime badge and blue strip into that one block. Amber
is unavailable — on this page it means "something new arrived".

The glyph is prod's own seal-check, already used on the offer card's
`100+ kauppaa AutoVexissä` row. Filled, its check knocks out of the rosette, so
it reads as a stamp rather than an icon.

**It is ONE ROW at every width now.** The illustration needed the phone layout to
centre it above the text; a 48px stamp does not, so the stacked variant is gone
and both breakpoints read the same way.

**TWO gates, and in both the fallback is control with nothing removed** — the
chart and the date row exactly as prod draws them:

- **`buyers >= 4`** (`VERDICT_MIN_BIDDERS`), because below that the argument is
  false. Not reachable from any scenario today — every open-decision state seeds
  25 bidders and the bar's price fields do not touch `buyers` — so it is a guard
  rather than a second state to review. **It is not an edge case in production:**
  a benchmarking study put an uncompetitive auction behind roughly half of all
  rejected-offer cases. The thin-auction version of this block is the harder half
  of the design and is **not designed**.
- **The same open-decision list** the other two blocks use, passed in as
  `decisionOpen` because `buildInsights` has no `pas` of its own. The insights
  block is NOT gated on it in prod, so without this the verdict would appear on
  an accepted and a rejected auction — and after a rejection, "we consider that a
  competitive price" is the service telling a seller who has walked away that
  they were wrong.

**THIS NOTE USED TO SAY THE VERDICT WAS TRIGGERED BY THE BIDDER COUNT. THAT WAS
WRONG, AND JUSSI CORRECTED IT ON 2026-09-18.** The record now reads:

**THE TRIGGER IS THE OFFER AMOUNT.** `req.fair_offer` is true when the offer
clears a set share of the reference price — **the ratio is in the private notes,
never here** — and `idShow` requires it, so the block only ever appears to a
seller whose offer already passes that bar. The honest
shape I described as "probably the reverse of what is built" is what was built
all along; I had read `VERDICT_MIN_BIDDERS` as the condition and the flag as a
detail, when it is the other way round.

**`buyers >= 4` is a SECOND guard, not the trigger.** It exists because a
competition argument is false in a thin auction whatever the offer is, so both
must hold. Reading a compound gate and reporting the loudest half is the mistake
to avoid repeating — **name the condition that decides, not the one that reads
as a rule.**

What this changes in practice: the headline may make a claim about the PRICE,
because the price is what qualified the seller to see it. `Paras hinta autostasi
on nyt selvillä!` (2026-09-18) would have been indefensible on a bidder-count
trigger and is defensible on this one. **That makes the gate load-bearing in a
new way** — widening the audience later is no longer a one-line change to a
predicate, it is a decision about a claim.

**The ratio itself stays out of this repository** — see the private notes. The
denominator is the reference price, not "our estimate": a GT-X estimate, a sales
advisor's estimate from the review call, or any later corrected value.

**THE SECTION TITLE WAS CHANGED, AND THIS OPEN QUESTION IS CLOSED**
(2026-09-18). Prod's `Tarjouskilpailun tiedot` described a record of what
happened; the block is an argument about what it meant, so the title undersold
it. It is `Tarjouskilpailun tulos` now. **Since 2026-11-18 the rename IS
arm-gated**: `#insights-title` reads `tulos` only where the result block renders
(`idShow` and at least `VERDICT_MIN_BIDDERS` bidders) and prod's `tiedot`
(`auction.auction_insights`) everywhere else, `control` and `v6` included. It had
been shown in `control` too, which broke the mirror-prod rule; the 11/2026 VWO
test brief also changes the title only in its variant.

**Heights, desktop / 375px:** advice **194 / 194** collapsed, reminders
**264 / 524**, options **259 / 543**, auction details **457 / 535**. The three
new sections are **1 261px on a phone** — reminders is still the biggest block in
the arm, and the duplication question above is partly a height question. The
auction-details block replaces a chart and a date row rather than adding to
them, so it is close to a wash on its own.

**All three white containers are inset by their own `p-5` and nothing else**
(2026-09-11). The options and reminders columns kept a `p-4` from when they were
painted boxes, which put their text **36px** from the container edge where the
auction-details block and the offer cards start at **20px** — a misalignment
across the page that nothing in the sections themselves made visible. Padding is
off the columns and the space between them moved to the row gap: `gap-10` for
reminders (40px between texts, against 44 before) and `gap-7` for the options
row (28 + 14 + 28 = 70px, exactly what it was). One `gap` covers both axes, so
the stacked phone layout keeps it. **Do not put padding back on a column** — if
a column ever needs its own inset again, it needs its own box too.

**Still flagged rather than solved:** both blocks argue for accepting and sit
directly above the reject banner, which `docs/anti_patterns.md` warns about. A
neutral-framing arm is the obvious A/B partner, and the fair-offer narrowing
makes it more necessary rather than less: the sellers being argued at are the
ones most likely to accept anyway.


## Which offers get a card, and what a final offer implies

**The selection rule, single-sourced in prod and mirrored exactly by the
proto's `selectOffers`:** accepted offers if any; else the highest ALONE when it
carries car pickup; else the **top two by amount**. Status is not part of it, so
a rejected or expired offer can hold the second slot — only its rank is
displaced by `getOfferStatus`.

**A final offer is not a new offer, and it can only exist after a rejection.**
Worth knowing before seeding any final-offer state:

- The dealership holding the **highest** offer raises that same row in place —
  `FinalOffer` writes `amount`, `car_pickup`, `status = FINAL` and a
  `FINAL_OFFER` revision onto it. No new offer is created and no other offer is
  touched.
- Prod refuses it unless the highest offer is **already rejected**
  (`only_rejected_requests_can_receive_final_offers`), the request has no final
  offer yet, the raise clears `final_offer.minimum_raise_amount`, and the
  dealership did not itself withdraw.
- The seller's reject is always reject-**ALL**: `RejectAllOffers` sets every
  offer on the request to rejected and every negotiation to stopped.

**So the sequence is fixed — all offers rejected, then the top one comes back
raised and flagged final — and the consequence is that every other offer on
screen beside a final offer is REJECTED.** A live `Toiseksi korkein` card next
to a final offer is a state production cannot produce. The proto's
`final-offer` scenario carried `status: 0` on the five lower offers and rendered
exactly that, complete with an accept button; corrected 2026-09-10 to `status: 2`.

**Whether a second card appears at all is decided by `car_pickup`, not by
finalness.** The final offer writes its own `car_pickup`, and the selection rule
shows the highest alone when that flag is set — so a final offer WITH pickup is
one card, without it is two (the second one rejected). The proto's scenario sets
`car_pickup: false`, i.e. the two-card case; the one-card case has no scenario
of its own and would only need the flag flipped.

`FinalOffer` also resets the clock — `expires = now()` on the request and
`now() + reaction time` on the offer — which is why the scenario uses `ACTIVE()`
and why the final-offer card shows a running countdown rather than reading as
expired.

**A final offer cannot be countered, and prod's reject confirmation does not
know that.** `useDecisionActions` routes reject-all to `Reject` rather than
QuickNegotiate whenever the highest offer is final, `OfferActions.showNegotiate`
ends in `&& !this.offer.isFinal`, and `C2BOfferCard`'s `finalOffer` override
never sets `showNegotiate` — so there is no counter-offer affordance on the card
or in the modal. But `Reject.vue` picks its copy from
`!negotiation && negotiable`, and `negotiable` is
`TenderRequest::offersAreNegotiable()`, which is only
`marketplace_type !== B2B` — **always true for a consumer seller**. So a final
offer with no negotiation gets `reject.confirm.no_negotiation`, the paragraph
that says *"Suosittelemme tekemään vastatarjouksen autoliikkeelle…"*, with
nothing anywhere to act on it. **A production defect, reproduced faithfully in
control.**

**The team owns the fix, and the direction is decided (2026-09-10): the
confirmation becomes a plain confirmation of rejection, with no negotiation
recommendation.** It is ticketed with the team as production copy work. The
alternative reading — deciding a final offer SHOULD be counter-offerable — was
not taken; that would have been a product decision about the mechanic rather
than a wording fix.

**So the proto stays exactly as it is until that copy ships. Do not "correct"
this in passing** — control is a faithful transcription and is meant to be. When
the new string lands, transcribe it into `renderRejectModal` (the control
paragraph and the `EN_V1` header/help block both) and re-check the `hasNeg`
branch: a confirmation-only string may remove the need for two variants at all.

**It also parks an Enhanced negotiations question rather than answering it.**
`v1` restructures this step (prod's question to the title row, the advice into
the contained help block) and branches on `hasNeg` alone, so today it repeats
the dead advice. Gating it on the counter-offer button actually being present
was proposed and is **deliberately not built**: if prod's copy becomes
confirmation-only, there is no advice left to gate. Revisit only after the copy
change, alongside change 9, which already took the customer-support dead end out
of this modal.

**One smaller sibling, not verified at runtime:** `showNegotiate` is not gated
on expiry and that negotiate `Button` alone carries no `:disabled`, unlike its
neighbours, so an expired highest offer still appears to offer
`Tee vastatarjous`. The proto mirrors it. Check whether the send is refused
server-side before calling it a bug.


## Customer support banner on the decision page — no photo, two configurations

Prod's is `OBannerHelperCard.vue` over `OCard.vue`, with
`MThumbnailWithInlineText.vue` for the text half and `MButtonWithSubText.vue` +
`MSubTextWithIcon.vue` for the action half. Transcribed (2026-09-08) after the
team spotted the proto's version drifting.

**There is no round agent photo, and there never was one here.** `thumbnailImg`
defaults to `null`, neither consumer in `C2BDecision.vue` passes one, and
`MThumbnailWithInlineText` gates the whole avatar wrapper on
`v-if="thumbnailSrc"` — so the text block simply drops its `ps-3` for `ps-0`.
Checked across all five dumps back to 2026-08-14: no version of that file has
ever passed an image. The proto's `kasper.png` came from the retired Astro
prototype's own `expert` mock, a different component; the asset is deleted.

**Three configurations reach a consumer seller, picked by the `variant` the
status declares (`actionable` when it declares none).** Until the 2026-11-20
snapshot exactly the statuses with no `card`/`button` block declared one, so
the flag was not a separate choice. Since that snapshot **no offers declares
`default`**: text only at every width, no button, and its wording gives the
support email instead of a phone number (`banner_helper.card.helper`:
"Etkö saanut toivomiasi tarjouksia?" / "Jos haluat julkaista
myynti-ilmoituksesi vielä kerran ja kokeilla tarjouskilpailua uudestaan,
lähetä meille sähköpostia osoitteeseen tiimi@autovex.fi"). The proto follows
it (`BANNER_COPY.helper.textOnly`); findings DEC-11 and DEC-12 were narrowed
to match:

| Configuration | Statuses | Frame | Action section | Button |
|---|---|---|---|---|
| `default` | no offers | `bg-slate-50 outline-blue-400`, block | none | none |
| `actionable` + `default` | expired, accepted, rejected — three with their own wording | `bg-slate-50 outline-blue-400`, block | `bg-blue-100`, **`lg:hidden`** | primary blue, phone icon |
| `actionable-inline` + `destructive` | the four price tiers, `final_offer`, `negotiation_stopped`, `offers_pending_action` — all falling through to `decline` | `bg-orange-50 outline-orange-400`, `lg:flex lg:flex-row lg:justify-between` | `bg-orange-100`, always visible | secondary red, warning line under it |

**So from 992px the three `actionable` banners are TEXT ONLY** — the action
section is `lg:hidden` and the number written into the sentence is the seller's
only way to call. Easy to miss when reviewing on a desktop.

**Five wordings: four give a phone number, one the email.** `accepted` and
`decline` carry +358 40 040 7002; `expired` and `rejected` carry
+358 44 901 5285; `helper` (no offers) gives tiimi@autovex.fi since the
2026-11-20 snapshot (it carried +358 40 040 7002 before).

Details that were wrong in the proto and are worth not re-inventing:

- **The title is a bare `<h5>`, and that is what makes it a heading.** Prod
  styles the element: `_typography.scss` gives `h5`
  `text-lg leading-2 sm:text-xl sm:leading-3 font-semibold` and `custom.scss`
  gives it `font-display`, so it is **Barlow 600 at 18px, 20px from 620px**,
  with only `mb-2 leading-snug` of its own — that `leading-snug` is a utility,
  so it wins over the element's own leading and the rendered line-height is
  1.375. The proto had it `font-semibold text-slate-800` at the inherited 14px,
  and **this is the heading that exposed the missing element rules** (see
  rule 5); it is the reason they are now in `tw-tokens.js`.
- **Neither the title nor the message carries a colour**, so both inherit the
  body's near-black. The proto painted the message `text-slate-600`.
- The message is `text-sm leading-none` — 14px on 14px, deliberately tight.
- The button is size **`fw`** plus the page's own `md:h-10 md:px-5`: `px-8 h-14
  w-full` with a `text-base` label on a phone, 40px tall and `px-5` from 768px.
  The proto had it `h-10 text-sm` at every width.
- The phone icon is prod's `phone` sprite (Heroicons solid) at `1em` with
  `pr-1 transform -translate-x-1`; the proto had drawn a Material Symbols phone,
  a different glyph.
- The warning icon is `text-destructive`, i.e. `hsl(0 84.2% 60.2%)` = **#EF4444
  = red-500**, at `1em` inside a `font-size: 1.125em` wrapper.

**Two prod quirks reproduced rather than tidied.** The variant class puts
`block` on the action section AFTER the base `flex` and `tailwind-merge` keeps
the later one, so that section is a block and its `justify-start items-center
gap-1` do nothing. And the sub-text wrapper is gated on **the slot existing**,
not on its content — `sub_text` is an empty string for every wording but
`decline`, so those four banners carry an empty `mt-3` div, 12px of dead space
under the button.

**Copy comes from the status, the section from the offers, and prod keeps those
two independent.** `usePostAuctionMessaging` picks the wording; `C2BDecision.vue`
picks which of its two `Section`s renders. The proto used to derive the top
banner's wording from the offer flags, which agrees in every reachable state but
would disagree the moment a status named copy the flags did not. `allRejected`
also lost its `offers.length > 0` guard, because prod's
`sortedOffers.every(o => o.isRejected)` is **vacuously true with no offers** — so
a no-offer auction takes the top section. Both sections sit between the offer
grid and the FAQ and the insights block is hidden without offers, so the banner
lands in the same place either way.

**One deliberate divergence, and it is a prod defect.** The bottom section wires
its button to `handleRejectAllOffers` whatever the wording, so on
`offers_expired` prod shows a button labelled **&ldquo;Soita meille&rdquo; that
rejects the entire auction** (below 992px, where that section is visible at all).
The proto keeps the `tel:` link the label promises. `decline` is the wording that
section is meant for and behaves identically in both. Worth reporting rather than
copying.

**A second, smaller one:** prod's top-section button dials
`window.Laravel.customer_success_phone`, a Filament site setting, which is not
necessarily the number written into the sentence beside it. The proto has no such
setting and dials the number the copy shows.

**No spec page owns this** — it is prod transcription, not an initiative. The
Enhanced negotiations spec references this banner only as the second entry point
into the negotiation modal (its `Hylkää tarjouskilpailu` button), and neither
that label nor its routing changed.

## Reject survey — prod's own, transcribed

Rejecting is a survey, not a confirmation, and it is **not an initiative** — every
question, answer and field below already ships. `RejectConfirm.vue` +
`RejectConfirmThanks.vue` are the whole of it, reached from the decision page's
reject-all banner through `OfferActions.vue`; the offers page never renders it.

**Three steps, and the middle one is the survey.** `Reject` (the "are you sure"
copy, or `QuickNegotiate` when the highest offer is still negotiable) →
`RejectConfirm` → `RejectConfirmThanks`. The proto had the shape already; what it
had wrong was the survey's presentation and its rating control.

**The rating is five FACES, not stars.** `StarRating.vue` draws prod's own
`rating-1`…`rating-5` icons — a scowl through a grin — and colours **the selected
one only**: `getButtonClass` returns that face's colour for the chosen id and
`text-gray-400` plus a hover colour for every other, so the row never fills up
cumulatively the way a star rating does. Colours run red-500, red-400,
yellow-400, green-500, green-700; the hover colour IS the selected colour. The
proto had drawn five stars filling left-to-right at 30% opacity, which is a
different question ("how many out of five") from the one prod asks ("which face
is you"). The icons live in **`rating-icons.js`** — verbatim path data, wrapped
the way prod's `spriteMap` wraps the same symbol (`fill-current` at 60×60, so
every `currentColor` takes the button's text colour and the backing disc keeps
its own `fill-opacity`). Their own file because five 5 kB literals inside
decision.html read as noise, and decision.html is the only consumer — prod's
`StarRating` has exactly one too.

**Their colours are hand-written CSS.** The widget is injected by JS, and the
Play CDN generated `text-green-700` a frame AFTER the click — the face flashed
black on the way to green. Keyed on the button's own `data-rating` with an
`.is-selected` marker; the prod utility classes stay on the element as the
record. Same rule as `.modal-help` and `.neg-thread`, and it applies to
`TextArea.vue`'s `leading-2` (21px on prod's scale) and the thank-you card's
`bg-[rgb(250,234,218)]` for the same reason.

**Nine blocks, all `v-if`, all derived.** Rendered in prod's order: the first
question; the counter-offer price (only under "En halua myydä tarjotulla
hinnalla"); the follow-up question; the free-text box (either OTHER); "kuinka
paljon lisäaikaa"; "millaisen hinnan saat vaihdossa" (the three better-offer
answers); the rating. The proto re-renders the whole survey on any radio or face
click rather than toggling `hidden` on pre-rendered markup — which is what makes
the follow-up question's own options and its tooltip a function of the answer
above it. Text fields write back on `input` and never re-render, so typing cannot
lose focus, and every value is restored from the state — which is why a field
hidden by one answer still carries what was typed into it when a later answer
brings it back, exactly as `v-model` does.

**The first question's follow-up branches on the offer, not the answer.** "Olen
epävarma" asks *"Kuinka voimme auttaa sinua?"* with one option when the offer
clears **90 % of the GT-X estimate** (`price_estimation`, falling back to
`asking_price`; the seller's own estimate is `customer_price_estimate` and the
survey does not read it), and *"Miksi olet epävarma tarjouksesta?"* with two when it does
not. Reachable in the proto with `?asking=` — 11 500 against 12 000 takes the
first branch, against 20 000 the second.

**`clearFields` runs on the FIRST question only.** prod clears the follow-up
answer and the three numeric fields when the primary answer changes, and clears
the free text as well when the new answer has no follow-up of its own (its
computed does it in the same `default` branch that returns no options). Changing
the follow-up answer clears nothing.

**Two fields are sent, not one.** `rejected_reason` is the answer; `reason` is
the legacy `tender_offers.negotiations_rejected_reason` a watcher maps it onto
(`IM_NOT_SURE_ABOUT_OFFER`, `PRICE_DIFFERENCE_TOO_BIG`, `I_HAVE_A_BETTER_OFFER`,
`CAR_SOLD`, `NEED_MORE_TIME`, `NOT_SELLING`, `OTHER`), and `rejectDisabled` reads
both plus `StarRating`. One answer set has no field of its own: "milloin uskot
voivasi myydä autosi" arrives as `otherReasonText`. The proto keeps the whole
payload — `tracking_form_name: 'reject_feedback'` included — in its saved state
as `rejectFeedback` so a tester can read back what the survey captured; nothing
renders it, and prod POSTs the same shape to `offers/{id}/nps-tracking`.

**The rating is what gates the button**, indirectly: it only appears once the
follow-up is answered (or immediately for "Muu syy", which has none), and it is
required — so an unanswered follow-up is what actually blocks the submission.
Disabled is `Button.vue`'s own grey, not a dimmed primary.

**The thank-you screen is two halves and two images.** `thank-you-banner.png`
below `lg`, `thank-you-banner-desktop.png` above it — the desktop one is
portrait, so it is swapped rather than scaled, and both are byte-identical copies
of prod's. The card sits inside the Reveal's own padding (the proto's earlier
version bled it out with negative margins, which prod does not do) and carries
its own close button, since `OfferActions` renders no footer for this action.

**Three prod details transcribed knowingly.** Its title is a **bare `<h2>`**, and
that is not a small one: prod styles the element, so
"Kiitos kun käytit palveluamme!" is **28px/36px bold Barlow, 40px/46px from
992px**. The proto rendered it at body size until the element rules went into
`tw-tokens.js` (2026-09-08) — an earlier note here claimed body size WAS prod,
which was wrong, and it came from reading Tailwind's preflight without reading
`sass/base/_typography.scss` after it.
Its mailto is written `href="mailto:{{ customerSuccessEmail }}"` — a mustache in
an unbound attribute, so prod shows the right address behind a link that does not
resolve; **the proto links it**, since a tester clicking a dead link learns
nothing. And the rating's label carries prod's `for="score"`, which matches no
element on the page.

**Copy is prod's `tender.rejection_reason_for_seller.*`, verbatim and Finnish
only** — there is no `en` entry for this namespace in the dump, and decision.html
holds its Finnish inline, so nothing here belongs in `translations.js`.

**Left alone deliberately:** the `Reject` step's own footer puts "Tee
vastatarjous" left of "Hylkää tarjous" where prod orders them the other way
inside a `justify-center lg:justify-end` row; and prod shows a toast
(`app.offers.msg.reject`, "Tarjous hylätty.") after the survey posts, which the
proto has no toast system for. Both are outside the survey itself.

## Offers + decision audit against the 2026-08-26 dump

A full sweep of the offers page, the warm-up and the decision page. What matched
is worth recording too, so the next sweep can skip it.

**Matched already, verbatim:** all five offers-page section titles
(`Tarjouskauppa käynnissä`, `Ajankohtaista`, `Keskeneräiset ilmoituksesi`,
`Julkaistut ilmoituksesi`, `Usein kysytyt kysymykset`); every
`status_updates.*` notification title, body and CTA the proto renders; the
decision page's own section titles; the warm-up badge and CTA; `time_to_answer`.

**Fixed — decision page:**
- The reject-all banner's title was "Eikö hinta miellytä?", which is not prod
  copy. `banner_helper.card.decline.title` is **"Tarvitsetko apua?"** — the same
  title the accepted banner uses.
- prod has **three** bottom-banner variants where the proto had two:
  `no_offers` → `helper`, `offers_expired` → `expired`, everything else →
  `decline`. `helper` and `expired` are the same sentence with **different phone
  numbers**.
- **The phone numbers differ per variant** and the proto used one everywhere:
  `helper`, `accepted` and `decline` carry **+358 40 040 7002**; `expired` and
  `rejected` carry **+358 44 901 5285**.
- `auction_details.bids` / `.buyers` are plural forms
  (`Tarjousta|Tarjous|Tarjousta`), so the insights row reads "Tarjous" /
  "Autoliike" at exactly one. The proto hardcoded the plural. Not reachable by
  any current scenario — `offer_count` is request-level and no scenario sets it
  to 1 — but the guard is in place.

**Fixed — offers page:**
- `offerAccepted` carried the label "Kauppa vahvistettu", so a freshly accepted
  offer already read as a confirmed deal. prod has TWO states with the same icon
  and colour: **"Tarjous hyväksytty"** until the request reaches
  `REQUEST_COMPLETED` (4), then **"Kauppa vahvistettu"**. `dealCompleted` added,
  and the `deal-completed` scenario now actually sets `status: 4` — it was
  byte-identical to `accepted` before.
- The `needs_dac7` → `offerAccepted` short-circuit is gone. prod derives the card
  state from the offers alone and surfaces DAC7 as a notification. The `dac7`
  scenario carried NO offers, which under prod's logic makes `every(REJECTED)`
  vacuously true and would badge it "Ei hyväksyttyjä tarjouksia"; it now carries
  the accepted offer a real DAC7 request has.

**A dead notification in prod, matched deliberately.** `updates/main.vue`
renders a `requestsNegotiationStopped` block — `ph-hand-palm-fill`,
`status_updates.negotiation_stopped` copy, its own CTA — but that prop is
**neither declared in its own `defineProps` nor passed by `C2B.vue`**, so the
`v-for` iterates `undefined` and nothing paints. Almost certainly an oversight;
everything else about it is finished. What a stopped negotiation actually hits is
`requestsEndedSeen`, which excludes `NEGOTIATION_PENDING` and
`NEGOTIATION_COUNTER_OFFER_SENT` and says nothing about `STOPPED` — so it shows
**offersValidity** ("Toimi nyt! Viimeistele kaupat"). The proto now does the
same; the `negotiationStopped` config stays in `offers.html` marked UNREACHABLE
so re-enabling is one line if prod is fixed. The card badge is
"Neuvottelut käynnissä" in both — prod's `computeRequestState` *does* include
`NEGOTIATION_STOPPED` in `negotiations`.

**More dead prod copy found while sweeping** (do not build against it):
`auctions_in_progress.pick_up_offered` ("Noutopalvelua tarjoavat") — `Timer.vue`
renders only `total_bids` and `bidders`; and `QuickNegotiate.vue`'s
`negotiation_round_one_rejection.*` block, unreachable because the reject banner
is hidden in the only state that would show it (see Enhanced negotiations).
Add them to the list with `AConfetti`,
`AConfetti`'s canvas-confetti dependency, `Preview.vue`'s `published` badge
config, and `NegotiationFormRequest`'s `counterOfferSend` rules.

**Not ported, deliberately:** prod's decision page has a full-page `Spinner`
while `isLoading` and a literal `Something went wrong!!!` fallback; neither means
anything in a static prototype.

## Warm-up card and hero copy — the outcome tiers were unified

**Informed decision's `v1` removes it**, and that is the only thing in the
prototype that does — see that section. Everything below describes prod and
therefore `control`.

**The warm-up still exists in prod**, and its gate has nothing to do with the
auction outcome. `C2BDecision.vue` renders it on
`! request?.offers_seen_at && ! shouldSkipWarmup`, and
`shouldSkipWarmup` is `isB2BRequest` — so for a consumer seller it is the
`offers_seen_at` timestamp alone. The outcome decides the card's CONTENT, not
whether it appears. The badge (`warm_up_card.badge` = "Tarjouskilpailu on
päättynyt", `ph-gavel-bold`, light_lime) and CTA (`warm_up_card.cta` = "Katso
tulokset") are the same in every variant.

**What changed:** `c2bPostAuctionMessages.js` now defines ONE
`offersPendingActionConfig` and assigns the same object to all four price tiers —
`EXCELLENT_AUCTION`, `MATCHES_EXPECTATIONS`, `GOOD_AUCTION`, `NOT_GOOD_AUCTION`.
Its own comment says "the outcome tiers no longer message differently", and
`C2BDecision.vue` carries a matching TODO: `offerEstimateDifference` is dead
because "no hero config consumes the amount param anymore". The tier constants
still exist and are still returned; they just all resolve to one hero and one
warm-up.

| status | warm-up | hero |
|---|---|---|
| the four price tiers | **Hyvä tarjouskilpailu takana!** · excellent_auction.png | **Nyt on aikasi toimia!** |
| `no_offers` | Ei tarjouksia tällä kertaa · not_great_auction.png | Tarjouksia ei tullut |
| `offers_expired` | Tarjoukset ovat umpeutuneet, mutta vielä on toivoa · not_great_auction.png | Tarjoukset ovat umpeutuneet |
| `offer_accepted` · `offer_rejected` · `final_offer` · `negotiation_stopped` | **none in prod** | own hero each |

`ok_auction.png` is referenced by nothing any more. And prod has **no fallback**
for the four warm-up-less statuses: reaching the card in one of them renders
undefined heading/message/image. Unreachable in practice (each implies the seller
already saw the offers), so the proto keeps a guard instead of copying the gap.

**What the proto had wrong**, all now fixed: four separate tier heroes ("Sait yli
odotusten!", "Odotustesi mukainen tarjous", "Nyt ollaan hyvissä asemissa!", "Peli
ei ole vielä pelattu") and three separate warm-up cards, none of which exist any
more; a stale `no_offers` hero (prod dropped "tai liian korkea hintaodotus");
no `offers_expired` warm-up at all; and a warm-up gate that also allow-listed two
scenarios, hiding the card on `offers-expired-unseen` and `offers-auto-rejected`
even though both have `offers_seen_at: null`. Shared objects now back the tier
entries, so they cannot drift apart again.

`postAuctionStatus` also gained the two prod branches it was missing:
`isExpiredByTime` → `offers_expired` (past `expires_at + reactionTimeForOffers`,
unless a PENDING negotiation is keeping the auction alive), which is why
`offers-expired-unseen` used to read as a price tier; and a rejected HIGHEST
offer counting as `offer_rejected`, not only the all-rejected case. Prod's
`rejected_by_seller` leg is not ported — the proto's mock offers have no such
field.

Two scenarios that existed in the page but not on the bar are now listed:
`offers-auto-rejected` ("Expired, auto-rejected") and `negotiation-stopped`
("Negotiation closed by dealer").

## No confetti anywhere — prod never fires it

`AConfetti.vue` is a real atom in prod's design system, but **nothing imports
it**: across the 2026-08-14, -08-20 and -08-26 dumps the only references are its
own Storybook story and MDX page. `canvas-confetti` is a dependency; no
application code calls it. So production celebrates nothing, on the decision page
or any other.

`decision.html` used to fire it for `excellent_auction`, `good_auction` and
`matches_expectations` from `renderMain` — which runs on load, on the warm-up
reveal, after every counter-offer and after every simulated dealer action, so it
re-celebrated on each action and on each return to the page. Removed: the CDN
script, the canvas, `fireConfetti`, `CONFETTI_STATUSES`/`CONFETTI_COLORS` and the
call.

Two things worth keeping straight if it is ever proposed for real. The atom's
burst runs `onMounted` and cleans up `onBeforeUnmount`, so even wired it would
fire **once per mount, never per re-render** — a Vue page that re-renders on every
action would not re-celebrate, which is exactly the behaviour the proto got wrong.
And the transcription itself was accurate (6 bursts, 300 ms apart, the atom's own
colours, `spread: 160`, `startVelocity: 80`, `scalar: 1.5`, 100 particles), so
restoring it is a `git revert` away — the mistake was the trigger, not the
parameters.

## Current Work: Offers + Decision Pages

**Goal:** Port `offers.astro` and `decision/[...tenderId].astro` from the Astro prototype to vanilla HTML in this Claude-Figma prototype, connected to the existing funnel via `success.html`.

**Status:**
- `offers.html` — in progress. Core structure done (nav, AuctionsProgress, TenderRequests, FAQ). Needs: `?scenario=` param wiring, all scenario states, floating tester panel.
- `decision.html` — not started
- `success.html` → `offers.html` link — not started
- `index.html` progress card update — not started

**Scenario approach — single page per route:**
`offers.html` supports all scenarios via `?scenario=` (matching Astro prototype param names). JS at page load reads the param, builds mock data matching the Vue app's data shape, then drives all conditional rendering — same logic as `landing/index.vue`. Scenario list (from `offers.astro`):
- `live-no-bids` — auction live, no bids yet (AuctionsProgress + TenderRequests, cyan badge)
- `auction-live` — auction live with bids (AuctionsProgress + TenderRequests, cyan badge)
- `new-offers` — auction ended, unseen offers (TenderRequests only, lime badge, "Näytä tulokset" CTA)
- `seen-offers` — auction ended, seller viewed offers
- `no-offers` — auction ended, zero offers
- `all-rejected` — seller rejected all offers
- `draft-in-review`, `draft-open`, `draft-rejected` — draft states (Drafts section)
- `accepted`, `deal-completed`, `deal-failed` — post-sale states
- `blank` — empty state

Default scenario (no param): `new-offers` — matches the post-funnel flow from `success.html`.

**Reference files for offers/decision pages:**
- Structure/visual reference: archived Astro sources `../_archive-astro-proto/resources/astro/pages/offers.astro` and `.../pages/decision/` (dev server retired — read the source)
- Scenario data: `../_archive-astro-proto/resources/astro/pages/offers.astro` (complete mock data for every scenario)
- Layout: `resources/assets/js/pages/offers/landing/index.vue`
- Car card: `resources/assets/js/pages/offers/components/CarCard.vue`
- Timer: `resources/assets/js/pages/offers/components/Timer.vue`
- Status badge colors: `resources/assets/js/components/ui/UiBadge.vue`
- Button styles: `resources/assets/js/components/ui/UiButton.vue`
- Decision page: `resources/assets/js/pages/offers/decision/index.vue`
- FAQ data: `resources/assets/js/lang/vue-i18n-locales.generated.js` → `faq.sellers_profile_faqs`

**Later phases (not started):**
- Phase 5: Supabase migration (replaces localStorage; enables QR cross-device photo upload)

## FAQ content — `faq-content.js`

All FAQ copy is the **production CMS text**, in one shared file, per language:

| Set | Rendered by | CMS entry |
|---|---|---|
| `FAQ_CONTENT.front` | `index.html` (9 items) | front page, "Usein kysyttyä" |
| `FAQ_CONTENT.offers` | `offers.html` + `decision.html` (15 items) | one entry, two pages |
| `FAQ_CONTENT.support` | `help.html` (5 groups, 36 items) | the /tuki page |

Finnish is the CMS text verbatim, paragraph for paragraph; English is a working
translation, because the CMS has none. `a` is an HTML string and every consumer
renders it with `innerHTML`, so lists and bolded lead-ins survive.

Two deliberate deviations: inline "Lue lisää täältä" links point at blog and info
pages this proto does not have, so the sentence stays and the link goes (the
support address is the exception and stays a real `mailto` — the CMS's own hrefs
are currently broken, see Review/No review change 3); and structure is plain HTML
rather than the CMS's rich-text nodes. Where the CMS types step numbers into the
copy itself, that is transcribed as written rather than turned back into a list —
`FAQ_CONTENT.support` has two answers like that.

**Re-check the support set against the live page whenever the CMS is edited.**
The method: pull all 36 rendered answers, normalise to plain text, compare by
LENGTH against the proto's own. Anything off by more than a character or two of
whitespace is a real edit; the rest is markup. That is how change 3's five
revised answers were confirmed to be the only five that moved.

**Pages render, they do not store.** `index.html` and `help.html` used to hold the
questions as markup — ~400 lines on the support page alone — with a parallel JS
copy for the language switch. Both now build their accordions from this file and
re-render on `av:langchange`, so a CMS change is a one-file edit. The old
`faq.q1`…`a7` keys are gone from `translations.js`; only the section's own
title/subtitle/link keys remain there.

**The front page has no question groups.** The "Yleiset kysymykset palvelusta"
heading it used to show was borrowed from the support page; the real CMS entry is
a flat list.

## Transactional emails — `emails.html` + `email-content.js`

An inbox-style tool for every transactional email the **consumer seller** can
receive: list on the left grouped by the state that sends it, meta and rendered
email on the right. Scope is deliberately narrow — **Finnish, C2B,
seller-facing**. Sweden, B2B and every dealer-facing email are out; a different
team owns those.

**Blade cannot be executed here, so the split matters.** Body copy and subjects
are plain text in the dump (`resources/views/mail/…` plus
`resources/lang/fi/email.php`), so the COPY is verbatim and stays checkable
against every future dump. What cannot be reproduced is the rendering:
`<x-mail::message>`, `<x-mail::button>` and the `{{ $tenderRequest->… }}`
interpolations. The mail shell in `emails.html` is therefore an **approximation**
transcribed from `resources/views/vendor/mail/html` + `themes/autovex.css`
(570px body, Avenir, h1 19px, copy 16px/1.5 `#74787E`, button `#0B6DFF` r8), and
the page says so. Prod's own `app/Filament/Pages/TransactionalEmails.php` renders
the real thing; an export from it replaces the shell without touching the copy.

**The list is the navigation, so it is pinned.** From `lg` the column is
`sticky top-4` with its own capped, scrolling body — 22 emails against a page
that is taller than the viewport once one is open, and scrolling back up to
switch was the whole friction. Below `lg` the columns stack and the pin is
dropped; a pinned list on a phone would be the screen. The open email's row is
centred inside the list on load, deferred across two frames and once more at
150 ms: the column's cap is an arbitrary-value utility the Play CDN generates
late, so at render time the list is still uncapped and the row measures as
already visible. Measured with rects applied as a delta, not `offsetTop` — the
column is `sticky`, so a row and its scroll container resolve against different
offset parents, which is how the first version scrolled to the wrong place.

**Subject and sender are the email's header; everything else follows the body.**
Fifteen rows of state/trigger/timing/template used to sit between the page title
and the email itself, so the thing the page exists to show started below the
fold. They are now a **Details** card under the rendered email, and the mail
chrome caveat is a footer strip on the email card.

**Two pre-existing mobile faults came out with it.** The row is
`flex items-start`, which is what lets the pinned column sit at the top — but
below `lg` the row becomes a COLUMN and `align-items` then governs WIDTH, so the
reading pane sized itself to the 570px mail shell and scrolled the whole page
sideways (`max-lg:items-stretch` fixes it). And `#email-render` is now
`overflow-x-auto`, so a shell wider than a phone scrolls inside its own card
rather than taking the page with it.

**Two template shapes, and .eml captures are what revealed the difference.**
`shape: 'markdown'` — the notification calls `->markdown('mail.transactional…')`
with a full blade template, so the chrome is header, body, footer and nothing
else. `shape: 'mailmessage'` — the mail is built from
`->greeting()/->line()/->action()`, and Laravel then adds the greeting as the
`<h1>`, the shared `email.regards` salutation and an `email.subcopy` block
repeating the button URL as text. Reading `resources/views/mail` alone cannot
show this, and it also **hides whole emails**: `NewQuestion` (a dealership asks
the seller for more information, dispatched from `TenderQuestionApiController`)
has no blade template at all and was found only from a captured .eml.

**Three senders, and only one of them is ours.** Captures from a real inbox show
the codebase's transactional emails going out through **Mailgun**
(`mg.autovex.fi`, `From: AutoVex <tiimi@autovex.fi>`, with the code's own
`X-Mailgun-Tag` values: `type:…`, `market:c2b`, `role:seller` — shown per entry in
the tool). The lifecycle and marketing emails a seller also receives — draft
nurture, photo tips, asking-price help, "soitamme sinulle pian" — arrive via
**SendGrid** and exist nowhere in the codebase, alongside the Klaviyo events the
code triggers. Anything not referenced in the dump stays out of the tool.

**Old .eml captures are useful for chrome, never for copy.** The 2024 MailHog
captures verified the shell — 570px, Avenir, 35px content padding, the
`images.autovex.fi/logo.png` header — and exposed the shape difference above. Their
copy is stale: the verification email's own list has changed since, and its CTA
label was "Jatka auton myyntiä" where the current lang file says "Vahvista
sähköposti tästä". Copy always comes from the newest dump.

**Two footers and two subcopy rules, both per entry rather than per shape.**
`mail::message` prints `© <year> AutoVex`; `mail.layout` uses `email.footer`,
which ends "Kaikki oikeudet pidätetään.". And the fallback-URL subcopy appears on
every MailMessage-built email *and* on the verification email, because
`mail.layout` renders one from the action label and url — no blade template sets
`$subcopy` itself. Entries carry `subcopy: true` / `footer: 'rights'` instead of
the renderer guessing from the shape.

**The button is white-on-blue, and bold only where the template bolds it.**
`.em-body a` (link blue `#006ec3`) outranks a bare `.em-btn`, which is why the
label first rendered blue on blue; the rule is scoped to `.em-body a.em-btn`. The
verification template wraps its label in `<b>`, the `<x-mail::button>` templates
do not, so boldness is a per-entry flag (`ctaBold`) rather than a shell default.

**One template styles itself.** `tender-form/email-verification.blade.php` carries
inline styles instead of the theme's: 20px `<h1>`, every paragraph centred, body
copy `#1e293b`, and a "Tarvitsetko neuvoja?" help block at the end. That entry is
marked `centred: true`.

**Every interpolated value is a placeholder, never a fixture value.** A rendered
"Matti" reads as part of the copy, which defeats the purpose of reviewing what an
email says. Bodies carry `<var data-src="…">[first name]</var>` and the meta
panel lists each placeholder with its source expression. No Finnish template
interpolates a date; the only time arithmetic lives in the notification classes
and shows up in each entry's `timing` (e.g. `auction_ends_at + 4 h`).

**Nothing conditional lives in the templates.** None of the eleven FI templates
contains an `@if` — every branch is in the notification class, which produces two
shapes: a different template per state (the four `auction-ended-*` emails, chosen
by comparing the highest offer against `asking_price`) becomes separate entries
each carrying its `condition`, and the same template with different strings per
state (email verification's new vs returning seller) becomes one entry with
`states`.

**Klaviyo events are listed, never rendered, and they are EVENTS, not emails.**
Rebuilt from the 2026-11-11 dump on 2026-11-12: every notification class that
posts an event to Klaviyo's API (`AbstractKlaviyoNotification` subclasses, plus
the draft-stage classes using the `NotifiesViaKlaviyo` trait), **30 of them**,
grouped by stage (Draft, Auction, Decision, Negotiation, After the sale,
Account). Each row shows the event name actually sent (from
`KlaviyoEventNameEnum`, CamelCase: `OfferAutoRejected`, not the old
`offers_auto_rejected`), when it fires, the class where it differs, and any SMS
the class sends itself through Sinch with its condition. All go to the car's
owner (`LoginInfo` to any user); `KlaviyoChannel` sends only in production and
skips B2B, so preview environments and Mailpit never show them. **What the code
cannot tell:** whether Klaviyo turns an event into an email or an SMS, its copy,
and whether that flow is live; that is Marketing's, in Klaviyo. One class,
`TenderRequestDraftAutoRejected`, is marked **Not sent**: nothing in the dump
sends it (only an analytics listener mentions it). The old list of 19 had
snake_case names that are not what is sent, eight rows wrongly labelled "no
EVENT_NAME constant", and missed 11 seller events, including the advisor's
rejection (`TenderRequestDraftRejected`). Omitting them would read as "no email
is sent here", which is worse than an unrenderable row.

**Arms work as they do everywhere else, but the row is per EMAIL.** An email — or
one of its `states` — may carry `v1` (`{ subject, body }`) beside the production
copy; the page reads the arm through `protoVariant`, badges list rows an arm
changes, and states in the meta panel which copy is on screen. The page declares
the initiative **only when the email currently open has an override**, so the bar
shows its greyed `none on this page` for every other email — the same answer any
page gives when it takes no part in an initiative. Offering an arm that renders
identically to control reads as "the change is in and it looks the same", which
is worse than no arm at all. An `initiative` field links an email to the spec page that
owns the change and carries the reason it is a candidate before any copy exists.
The three `auction-ended-*` emails with offers carry one with **no copy
proposal**: which of them a seller receives is computed from `asking_price`, so
they link `design-specs/asking-price-removal.html` and findings **EML-06**.

**Emails of which only one is sent are framed as one group** (2026-11-12,
Jussi: they used to carry an amber `candidate` chip, which read as "a design
candidate"). A member carries `choice: { group, order, short, when }` and
`EMAIL_CONTENT.choices[group]` holds the group's `title`, `rule` and `finding`.
The list draws the members inside one dashed blue block headed "Only one of
these three is sent · Picked by comparing the highest offer with the ad's
price, which is AutoVex's own estimate", each row chipped "1 of 3 · offer under
90 % of the ad's price" (and
so on); the `candidate` chip is suppressed for them. The open email gets a
dashed blue notice under its subject: which of the three it is, the rule, the
condition that sends it, links to the other two with theirs, and the findings
entry. The only group today is `auction-ended-offers`; the no-offers email stays
outside it, since offer count, not the asking price, picks it.

**Re-checked against the 2026-12-17 build (2026-12-17).** No consumer email, template or Klaviyo event changed. What changed is what the three auction-ended emails are picked by: the ad's price is AutoVex's estimate for every consumer ad now, so the tool says "the ad's price" where it said "asking price".

**Re-checked against the 2026-12-07 build (2026-12-09).** No consumer email or template changed. One Klaviyo detail: a save made while the seller edits an ad before review sends no `TenderRequestDraftUpdated` event (`UpdateDraft` skips the notification), which the tool's row now says.

**Re-checked against the 2026-12-03 snapshot (2026-12-07).** One new consumer email, the new address's confirmation (`VerifyNewEmail`), which replaced the tool's "Not in production" entry for it. No other consumer-seller email, template or Klaviyo event changed: the Klaviyo work in the snapshot is profile deletion when an account is erased (`DeleteKlaviyoProfile`, from `users:delete`) and skipping anonymised users, neither a seller-facing event. The dealer emails' asking price wording changed (`NegotiationAskingPriceFinal` says "vastatarjous", the new-leads email drops the price), and the B2B post-auction emails changed; both are outside this tool.

**Re-checked against the 2026-11-24 and 2026-11-25 snapshots (2026-11-26).** No email copy changed. The verification email gained a send limit and an address-bound link (its trigger and note say so), `TenderRequestDraftEmailVerified` now also sets the Klaviyo profile's location, and the expiry reminder SMS test is new: the tool lists it in a **Text messages** section after the Klaviyo events, with its copy from `sms-messages.php` (`EMAIL_CONTENT.sms`). MailMessage lines are now escaped (`vendor/notifications/email.blade.php`), which changes nothing in the two consumer emails built that way: their lines are plain text.

**Re-checked against the 2026-11-20 snapshot (2026-11-20): no consumer-seller email, template or Klaviyo event changed.** Business Squad's new B2B emails in that snapshot are out of this tool's scope; `prod-watch.json` leaves them out and business-proto watches them. The tool now says "production code" where it said "dump".

**Re-checked against the 2026-11-11 dump on 2026-11-12, email by email.**
The copy of every production email matched, and no seller email was missing:
every other mail class in the dump goes to dealerships (OfferAccepted,
OfferOutbid, NewAnswer, NegotiationPendingReminder, NegotiationAskingPriceFinal,
the dealer summary and the deadline reminder). What did not match, now fixed:
the **DAC7 reminder** was missing the template's sign-off, its "Tarvitsetko
neuvoja?" heading, the fallback-URL subcopy and the bold button, and showed
"(arkisin 10-16)" where prod prints "(ark. 10-16)"; its footer is
`email.footer` and its link a signed route valid for two weeks. The
**inactivity warning's** button is a signed login link
(`$user->loginAsQRRoute('offers')`), not `route('user.offers')`. Six emails
gained the Mailgun tags their classes set, and `draft-add-images` lost the tags
it showed, since `DraftNeedMoreImages` sets none. The verification email's
trigger now lists all five places that send it. `source.dump` points at the
11-11 dump.

**An email production does not send is marked, never mixed in.** An entry with
`proposed` (`{ slug, name, arm, spec, status, builtAs }`) is an email a design
initiative adds and no dump contains; its copy is the spec's. The tool marks it
**Not in production** with its initiative and variant in three places: a dashed
amber chip on the list row, a dashed amber banner under the subject, and an
**In production: No** row first in Details. The caveat strip under the email
says the copy is the spec's and the chrome assumed, "Built as" takes `builtAs`,
the Arm row is dropped, the inbox count splits "in production" from "not in
production", and an entry may name its own `recipient`. It always renders: there
is no production version to switch to. **No entry uses it today.** The first
one, Klaviyo consent `v1`'s **"Vahvista uusi sähköpostiosoitteesi"**
(2026-11-12), shipped in the 2026-12-03 snapshot and is now a production entry
(group **Profile**, `VerifyNewEmail`, a MailMessage, so Laravel adds the
salutation and the fallback-URL subcopy; link 60 minutes). Its button opens
`profile.html?emailConfirm=1`, which confirms the address waiting there (the
same thing the inbox notice's "Avaa linkki" does) and drops `emailConfirm` from
the address; with nothing waiting it does nothing, where prod's used or
replaced link opens the generic 403 error page.

The tool is dev-only: reachable from the bar's **Go to** row, absent from every
seller-facing nav, and replaced by a short notice in `?mode=test`.

## Design Spec Pages (`design-specs/`)

Public dev-facing spec pages on GH Pages (e.g. `design-specs/delivery-distance.html`) document design changes: previous issues, live demo, states, behavior rules, data contract, copy. They are delivered to devs and discussed with the team.

**Design aligns the goal and the flow; the team decides how to build it**
(Jussi, 2026-12-11, for every initiative). A spec page opens with the goal
and the agreed flow in plain language, a reader who is not a developer can
follow; then the design deliverables (screens, copy, states, acceptance
criteria); then **who does what**: tasks for the developers, the PM and
design, each a goal with what "done" means. It is clear on the UI and the
flow and never dictates architecture or where data lives; state constraints
as goals ("the block holds on every device") rather than as solutions.
`mandatory-service-book-photos.html` is the worked example.

**Spec pages for a Wingify (VWO) test** (Timo and Jussi, 2026-12-18, after
Timo's Claude built a spec's "variant 6" as Wingify's variant 6):

- **Say "proto variant N"** (or "variant N in the prototype") every time, and
  put a short numbering note at the top: in Wingify the test is control
  against its own variation(s), numbered by Wingify. Snippet header comments
  say the same, since the builder's AI reads them.
- **Only what is being built** in the main content. Every other proto
  variant goes into a collapsed **Other considerations** band at the bottom,
  marked "do not build from this part".
- **Keep it simple:** no start dates and no Wingify setup (campaign
  structure, variation names, goal types, split), no pasted build code, no
  production DOM and no measuring set-up: point at the snippet file in the
  repo and leave set-up and measuring to the builder. `op-routing.html` is
  the worked example.

**Rule 13 and the `shared-component-change` skill apply before a spec page
proposes anything shared.** If a change touches a component, token or pattern
more than one surface uses, run the skill's six checks first, and the spec must
carry what they produce: the inventory (which components exist, which are
deprecated, how many consumers each has), the impact on **both** sides of the
product stated up front, the option that changes only one variable alongside the
preferred one, and what the change does **not** touch.
`accept-button-lab.html` is the worked example of that shape — a standalone page
that measures its own numbers from the rendered pixels so they cannot drift from
what is drawn.

**Sync rule — MANDATORY:** whenever the proto app (`details.html` etc.) or a `design-specs/` page is edited, the counterpart must be updated in the same change: behavior, states, data contract, and all FI + EN copy in `translations.js`. Spec-page live demos load `../translations.js` + `../i18n.js` directly (same `details.*` keys via `data-i18n`), so copy stays in sync automatically — but structural/behavioral changes must be mirrored by hand in both directions. Doc prose stays English; production copy shown verbatim; copy tables show both languages statically (no toggle needed there).

## Design Library

Always read `design-library/components.md` before any UI work. Use `design-library/tokens.css` and `tokens.js` for all tokens — never hardcode colors, spacing, or typography. Visual reference: https://storybook.autovex.fi/

## Documentation

- **[Product Overview](docs/product_overview.md)** — Core model, flow, critical rules. Read first.
- **[Business Goals](docs/business_goals.md)** — What success looks like, tradeoffs, failure modes.
- **[User Pain Points](docs/user_pain_points.md)** — Known friction in the funnel and post-auction.
- **[UX Principles](docs/ux_principles.md)** — Design principles. Always apply.
- **Copy guidelines** — now in this file, section "Copy guidelines — seller-facing Finnish".
- **[Anti-Patterns](docs/anti_patterns.md)** — Patterns to avoid, even if they improve short-term metrics.
- **[Decision Playbooks](docs/decision_playbooks.md)** — How to handle specific user scenarios.
- **[Opportunity Areas](docs/opportunity_areas.md)** — Prioritized areas for improvement.
- **[Findings register](findings/README.md)** — Known issues and opportunities left out of scope, per area, with status and last prod check. Read at initiative start; update after Design QA of PRs and new prod dumps.
- **[Real Examples](docs/real_examples.md)** — Concrete good/bad UX and copy examples.
- **[How to Use](docs/HOW_TO_USE.md)** — How to apply this kit across AI tools.
- **[Component Gallery Process](docs/component-gallery-process.md)** — How to add, update, and maintain Vue components. MUST follow when touching any component, `COMPONENTS.md`, or `components.html`.
