# Component Index

Machine-readable index of all shared components in the prototype.
Live rendered gallery: [`components.html`](components.html) (open on GitHub Pages).

**Status values:** `prototype` | `in-progress` | `in-prod` | `in-storybook` —
these describe the component's lifecycle **in production**, not how the proto
builds it. `in-prod` means shipped in the prod codebase but with no Storybook
story yet (e.g. `CarCard.vue`); `in-storybook` means shipped *and* documented at
storybook.autovex.fi.

**Renderer values:** `vue` (SFC in `vue-tests/`, needs a build) | `vanilla`
(plain JS/CSS module, no build step) — how the proto renders it. Orthogonal to
status: a component can be shipped in prod and rendered vanilla here.

---

## NavUserIcon

| Field | Value |
|---|---|
| **Status** | `prototype` |
| **File** | `vue-tests/src/components/NavUserIcon.vue` |
| **Bundle** | `vue-tests/dist/nav-user-icon.js` |
| **Prod equivalent** | `<ASpriteIcon icon="account" />` — not a standalone Storybook component |
| **Figma** | _Add link_ |
| **Storybook** | — |

**Props:**
| Prop | Type | Default |
|---|---|---|
| `color` | String | `currentColor` |
| `size` | String | `24px` |

**Used on:** `index.html` (blue nav), `index.html` (white nav), `help.html`, all pages via `layout.js`

---

## ABrandLogo

| Field | Value |
|---|---|
| **Status** | `in-storybook` |
| **File** | `vue-tests/src/components/ABrandLogo.vue` |
| **Bundle** | `vue-tests/dist/brand-logo.js` |
| **Prod import** | `import { ABrandLogo } from '@atoms'` |
| **Figma** | https://www.figma.com/design/V99BoHZwiWopbwzLLorzDN/AI-Dribbles?node-id=390-3912 |
| **Storybook** | https://storybook.autovex.fi/?path=/docs/autovex-ui-atoms-brandlogo--docs |

**Props:**
| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | String | `assets/logo-blue.svg` | Logo asset path |
| `inverted` | Boolean | `false` | Use on dark backgrounds |
| `fullWidth` | Boolean | `false` | Fills container width, ignores width/height |
| `width` | Number | `107` | px |
| `height` | Number | `22` | px |
| `alt` | String | `AutoVex` | |

**Used on:** all pages via `layout.js` (blue nav, white nav, footer)

---

## ARegistrationNumberBadge

| Field | Value |
|---|---|
| **Status** | `in-storybook` |
| **Renderer** | `vue` + `vanilla` twin |
| **File** | `vue-tests/src/components/ARegistrationNumberBadge.vue` |
| **Vanilla twin** | `vehicle-card.js` → `window.buildRegBadge(plate, opts)` |
| **Bundle** | `vue-tests/dist/reg-badge.js` |
| **Prod import** | `import { ARegistrationNumberBadge } from '@atoms'` |
| **Figma** | _Add link_ |
| **Storybook** | https://storybook.autovex.fi/?path=/docs/autovex-ui-atoms-registrationnumberbadge--docs |

**Props:**
| Prop | Type | Required | Notes |
|---|---|---|---|
| `registrationNumber` | String | Yes | Pass uppercase with dash: `ABC-123` |

**Used on:**
- Vue bundle: `details.html` (next to km), `index.html` (hero progress card)
- Vanilla twin `buildRegBadge()`: every car card (funnel + offers), offers'
  notification cards, offers' auction timer

Two renderers, one contract. The card re-renders wholesale on every state
change, so mounting Vue into it needed a MutationObserver and broke silently
when the card's internals changed — `buildRegBadge()` renders the same markup
(including `bg-white`, `role="text"` and the `aria-label`) with no build step.
**Keep the two in sync.**

---

## AMileage

| Field | Value |
|---|---|
| **Status** | `in-storybook` |
| **File** | `vue-tests/src/components/AMileage.vue` |
| **Bundle** | `vue-tests/dist/mileage.js` |
| **Prod import** | `import { AMileage } from '@atoms'` |
| **Figma** | _Add link_ |
| **Storybook** | https://storybook.autovex.fi/?path=/docs/autovex-ui-atoms-amileage--docs |

**Props:**
| Prop | Type | Required | Notes |
|---|---|---|---|
| `mileage` | Number | Yes | Raw number, formatted to Finnish locale automatically |

**Used on:** `details.html` (next to reg badge), `index.html` (hero progress card)

---

## AuctionStats

| Field | Value |
|---|---|
| **Status** | `prototype` |
| **File** | `vue-tests/src/components/AuctionStats.vue` |
| **Bundle** | `vue-tests/dist/auction-stats.js` |
| **Prod equivalent** | Markup inside `resources/assets/js/pages/offers/components/Timer.vue` — not a component there yet |
| **Figma** | _Add link_ |
| **Storybook** | — |

**Props:**
| Prop | Type | Required | Notes |
|---|---|---|---|
| `offers` | Number | No | Offers on the request. `null` renders `_` |
| `bidders` | Number | No | Dealerships behind them. `null` renders `_` |
| `price` | Number | No | **B2B only.** Reserve price in €. `null` (default) hides the third cell and the row stays two columns |
| `priceLabel` | String | No | Overrides that cell's label; defaults to production's `reserve_price` — **Hintavaraus** |
| `cells` | Array | No | Replaces the default cells: `[{ label, value, icon }]`, pre-formatted. Dealer impressions' "Nähneet ostajat" (consumer sellers only) and Informed decision's result row use it |
| `layout` | String | No | `aligned` (default): icon left of a bold value. `today`: production's timer box, value regular, icon at the right edge |

The figures an auction is described by, in the frame the offers page has always
used. Extracted so the decision page can show the same figures the same way
instead of its own three-column row — see the
[Asking price removal](design-specs/asking-price-removal.html) initiative.

**The third cell is the B2B seller's reserve price**, and it exists because
production already parameterises that column: `B2BDecision.vue` passes
`AuctionInsights` a `priceLabel` plus the same `asking_price` the consumer page
passes, so only the word differs. Keeping it available is what lets one
component serve both markets — it is NOT the consumer's expected price, which
the initiative removes. Pass `price` and the cell appears; omit it and the
consumer auction stays two cells. No prototype surface passes it (there is no
B2B seller here), so it is previewed in the gallery only. Its icon is
production's stroked `cash` (UiIcon draws it as a stroke via `iconStrokes`).

**At most three cells.** The third is either "Nähneet ostajat" (Dealer
impressions' variant, consumer sellers) or the reserve price (business
sellers), never both: business sellers never see "Nähneet ostajat".

**Layout:** label on top, then the icon to the LEFT of the value, which is bold.
Production right-aligns the icon and leaves the value at normal weight; this is
a deliberate change, so the offers page is no longer byte-identical to prod —
see the initiative's change 1.

**It stacks to rows when its container is too narrow for a row** — three cells
below **320px**, two below **220px**, with the dividing rule turning horizontal.
This is a **container** query, not a media query: the same viewport gives the
component very different widths depending on who hosts it, so the viewport
cannot answer "does the row still fit". The rule is injected once by the
component itself; each Vite lib config here emits its own `dist/style.css` into
one directory and they overwrite each other, so an SFC `<style>` block would be
unreliable. Note the markup is two elements — a container query cannot match the
element that declares the containment.

Mounts itself into any `[data-auction-stats]` element and reads
`data-offers` / `data-bidders` / `data-price`, re-rendering when those attributes
change. Both host pages rebuild their markup after load, so the bundle watches
for new mount points rather than running once.

**Used on:** `offers.html` (every arm; `layout="today"` unless Dealer impressions' aligned arms are on), `decision.html` (Asking price removal v1, Informed decision, Dealer impressions v1/v2), `components.html`

---

## AuctionInsights

| Field | Value |
|---|---|
| **Status** | `prototype` |
| **File** | `vue-tests/src/AuctionInsights.vue` |
| **Bundle** | `vue-tests/dist/auction-insights.js` |
| **Prod equivalent** | `resources/assets/js/pages/offers/components/AuctionInsights.vue` |
| **Contains** | [AuctionStats](#auctionstats) |
| **Figma** | _Add link_ |
| **Storybook** | — |

**Props:**
| Prop | Type | Required | Notes |
|---|---|---|---|
| `buyers` | Number | Yes | Active bidding dealers |
| `offerCount` | Number | Yes | Total offers placed |
| `insightsData` | Number[] | Yes | Offer values for chart |
| `startDate` | Dayjs | Yes | Auction start timestamp |
| `endDate` | Dayjs | Yes | Auction end timestamp |

No `askingPrice` prop: prod dropped the asking-price column and its dashed chart
line for consumer sellers in September 2026. Prod's own component keeps the cell
behind a `showAskingPrice` switch that only B2B turns on — mirrored here by
[AuctionStats](#auctionstats)'s optional `price` cell rather than a prop of its own.

**Used on:** `components.html`

---

## UiButton

| Field | Value |
|---|---|
| **Status** | `in-storybook` |
| **File** | `vue-tests/src/components/UiButton.vue` |
| **Bundle** | `vue-tests/dist/save-draft-button.js` (SaveDraft send button)<br>`vue-tests/dist/delivery-stepper.js` (delivery-distance −/+ steppers) |
| **Prod import** | `import { UiButton } from '@atoms'` |
| **Figma** | _Add link_ |
| **Storybook** | https://storybook.autovex.fi/?path=/docs/autovex-ui-atoms-button--docs |

**Props:**
| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | String | `'default'` | `default` \| `primary` \| `secondary` \| `ghost` \| `link` |
| `intent` | String | `'default'` | `default` \| `neutral` \| `success` \| `destructive` \| `primary` \| `contrast` |
| `size` | String | `'md'` | `sm` \| `md` \| `lg` \| `fw` |
| `loading` | Boolean | `false` | Shows spinner, hides content |
| `disabled` | Boolean | `false` | |
| `iconOnly` | Boolean | `false` | Drops the leading/trailing icon offset and squares the button (`w-8`/`w-10`/`w-14` by size) |
| `icon` | String | `null` | Leading icon name (from `utils/iconRegistry.js`) |
| `iconTrailing` | String | `null` | Trailing icon name |
| `tag` | String | `'button'` | `button` \| `a` |

**Used on:**
- SaveDraft send button in `price.html`, `services.html`, `contact.html` (mounted via `save-draft-button-mount.js`). State bridged via `window.SdSendButton.setLoading(bool)`.
- Delivery-distance stepper in the retired Variant 2 demo on `design-specs/delivery-distance.html`. Variant 1 won the test, so `details.html` no longer mounts it. Props: `type="button" variant="secondary" size="lg" iconOnly icon="minus-new|plus-new"` — no class overrides. `minus-new`/`plus-new` are the **bold** pair (chosen deliberately; see the icon note below for how they fill the slot). Mounts into `[data-av-stepper="minus"]` / `[data-av-stepper="plus"]` via `delivery-stepper-mount.js`. The host page keeps ownership of the km value; the bridge is `window.AVDeliveryStepper.onStep(cb)` for clicks in and `.setDisabled({minus, plus})` for bound state out. Aria-labels come from `translations.js` and follow live language switches.

**Notes:**
- `details.html` must include the production `blue-*` scale override in its Tailwind config, or `variant="secondary"` renders in CDN-default blue instead of AutoVex blue (`blue-100 #D7EDFF`, `blue-800 #0F47BE`).
- **The component does not set `type`.** Inside a `<form>` the button defaults to `type="submit"` and submits the page. Always pass `type="button"` for non-submit actions — production does this at every call site.
- **Icon-only buttons must pass `iconOnly`,** not just `icon`. Without it the icon keeps its label-spacing offset (`pr-1 -translate-x-1`) and sits visibly off-centre.
- **Library bug at `size="lg"` — patched in this port.** Production's `iconOnly` sets the width (`w-8`/`w-10`/`w-14`) but never resets the size's horizontal padding. At `sm` (28px padding < 32px width) and `md` (40px = 40px) the button still comes out square, but at `lg` the `px-8` (64px) overflows `w-14` (56px) and it renders **64×56**. Since each `iconOnly` width is deliberately set to match its own size's height, squares are clearly the intent, so this port adds `px-0` to the `iconOnly` compound variant — giving a true 56×56 at `lg`. **Report upstream and drop the local `px-0` once the library is fixed.**
- **Icon choice matters more than it looks — pick the pair that matches the slot.** At `size="lg"` the component renders the icon at `1.5em`, and `lg` sets no `text-*` class so it inherits `text-base` (16px) — a **24px icon slot**. The two plus/minus pairs fill that slot very differently:

  | icon | source viewBox | registry viewBox | glyph at 24px slot | stroke |
  |---|---|---|---|---|
  | `minus` / `plus` | `0 0 24 24` | `0 0 24 24` | 18px + 3px padding each side | 1.5px |
  | `minus-new` / `plus-new` | `0 0 18 18` | **`-3 -3 24 24`** | 18px + 3px padding each side | 2.25px |

  The bold `-new` artwork is drawn edge to edge in an 18x18 box, so at face value it fills a 24px slot completely - 33% larger than the light pair and unlike the 24x24 Figma icon. The registry therefore frames the same artwork in a 24-unit viewBox offset by -3, reproducing the light pair's 12.5%-per-side padding exactly while keeping the bold stroke. **No path data is modified**, and the rendered footprint now matches Figma and the light pair (18px glyph, 3px padding, centred to 0.00px).

  Production renders `-new` only at 16-18px (`accordions.js` hard-codes 18px; `MAccordion` uses `ASpriteIcon`'s 1em default), where the unpadded box is correct - so this padding is a prototype-side correction for the 24px slot. **Upstream fix: republish `minus-new`/`plus-new` with a padded 24x24 viewBox**, then drop the offset here. Do **not** shrink the component's icon slot instead, which would diverge from what devs get from the real component.
- **Tailwind Play CDN only generates CSS for classes present at first paint.** A component that applies utilities later (UiButton's disabled state, when a page loads with no button disabled) gets the class but no styles. Pages mounting these components carry a `hidden` safelist div — see `details.html` and `design-specs/delivery-distance.html`. Keep it in sync with the variants the mounted components can produce.
- **Verifying in the Browser pane:** `getComputedStyle` returns stale values after in-session DOM mutations, and Vue re-renders on nextTick. Measure component state on a **fresh page load** (persist state, reload, then read) rather than immediately after clicking.

---

## SaveDraft

| Field | Value |
|---|---|
| **Status** | `in-progress` |
| **File** | `vue-tests/src/components/SaveDraft.vue` |
| **Bundle** | `vue-tests/dist/save-draft.js` |
| **Prod equivalent** | None — needs to be built |
| **Figma** | https://www.figma.com/design/V99BoHZwiWopbwzLLorzDN/AI-Dribbles?node-id=406-3912 |
| **Storybook** | — |

**States:**
| State | Description |
|---|---|
| `collapsed` | Default — shows title, "Valinnainen" badge, CTA arrow link |
| `expanded` | Email input + UiButton send + terms copy |
| `expanded+error` | Same as expanded, error message visible below input |
| `submitted` | Confirmation — shield-check icon, saved title, email display, resend button |

**Props:**
| Prop | Type | Default | Notes |
|---|---|---|---|
| `storageKey` | String | `'autovex_funnel'` | localStorage key |
| `onSubmitSuccess` | Function | `null` | `(email: string) => void` — called on submit and on mount restore |

**Used on:** `price.html`, `services.html`, `contact.html` — bottom of funnel sidebar. State shared across all steps via localStorage. `contact.html` passes `onSubmitSuccess` via `window.SdCallbacks` to hide the email field in the contact form.

---

## Adding a new component

1. Create `vue-tests/src/components/MyComponent.vue` — match prod component styling exactly, no overrides
2. Create `vue-tests/src/my-component-mount.js` — find target DOM elements by ID and mount
3. Create `vue-tests/vite.my-component.config.js` — IIFE build config
4. Add build command to `vue-tests/package.json`
5. Add script injection to `layout.js` (if needed on all pages) or directly to specific HTML pages
6. Add mount slot IDs (`id="my-component-target"`) to relevant HTML pages
7. Add component to `gallery-mount.js` with example props
8. Add component entry to this file (`COMPONENTS.md`)
9. Add component card to `components.html`
10. Run `npm run build` in `vue-tests/`

## Updating a component status

When a component is built in prod and added to Storybook:
1. Update `status` in this file to `in-storybook`
2. Add the Storybook URL
3. Update the status badge in `components.html`
4. Add the Storybook link button in `components.html`

---

## CarCard

| Field | Value |
|---|---|
| **Status** | `in-prod` |
| **Renderer** | `vanilla` |
| **File** | `vehicle-card.js` → `window.buildCarCard(props)` |
| **Bundle** | — (no build step) |
| **Prod equivalent** | `resources/assets/js/pages/offers/components/CarCard.vue` |
| **Figma** | _Add link_ |
| **Storybook** | — (no `CarCard.stories.ts` in the prod codebase) |

Returns an HTML string; callers own their own event wiring. Rendered vanilla
rather than as a Vue SFC because the card appears on `contact`, `success` and
`offers` — a broken `vue-tests` build would break the funnel mid-user-test, and
a per-change `npm run build` slows the ideation loop. Call sites pass props, so
promoting it to Vue later is a renderer swap, not a rewrite.

**Props** (mirroring `CarCard.vue`):
| Prop | Type | Notes |
|---|---|---|
| `registrationNumber` | String | Plate; renders the blue-bar badge |
| `make` | String | |
| `model` | String | |
| `modelSpecification` | String | Trim line under the name |
| `year` | String\|Number | Spec pill |
| `mileage` | String | Spec pill, pre-formatted |
| `driveType` | String | Spec pill |
| `fuelType` | String | Spec pill |
| `image` | String\|null | Photo URL; `null` renders the ph-car-simple placeholder |
| `status` | String | Badge label |
| `statusColor` | String | Badge wrapper + text colour classes (UiBadge `bgColor`/`borderColor`/`textColor`) |
| `statusIcon` | String | Badge icon markup |
| `statusIconColor` | String | Badge icon colour (UiBadge colours the icon separately; only its `light` variant differs from the text) |
| `supportingText` | String | Italic line under the pills (prod `ListingCardSupportingText`) |
| `primaryCta` | Object | `{ text, href?, attrs? }` — UiButton `secondary` |
| `secondaryCta` | Object | `{ text, href?, attrs? }` — UiButton `ghost` |

**Proto-only props** (no prod equivalent):
| Prop | Notes |
|---|---|
| `mediaBottom` | Markup pinned to the photo's bottom edge (amber "photos missing" bar) |
| `cardClass` | Extra classes on the card root (e.g. the success-page border) |
| `ctaFullWidth` | Keep CTAs full-width instead of prod's right-aligned row |
| `ctaSlot` | Raw markup replacing the CTA row (prod's `#actions` slot) |

**Responsiveness:** container query, not prod's `lg:`. Prod switches on viewport
because its card spans a 768px column; the funnel card sits in the tan
`bg-av-cream` sidebar (`max-w-[48%]`), only ~375px wide at viewport 1024, where a
250px photo would leave 125px for details. The card flips to photo-left at 480px
of its **own** width.

The photo's 250px is a **cap, not a fixed column**. Prod puts no width on the
media wrapper and leaves `flex-shrink` at its default 1, with the body at
`width:100%`, so the two compete and the photo narrows as the card does:

| Card width | Photo | Share |
|---|---|---|
| 900px | 194px | 22% |
| 720px | 183px | 25% |
| 589px | 172px | 29% |
| 480px | 159px | 33% |
| <480px | full width, 220px tall | stacked |

**Uses:** `buildRegBadge()` for the plate badge.

**Used on:** `contact.html`, `success.html` (via `renderVehicleCard()`),
`offers.html` (published listing + draft cards)

---

## SimilarCars

| Field | Value |
|---|---|
| **Status** | `prototype` |
| **Renderer** | `vanilla` |
| **File** | `similar-cars.js` → `window.SimilarCars.render(el, opts)` |
| **Bundle** | — (no build step) |
| **Prod equivalent** | — (Similar cars initiative, `design-specs/similar-cars.html`) |
| **Figma** | [https://www.figma.com/design/sHQk3FUhEZM7EFbYaAcjxX/C2B-Seller-Ad-creation?node-id=7335-9](https://www.figma.com/design/sHQk3FUhEZM7EFbYaAcjxX/C2B-Seller-Ad-creation?node-id=7335-9) (component `Similar car card`, page `Similar cars (AI drafting)`) |
| **Storybook** | — |

Highest offers on cars similar to the seller's. Brings no section heading, so
the offers page, decision page or a funnel step can each wrap it in their own.
Returns `false` and renders nothing when no group reaches `SimilarCars.MIN_RESULTS` (3) cars.
Each list runs latest first in recency bands (up to 7 days, up to 30 days, older,
counted back from today; empty bands dropped). Each band opens with a grey
caption label and calendar icon: in the table as a row-group header under a
rule (rows themselves carry none), on cards 6px above the band's first card
(16px between cards throughout).
The load-more button reads "Näytä aiemmat".
Re-renders on `av:langchange`. Asset paths resolve from the script's own `src`,
so `design-specs/` pages can mount it.

**Options:**
| Option | Type | Notes |
|---|---|---|
| `variant` | `'table'` \| `'cards'` | Default `'table'` |
| `groups` | Array | `[{ car: { make, model }, cars }]`, one list per seller's car, each opened by a "make model · vuosimallit from–to" line. Groups sharing make + model collapse into the first; groups under 3 cars are dropped |
| `car` + `cars` | Object + Array | Single-group shorthand. `cars`: `{ make, model, model_specification, year, driven, highest_offer, ended_at, image, plate_box }`, in any order: the block orders them latest first by `ended_at` |
| `price` | `'highest'` \| `'accepted'` | Which figure each car shows. `'accepted'` reads `accepted_offer`, labels it "Hyväksytty tarjous" and, on cards, puts the label above the amount. Default `'highest'` |
| `initial` / `step` | Number | Shown first / added per "Näytä aiemmat". Default 5 / 5 |
| `max` | Number | The most a list ever shows, newest kept. Default: all. The offers page passes `initial: 3, max: 3` (no button), the decision page `initial: 3, max: 20` |

`SimilarCars.mock(car, mode)` returns proto data for the seller's car
(`'volkswagen amarok'` and `'toyota corolla'`, anything else falls back to the
Amarok set); `mode` is `'same' | 'mixed' | 'few' | 'none'`.

**Built from:** `Timer.vue`'s card shell and `ComissionList.vue`'s row rule
(table); `OProductCard` + `OProductCardMedia` used unchanged through their
slots — the highest offer in `#footer` (label 14px medium, amount 20px bold),
title and subtitle as props,
CarCard's year/mileage pills in `#status` (cards). NOT the `CarListingCard`
wrappers (B2B seller, dealership), which carry their own state logic;
`UiButton` secondary. Card arrows page two cards per press.

**Responsiveness:** container query at 520px of the block's own width — year
and mileage columns fold into a meta line, and the card arrows appear.

**Used on:** `offers.html` and `decision.html` (the table, `similar-cars` v5),
`design-specs/similar-cars.html` (the table, and the photo cards as an earlier
iteration), `components.html`. `submit-loader.html` reads only
`SimilarCars.mock` and `MIN_RESULTS` for its average.

