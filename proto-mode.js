/**
 * Proto mode — decides whether the prototype's own tooling is visible.
 *
 * The proto is used far more often by the team than in user tests, so it
 * DEFAULTS TO DEV: scenario switchers, variant switchers and the prototype
 * instructions link are all on unless explicitly turned off.
 *
 *   (no param)              dev  — panels visible. The default.
 *   ?mode=test              test — all proto tooling hidden. Sticks.
 *   ?mode=dev  /  ?dev=1    dev  — clears a stored test mode.
 *
 * Test mode persists in localStorage, not the URL, so a moderator hands over
 * ONE link and the participant keeps the clean view across every page and any
 * new tab they open. sessionStorage would have been lost the moment a link
 * opened in a new tab, which is exactly when dev chrome must not reappear.
 *
 * The trade-off is that test mode outlives the study, so exiting has to be
 * obvious: any page with ?mode=dev restores it, and while in test mode we log
 * the exit instruction to the console — invisible to a participant, findable
 * by whoever picks the machine up next.
 *
 * Exposes:
 *   window.protoMode  'dev' | 'test'
 *   window.protoDev   boolean — true in dev mode
 *   window.protoVariant(name, fallback)  — the active arm of an initiative
 *   window.protoVariantStored(name)      — the remembered arm, without setting one
 *   window.protoVariantSet(name, value)  — remember (or forget) an arm
 *   window.protoInitiatives              — the initiative registry
 *   window.protoInitiative(slug)         — one registry entry
 *
 * ── Initiative arms ────────────────────────────────────────────────────────
 * An initiative (a named set of proposed changes, e.g. "Review/No review")
 * usually spans several funnel pages, and funnel navigation is a plain
 * `window.location = 'contact.html'`, so a URL-only arm param would die at
 * every step boundary — useless for walking the funnel in one arm. protoVariant
 * therefore does for an arm exactly what the block above does for the mode:
 * a param sets it, localStorage remembers it, the page's own default fills in.
 *
 * It lives here rather than in proto-bar.js because the bar is dev-only, while
 * arm links have to keep working in test mode — that is how a moderator pins a
 * participant to one arm.
 *
 * Adding new proto-only UI? Mark its root with data-proto-dev (hidden by CSS
 * in test mode) AND, if it is built in JS, skip building it when !protoDev.
 * The CSS is the safety net; not building it is the actual fix.
 */
(function () {
  var KEY = 'autovex_proto_mode';

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(v) {
    try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {}
  }

  var params = new URLSearchParams(window.location.search);
  var asked = params.get('mode');
  var mode;

  if (asked === 'test') {
    mode = 'test';
    store('test');
  } else if (asked === 'dev' || params.get('dev') === '1') {
    mode = 'dev';
    store(null);
  } else {
    mode = stored() === 'test' ? 'test' : 'dev';
  }

  window.protoMode = mode;
  window.protoDev = mode === 'dev';

  /* ── Initiative arms ──────────────────────────────────────────────────────
     protoVariant('similar-cars', 'control') → the arm this page should
     render. Same precedence as the mode above: an explicit param wins and is
     remembered, otherwise the remembered arm, otherwise the page's default.

     The param name IS the initiative slug, matching its design-spec filename
     and its proto-bar row label, so one grep finds every trace of an
     initiative. Values are arm ids the page declares ('control', 'v1', …). */
  var VARIANT_KEY_PREFIX = 'autovex_proto_variant_';

  /* ── The initiative registry ───────────────────────────────────────────────
     Every initiative the prototype knows, declared ONCE. The slug is the whole
     identity: it is the URL param, the design-spec filename, and what a page
     names when it declares arms — so a page never repeats the initiative's name
     or spec path, and one grep finds every trace of it.

     `prodArm` is the arm that matches production today. It is not necessarily
     what the proto renders by default (a page may default to a candidate while
     it is being demoed), which is exactly why the two are recorded separately:
     the bar can then tell the reader whether "no selection" means production
     or not.

     Registered here, not per page, for two reasons. An arm param has to be
     remembered the moment it appears in ANY url — otherwise a link to the
     funnel's first step could not pin an arm for a change that lands three steps
     later, since nothing would have stored it and the param would die at the
     first `window.location = 'services.html'`. And selecting one variant has to
     be able to clear the others, including initiatives that live on pages you
     are not currently looking at.

     Add an entry when an initiative is created; remove it when its winning arm
     is promoted. See CLAUDE.md, "Initiatives". */
  var INITIATIVES = [
    {
      slug: 'seller-file-upload',
      name: 'Seller file upload',
      spec: 'design-specs/seller-file-upload.html',
      prodArm: 'control'
    },
    /* Only v6, the next VWO test, is on the bar; v1-v5 are record only
       (the spec's collapsed band, git tag proto-bar-before-cleanup). */
    {
      slug: 'informed-decision',
      name: 'Informed decision (fair offer)',
      spec: 'design-specs/informed-decision.html',
      prodArm: 'control'
    },
    {
      slug: 'huutokaupat-routing',
      name: 'Huutokaupat routing',
      spec: 'design-specs/huutokaupat-routing.html',
      prodArm: 'control'
    },
    {
      slug: 'similar-cars',
      name: 'Similar cars',
      spec: 'design-specs/similar-cars.html',
      prodArm: 'control'
    },
    /* `answers`: a seller answer that only exists inside an arm. A URL param
       carrying the answer switches that arm on (below), and Seed car's row for
       it does the same — answering is what a tester means, not "turn on v2,
       then go and answer". */
    {
      slug: 'autovex-exclusive',
      name: 'AutoVex exclusive',
      spec: 'design-specs/autovex-exclusive.html',
      prodArm: 'control',
      answers: [ { param: 'exclusive', arm: 'v2' } ]
    },
    {
      slug: 'informed-ad-creation',
      name: 'Informed ad creation',
      spec: 'design-specs/informed-ad-creation.html',
      prodArm: 'control'
    },
    {
      slug: 'op-routing',
      name: 'OP routing',
      spec: 'design-specs/op-routing.html',
      prodArm: 'control'
    },
    {
      slug: 'seller-protection',
      name: 'Seller protection',
      spec: 'design-specs/seller-protection.html',
      prodArm: 'control'
    },
    /* v1 and v2 are price-guess.html, v3 (the Christmas campaign) is
       santa.html, v4, v5 and v6 (replacements for prod's /hinta-arvio: a
       value tracker, an email sign-up, then an account the seller verifies)
       are hinta-arvio.html; each page
       forwards to the others when the arm belongs there. The spec page
       describes v5 and keeps the others collapsed. */
    {
      slug: 'price-guess',
      name: 'Price guess',
      spec: 'design-specs/price-guess.html',
      prodArm: 'control'
    },
    /* No spec page: seasonal decoration on the front page hero, one arm per
       theme, all drawn by hero-theme.js. */
    {
      slug: 'hero-theme',
      name: 'Hero theme',
      spec: null,
      prodArm: 'control'
    },
    /* v1 mocks a Contentsquare embedded survey on decision.html; production
       adds only the anchor it is embedded into. */
    {
      slug: 'decision-page-survey',
      name: 'Decision page survey',
      spec: 'design-specs/decision-page-survey.html',
      prodArm: 'control'
    },
    /* v1 adds a third figure to the auction's stats row on offers.html (live
       auction) and decision.html: how many dealer users saw the car card. */
    {
      slug: 'dealer-impressions',
      name: 'Dealer impressions',
      spec: 'design-specs/dealer-impressions.html',
      prodArm: 'control'
    },
    /* v1 states the 5-photo minimum on the photos step; v2 also requires
       service book photos from sellers with a paper book (photo-rules.js). */
    {
      slug: 'mandatory-service-book-photos',
      name: 'Mandatory service book photos',
      spec: 'design-specs/mandatory-service-book-photos.html',
      prodArm: 'control'
    },
    /* No spec page: v1 sends a seller who is not logged in from dac7.html to
       the login page, which brings them back to the form. */
    {
      slug: 'dac7-login',
      name: 'DAC7 login',
      spec: null,
      prodArm: 'control'
    },
    /* v1 is the PM's sketch, a three-step onboarding in place of the decision
       page's warm-up card; v3 is a full-screen version over the page; v4 is
       v3's design with v1's content structure; v5 is v4 with the texts as bullet
       points, specified for a VWO test. */
    {
      slug: 'decision-onboarding',
      name: 'Decision onboarding',
      spec: 'design-specs/decision-onboarding.html',
      prodArm: 'control'
    },
    /* Ideation: v1 is the PM's two-step reject survey in place of
       production's one-page survey on the decision page. */
    {
      slug: 'decision-rejection-survey',
      name: 'Decision rejection survey',
      spec: 'design-specs/decision-rejection-survey.html',
      prodArm: 'control'
    }
  ];

  window.protoInitiatives = INITIATIVES;

  window.protoInitiative = function (slug) {
    for (var i = 0; i < INITIATIVES.length; i++) {
      if (INITIATIVES[i].slug === slug) return INITIATIVES[i];
    }
    return null;
  };

  /* ?fresh=1 — the start of a test link (Mode → Copy test link). A test
     machine is reused between participants, so the link first clears the last
     one's draft, remembered arms and forced outcome; the link's own params then
     apply as usual. Dropped from the address straight away, so a reload of the
     front page mid-test does not wipe the participant's progress. */
  if (params.get('fresh') === '1') {
    try {
      ['autovex_funnel', 'autovex_offers', 'autovex_decision', 'autovex_decision_survey', 'autovex_proto_review', 'autovex_proto_lookup', 'autovex_proto_duplicate'].forEach(function (k) {
        localStorage.removeItem(k);
      });
      INITIATIVES.forEach(function (ini) { localStorage.removeItem(VARIANT_KEY_PREFIX + ini.slug); });
    } catch (e) {}
    params.delete('fresh');
    var freshQ = params.toString();
    try { history.replaceState(null, '', window.location.pathname + (freshQ ? '?' + freshQ : '') + window.location.hash); } catch (e) {}
  }

  INITIATIVES.forEach(function (ini) {
    var asked = params.get(ini.slug);
    if (!asked) return;
    try { localStorage.setItem(VARIANT_KEY_PREFIX + ini.slug, asked); } catch (e) {}
  });

  /* An answer param with no arm param of its own switches the arm that asks
     it on. Runs here, before any page reads its arm: contact.html decides its
     arm in <head> before proto-mock.js (which writes the answer itself) loads. */
  INITIATIVES.forEach(function (ini) {
    if (params.get(ini.slug)) return;
    (ini.answers || []).forEach(function (a) {
      if (!params.get(a.param)) return;
      try { localStorage.setItem(VARIANT_KEY_PREFIX + ini.slug, a.arm); } catch (e) {}
    });
  });

  var stuckArms = [];

  window.protoVariant = function (name, fallback) {
    var key = VARIANT_KEY_PREFIX + name;
    var askedArm = params.get(name);

    if (askedArm) {
      try { localStorage.setItem(key, askedArm); } catch (e) {}
      if (askedArm !== fallback) stuckArms.push(name + '=' + askedArm);
      return askedArm;
    }

    var rememberedArm = null;
    try { rememberedArm = localStorage.getItem(key); } catch (e) {}
    if (rememberedArm) {
      if (rememberedArm !== fallback) stuckArms.push(name + '=' + rememberedArm);
      return rememberedArm;
    }

    return fallback;
  };

  /* The remembered arm, without asking for one. proto-bar.js reads this to show
     what is actually active: going through protoVariant would both write and
     count the arm as "stuck", neither of which is true of merely rendering a row.
     Keeping the storage key in one file also stops the bar from hardcoding it. */
  window.protoVariantStored = function (name) {
    try { return localStorage.getItem(VARIANT_KEY_PREFIX + name); } catch (e) { return null; }
  };

  /* Record (or forget) an arm that no URL param asked for. Pages use it to
     normalise what gets remembered: a legacy alias or a typo'd value would
     otherwise stick in localStorage and leave the bar showing "— none —" while
     the page renders something else. */
  window.protoVariantSet = function (name, value) {
    try {
      if (value) localStorage.setItem(VARIANT_KEY_PREFIX + name, value);
      else localStorage.removeItem(VARIANT_KEY_PREFIX + name);
    } catch (e) {}
  };

  /* A remembered arm outlives the session that set it, same trap as test mode,
     so log the exit route. Deferred to window load, not a microtask: pages ask
     for their arm from inline script or from DOMContentLoaded, both of which
     run long after this file, so anything earlier would report an empty list.
     One line covers every initiative the page asked about. */
  window.addEventListener('load', function () {
    if (!stuckArms.length || !window.console || !console.info) return;
    console.info(
      '[proto] Non-default initiative arm active and remembered across pages: ' +
      stuckArms.join(', ') + '\n' +
      '        Add ?<initiative>=<arm> to any URL to change it, or use the proto bar.'
    );
    stuckArms = [];
  });

  if (mode === 'test') {
    /* Safety net for anything that forgets the !protoDev check. Injected into
       <head> before body parsing so panels never flash into view. */
    var style = document.createElement('style');
    style.id = 'proto-mode-style';
    style.textContent = '[data-proto-dev]{display:none !important}';
    document.head.appendChild(style);

    if (window.console && console.info) {
      console.info(
        '[proto] Test mode: prototype tooling is hidden and this sticks across pages.\n' +
        '        Add ?mode=dev to any URL to restore it.'
      );
    }
  }
}());
