/* Decision onboarding, variant 5: VWO front-end test snippet for the consumer
 * decision page (autovex.fi/decision/<id>). Covers the first-visit warm-up card
 * with three full-screen slides and closes through the card's own "Katso
 * tulokset" button, so production records the visit exactly as it does today.
 *
 * Source of truth: design-specs/decision-onboarding.html#build. The
 * prototype's decision page runs this exact file for the arm.
 */
(function () {
  // VWO runs the code again on every in-app page change. The first run keeps
  // watching the page, so later runs have nothing to do.
  if (window.avDecisionOnboarding) return;
  window.avDecisionOnboarding = true;

  var ID = 'av-do5';
  var ASSETS = 'https://assets.autovex.fi/build/assets/';
  // The warm-up card's illustration. Production draws it only on a consumer
  // seller's first visit to an auction that got offers and has not expired.
  var WARMUP_IMAGE = 'img[src*="excellent_auction"]';
  // On a fresh page load production also draws the card for a moment to a seller
  // whose offers have expired, until its settings arrive. The card is kept
  // hidden this long before the slides open, so that seller never sees them.
  var SETTLE_MS = 400;

  var SLIDES = [
    {
      image: 'hero-illustration.Crogl9hT.png',
      title: 'Näin luet tuloksiasi',
      points: [
        { lead: 'Näet korkeimman tarjouksen', text: 'Jos siihen ei kuulu auton noutoa, näet myös toiseksi korkeimman tarjouksen.' },
        { lead: 'Voit hyväksyä tarjouksen', text: 'tai neuvotella hinnasta tekemällä vastatarjouksen.' }
      ]
    },
    {
      image: 'ok_auction.CS-PXg8J.png',
      title: 'Jos teet vastatarjouksen',
      points: [
        { lead: 'Et menetä korkeinta tarjousta', text: 'Korkein tarjous pysyy voimassa myös neuvottelun aikana.' },
        { lead: 'Autoliike voi hyväksyä vastatarjouksesi', text: 'tai tehdä oman vastatarjouksensa.' },
        { lead: 'Voit tehdä enintään kaksi vastatarjousta', text: 'Toisella kierroksella tekemäsi vastatarjous on lopullinen.' }
      ]
    },
    {
      image: 'excellent_auction.CziKh4FO.png',
      title: 'Kun hyväksyt tarjouksen',
      points: [
        { lead: 'Autoliike ottaa sinuun yhteyttä' },
        { lead: 'Sovitte yhdessä auton luovutuksesta', text: 'Auto pysyy sinulla sovittuun luovutus- tai noutopäivään asti.' },
        { lead: 'Loppuvelka ei estä auton myyntiä', text: 'Autoliike maksaa mahdollisen loppuvelan pois ja vähentää summan kauppahinnasta.' }
      ]
    }
  ];

  var DM = '"DM Sans",ui-sans-serif,system-ui,sans-serif';
  var BARLOW = 'Barlow,ui-sans-serif,system-ui,sans-serif';

  // Production styles the bare h2, p and list elements, so
  // every element here sets its own.
  var CSS = [
    'html.av-do5-lock{overflow:hidden}',
    '#av-do5{position:fixed;inset:0;z-index:1000;display:flex;padding:8px 24px 16px;overflow-y:auto;background:#fff;font-family:' + DM + '}',
    '#av-do5:focus{outline:none}',
    '#av-do5 button{display:inline-flex;align-items:center;justify-content:center;border:0;cursor:pointer;outline-offset:2px;transition:background-color .15s,color .15s}',
    '#av-do5 .av-do5-close{position:absolute;top:0;right:0;width:56px;height:56px;padding:0;background:transparent;font-family:' + DM + ';font-size:28px;line-height:1;font-weight:400;color:#94A3B8}',
    '#av-do5 .av-do5-close:hover{color:#475569}',
    // svh is the height left while a phone browser shows its bars, so the
    // buttons stay above them. Browsers without svh use the line before it.
    '#av-do5 .av-do5-frame{display:flex;flex-direction:column;width:100%;max-width:448px;height:100%;height:calc(100svh - 24px);min-height:max-content;margin:0 auto}',
    '#av-do5 .av-do5-logo{display:flex;align-items:center;flex-shrink:0;height:40px;margin-bottom:8px}',
    '#av-do5 .av-do5-logo svg{width:108px;height:22px}',
    // All slides share two rows, and the text row is as tall as the longest
    // text. That keeps the illustration's size and the headline's place the same
    // on every slide, whatever the screen.
    '#av-do5 .av-do5-slides{display:grid;flex:1 1 auto;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}',
    '#av-do5 .av-do5-slide{display:contents;visibility:hidden}',
    '#av-do5[data-slide="1"] .av-do5-slide:nth-child(1),#av-do5[data-slide="2"] .av-do5-slide:nth-child(2),#av-do5[data-slide="3"] .av-do5-slide:nth-child(3){visibility:visible}',
    '#av-do5 .av-do5-media{position:relative;grid-area:1/1;min-height:0}',
    '#av-do5 .av-do5-media img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:contain}',
    '#av-do5 .av-do5-text{grid-area:2/1;padding-top:16px;text-align:left}',
    '#av-do5 .av-do5-count{margin:0 0 4px;padding:0;font-family:' + DM + ';font-size:14px;line-height:20px;font-weight:400;color:#64748B}',
    '#av-do5 h2{margin:0;padding:0;font-family:' + BARLOW + ';font-size:24px;line-height:28px;font-weight:700;color:#000}',
    '#av-do5 ul{margin:12px 0 0;padding:0 0 0 20px;list-style:disc outside}',
    '#av-do5 li{margin:0;padding:0;font-family:' + DM + ';font-size:14px;line-height:20px;font-weight:400;color:#4B5563}',
    '#av-do5 li+li{margin-top:10px}',
    '#av-do5 li::marker{color:#0B6DFF}',
    '#av-do5 li strong{display:block;font-size:16px;line-height:20px;font-weight:700;color:#0F172A}',
    '#av-do5 .av-do5-actions{display:flex;flex-shrink:0;gap:12px;padding-top:20px}',
    '#av-do5 .av-do5-back,#av-do5 .av-do5-next{height:56px;border-radius:8px;font-family:' + DM + ';font-size:16px;line-height:20px;font-weight:400}',
    '#av-do5 .av-do5-back{flex-shrink:0;width:56px;padding:0;background:#D7EDFF;color:#0F47BE;box-shadow:inset 0 1px 2px 1px rgba(255,255,255,.25)}',
    '#av-do5 .av-do5-back:hover{background:#B9E0FF}',
    '#av-do5 .av-do5-next{flex:1 1 auto;gap:8px;padding:6px 32px;background:#0B6DFF;color:#fff;box-shadow:inset 0 1px 2px 1px rgba(255,255,255,.2)}',
    '#av-do5 .av-do5-next:hover{background:#0A59EB}',
    '#av-do5 .av-do5-next span{display:inline-flex;align-items:center;gap:8px}',
    '#av-do5 .av-do5-actions svg{width:18px;height:18px;flex-shrink:0;fill:currentColor}',
    '#av-do5[data-slide="1"] .av-do5-back,#av-do5[data-slide="3"] .av-do5-more,#av-do5:not([data-slide="3"]) .av-do5-done{display:none}',
    '@media (min-width:768px){#av-do5{padding:32px 24px}#av-do5 .av-do5-close{width:64px;height:64px}#av-do5 .av-do5-frame{height:100%;max-height:800px;margin:auto}#av-do5 .av-do5-text{padding-top:24px}#av-do5 h2{font-size:28px;line-height:36px}#av-do5 .av-do5-actions{padding-top:24px}}',
    '@media (min-width:768px) and (min-height:720px){#av-do5 ul{margin-top:16px}#av-do5 li{font-size:16px;line-height:24px}#av-do5 li strong{line-height:24px}#av-do5 li+li{margin-top:12px}}',
    // Wider than any upright phone, and tall: past this height the frame would
    // only add white space around the illustration.
    '@media (min-width:500px) and (min-height:720px){#av-do5 .av-do5-frame{max-height:800px;margin:auto}}',
    // Too short for an illustration worth looking at.
    '@media (max-height:479px){#av-do5 .av-do5-media{display:none}}',
    // A phone held sideways.
    '@media (max-height:399px){#av-do5{padding:4px 24px 12px}#av-do5 .av-do5-frame{height:calc(100svh - 16px)}#av-do5 .av-do5-logo{margin-bottom:0}#av-do5 .av-do5-text{padding-top:0}#av-do5 ul{margin-top:6px}#av-do5 li+li{margin-top:6px}#av-do5 .av-do5-actions{padding-top:12px}}'
  ].join('');

  var LOGO = '<svg viewBox="0 0 108 22" fill="#0B6DFF" role="img" aria-label="AutoVex"><path d="M39.5971 1.49805H36.2581L36.1641 2.30931C35.9147 4.52474 35.0406 5.52327 33.1375 6.1479V9.08127H34.7911V16.8829C34.7911 20.4714 36.4447 22.0006 39.6593 22.0006C40.7201 22.0006 41.6875 21.8444 42.5305 21.5949V16.9768C41.9065 17.2574 41.3136 17.3824 40.8451 17.3824C40.096 17.3824 39.5971 17.039 39.5971 16.0405V9.08127H42.6866V4.86816H39.5971V1.49805ZM26.4004 15.2597C26.4004 16.6017 25.6514 17.4129 24.4345 17.4129C23.2176 17.4129 22.5625 16.6017 22.5625 15.2597V4.86816H17.7571V16.4144C17.7571 19.8156 19.7541 21.9688 23.0309 21.9688C24.5913 21.9688 25.9021 21.4693 26.9317 20.3774H26.9939V21.7816H31.2064V4.86816H26.401V15.2597H26.4004ZM107.584 4.86816H102.56L100.5 9.98586H100.438L98.3472 4.86816H92.8232L96.7869 12.9814L92.8232 21.7816H97.9098L99.9697 16.2893H100.032L102.123 21.7816H107.552L103.621 13.2309L107.584 4.86816ZM4.69085 0L0.415527 21.7816H5.37707L5.84491 18.9416H10.6503L11.1181 21.7816H16.2358L11.8995 0H4.69085ZM6.53175 14.8541L8.24823 4.68096H8.31044L9.99581 14.8541H6.53175ZM52.6378 4.6499C47.4579 4.6499 44.0249 8.14507 44.0249 13.325C44.0249 18.5049 47.4572 22.0001 52.6378 22.0001C57.8183 22.0001 61.2195 18.536 61.2195 13.325C61.2195 8.11396 57.7872 4.6499 52.6378 4.6499ZM52.6378 17.288C50.5157 17.288 49.0182 15.6655 49.0182 13.325C49.0182 10.9845 50.4852 9.36197 52.6378 9.36197C54.7904 9.36197 56.2262 10.9534 56.2262 13.325C56.2262 15.6966 54.7593 17.288 52.6378 17.288ZM84.6261 4.68091C79.5395 4.68091 76.1072 8.05102 76.1072 13.356C76.1072 18.6609 79.5401 21.9688 85.438 21.9688C87.1856 21.9688 89.1515 21.6565 90.7741 20.9081V16.1338C89.3077 17.1635 87.435 17.6319 85.7186 17.6319C83.472 17.6319 81.7556 16.7896 81.1627 14.8547H92.0849C93.2396 8.30174 89.9006 4.68153 84.6267 4.68153L84.6261 4.68091ZM81.162 11.2656C81.6616 9.70529 82.8157 8.73786 84.501 8.73786C86.1864 8.73786 87.4344 9.61134 87.6528 11.2656H81.162ZM71.7641 0L68.8407 17.1007H68.8338L68.832 17.1119L68.7791 17.1106L65.9683 0H60.8518L65.1893 21.7816H72.398L76.6727 0H71.7641Z"/></svg>';
  // The production sprite's arrow-left-bold and arrow-right-bold.
  var ARROW_LEFT = '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M15.1406 8.49999C15.1406 8.71133 15.0567 8.91402 14.9072 9.06346C14.7578 9.2129 14.5551 9.29686 14.3438 9.29686H4.58205L8.0033 12.7174C8.153 12.8671 8.2371 13.0702 8.2371 13.2819C8.2371 13.4936 8.153 13.6967 8.0033 13.8464C7.8536 13.9961 7.65056 14.0802 7.43885 14.0802C7.22713 14.0802 7.0241 13.9961 6.87439 13.8464L2.09314 9.0651C2.01885 8.99107 1.95991 8.9031 1.91969 8.80624C1.87947 8.70938 1.85876 8.60553 1.85876 8.50065C1.85876 8.39577 1.87947 8.29192 1.91969 8.19506C1.95991 8.0982 2.01885 8.01023 2.09314 7.9362L6.87439 3.15495C6.94852 3.08082 7.03652 3.02202 7.13337 2.98191C7.23022 2.94179 7.33402 2.92114 7.43885 2.92114C7.54367 2.92114 7.64748 2.94179 7.74433 2.98191C7.84118 3.02202 7.92917 3.08082 8.0033 3.15495C8.07742 3.22907 8.13622 3.31707 8.17634 3.41392C8.21646 3.51077 8.2371 3.61457 8.2371 3.7194C8.2371 3.82423 8.21646 3.92803 8.17634 4.02488C8.13622 4.12173 8.07742 4.20973 8.0033 4.28385L4.58205 7.70311H14.3438C14.5551 7.70311 14.7578 7.78707 14.9072 7.93651C15.0567 8.08595 15.1406 8.28864 15.1406 8.49999Z"/></svg>';
  var ARROW_RIGHT = '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M14.9075 9.06381L10.1263 13.8451C9.97659 13.9948 9.77355 14.0789 9.56184 14.0789C9.35013 14.0789 9.14709 13.9948 8.99738 13.8451C8.84768 13.6954 8.76358 13.4923 8.76358 13.2806C8.76358 13.0689 8.84768 12.8659 8.99738 12.7162L12.418 9.2969H2.65625C2.44491 9.2969 2.24222 9.21294 2.09277 9.0635C1.94333 8.91406 1.85938 8.71137 1.85938 8.50002C1.85938 8.28868 1.94333 8.08599 2.09277 7.93655C2.24222 7.78711 2.44491 7.70315 2.65625 7.70315H12.418L8.99871 4.2819C8.84901 4.1322 8.76491 3.92916 8.76491 3.71745C8.76491 3.50574 8.84901 3.3027 8.99871 3.15299C9.14841 3.00329 9.35145 2.91919 9.56316 2.91919C9.77487 2.91919 9.97791 3.00329 10.1276 3.15299L14.9089 7.93424C14.9832 8.00838 15.0421 8.09646 15.0823 8.19343C15.1224 8.2904 15.143 8.39435 15.1429 8.4993C15.1428 8.60426 15.1219 8.70816 15.0815 8.80504C15.0411 8.90192 14.982 8.98986 14.9075 9.06381Z"/></svg>';

  var overlay = null;
  var slide = 1;
  var openedOn = null;
  var closedOn = null;
  var closing = false;
  var settling = null;

  // Same queue polyfill as the app's own sendVwoEvent.
  function vwoEvent(name) {
    try {
      window.VWO = window.VWO || [];
      var VWO = window.VWO;
      VWO.event = VWO.event || function () { VWO.push(['event'].concat([].slice.call(arguments))); };
      VWO.event(name, {});
    } catch (e) {}
  }

  // The card's only button is "Katso tulokset". Without it the slides could not
  // be closed, so the card then stays as production draws it. The last slide
  // uses the card's illustration too, hence the overlay check.
  function warmupCard() {
    var found = null;
    Array.prototype.forEach.call(document.querySelectorAll(WARMUP_IMAGE), function (img) {
      var card = img.closest('.rounded-xl');
      if (found || !card || card.closest('#' + ID) || !card.getClientRects().length) return;
      if (card.querySelector('button')) found = card;
    });
    return found;
  }

  // The page shows a full-page spinner while it loads, and again each time the
  // seller returns to the tab.
  function isLoading() {
    var main = document.querySelector('main');
    return !main || !!main.querySelector('.lds-ring');
  }

  function show(n) {
    slide = n;
    overlay.setAttribute('data-slide', String(n));
    overlay.setAttribute('aria-labelledby', ID + '-title-' + n);
    overlay.scrollTop = 0;
  }

  function next() {
    if (slide < SLIDES.length) show(slide + 1);
    else close('decisionOnboardingFinished');
  }

  function back() {
    if (slide === 1) return;
    show(slide - 1);
    if (slide === 1) overlay.querySelector('.av-do5-next').focus();
  }

  function onKey(e) {
    if (e.key === 'Escape') close('decisionOnboardingSkipped');
    else if (e.key === 'ArrowLeft') back();
    else if (e.key === 'ArrowRight' && slide < SLIDES.length) next();
    else if (e.key === 'Tab') keepFocus(e);
  }

  function keepFocus(e) {
    var buttons = Array.prototype.filter.call(overlay.querySelectorAll('button'), function (b) { return b.getClientRects().length; });
    var first = buttons[0];
    var last = buttons[buttons.length - 1];
    var current = document.activeElement;
    var outside = !overlay.contains(current) || current === overlay;
    if (e.shiftKey && (outside || current === first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (outside || current === last)) { e.preventDefault(); first.focus(); }
  }

  function open() {
    if (!document.getElementById(ID + '-style')) {
      var style = document.createElement('style');
      style.id = ID + '-style';
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    overlay = document.createElement('div');
    overlay.id = ID;
    overlay.tabIndex = -1;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<button type="button" class="av-do5-close" aria-label="Sulje">&times;</button>' +
      '<div class="av-do5-frame">' +
        '<div class="av-do5-logo">' + LOGO + '</div>' +
        '<div class="av-do5-slides" aria-live="polite">' + SLIDES.map(function (s, i) {
          return '<div class="av-do5-slide">' +
            '<div class="av-do5-media"><img src="' + ASSETS + s.image + '" alt=""></div>' +
            '<div class="av-do5-text"><p class="av-do5-count">' + (i + 1) + '/' + SLIDES.length + '</p><h2 id="' + ID + '-title-' + (i + 1) + '">' + s.title + '</h2>' +
            '<ul>' + s.points.map(function (p) { return '<li><strong>' + p.lead + '</strong>' + (p.text || '') + '</li>'; }).join('') + '</ul></div>' +
          '</div>';
        }).join('') + '</div>' +
        '<div class="av-do5-actions">' +
          '<button type="button" class="av-do5-back" aria-label="Takaisin">' + ARROW_LEFT + '</button>' +
          '<button type="button" class="av-do5-next">' +
            '<span class="av-do5-more"><span>Seuraava</span>' + ARROW_RIGHT + '</span>' +
            '<span class="av-do5-done">Katso tulokset</span>' +
          '</button>' +
        '</div>' +
      '</div>';
    overlay.querySelector('.av-do5-close').addEventListener('click', function () { close('decisionOnboardingSkipped'); });
    overlay.querySelector('.av-do5-back').addEventListener('click', back);
    overlay.querySelector('.av-do5-next').addEventListener('click', next);
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('av-do5-lock');
    openedOn = location.pathname;
    closing = false;
    show(1);
    document.body.appendChild(overlay);
    overlay.focus({ preventScroll: true });
    vwoEvent('decisionWarmupShown');
  }

  function remove() {
    overlay.remove();
    overlay = null;
    document.removeEventListener('keydown', onKey);
    document.documentElement.classList.remove('av-do5-lock');
  }

  function close(eventName) {
    if (closing) return;
    closing = true;
    vwoEvent(eventName);
    reveal();
  }

  // While the page reloads its data there is no card to press; sync calls this
  // again once it is back. If saving the visit then fails, production shows its
  // card again and the seller continues from there, so the slides stay closed.
  function reveal() {
    var card = warmupCard();
    if (!card) return;
    closedOn = openedOn;
    remove();
    card.querySelector('button').click();
  }

  function settle(card) {
    card.style.visibility = 'hidden';
    if (settling) return;
    settling = setTimeout(function () {
      settling = null;
      var current = warmupCard();
      if (!current) return;
      current.style.visibility = '';
      open();
    }, SETTLE_MS);
  }

  function sync() {
    var card = warmupCard();
    if (!overlay) {
      if (card && closedOn !== location.pathname) settle(card);
      return;
    }
    if (location.pathname !== openedOn) { remove(); return; }
    if (card) {
      if (closing) reveal();
      return;
    }
    // Anything but the card or the spinner means production has moved on from
    // the warm-up, so the slides go too.
    if (!isLoading()) remove();
  }

  // The page is a single-page app that mounts after load and redraws the card,
  // so sync whenever the DOM changes. Observers run before the browser paints,
  // which is what keeps the old card from showing first.
  function start() {
    sync();
    var Observer = (window.Wingify && window.Wingify._ && window.Wingify._.WandzMutationObserver) || window.MutationObserver;
    new Observer(sync).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
}());
