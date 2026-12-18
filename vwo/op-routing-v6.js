/* OP routing, proto variant 6: VWO front-end test snippet. "Proto variant 6" is
 * the prototype's number; in Wingify this is the test's one variation against
 * control, whatever number it gets there. The ids (av-op-v6) and the
 * prototype's ?op-routing=v6 carry the prototype's number only.
 * The offer starts hidden. The page shows a header, "AutoVex-edut", the line
 * "Sinulla on 1 uusi etu yhteistyökumppaniltamme!" and a button, "Näytä etu",
 * with a red count; the button opens a modal, "AutoVex-edut", that holds
 * AutoVex's dashed offer card with OP's 2027 offer.
 * Two events, so interest in a perk at all and interest in this offer can
 * be read apart: opPerkOpened (the button) and opPerkOfferClicked (the button
 * to OP). Placements:
 *
 *   1. Funnel success screen (autovex.fi/tarjouspyynto…): for a seller whose
 *      email is verified, while the ad is in review or published. Directly
 *      under the cream "Katso ilmoitukseni" notice.
 *   2. Decision page (autovex.fi/decision/<id>): after the seller accepted an
 *      offer ("Onneksi olkoon!") or the offers were rejected ("Tarjoukset
 *      hylätty"). Under the "Tarvitsetko apua?" banner when it follows the
 *      offers, otherwise directly under the offers.
 *
 * The prototype's success and decision pages run this exact file.
 */
(function () {
  var ID = 'av-op-v6';
  // OP's links, one per placement; the cmpid parameter is OP's own tracking.
  var URL_SUCCESS = 'https://www.op.fi/henkiloasiakkaat/vakuutukset/ajoneuvovakuutus/autovakuutus-henkiloautolle?cmpid=.havaku.1.banner.autovex.partner.mn_tak_huom_tp_in.ha_jn_autonvakuutukset';
  var URL_DECISION = 'https://www.op.fi/henkiloasiakkaat/vakuutukset/ajoneuvovakuutus/autovakuutus-henkiloautolle?cmpid=.havaku.1.banner.autovex.partner.mn_tak_huom_tar_hy.ha_jn_autonvakuutukset';

  // The decision page hero titles of the two states, verbatim from
  // auction.auction_hero.offer_accepted.title / .offer_rejected.title.
  var DECISION_TITLES = ['Onneksi olkoon!', 'Tarjoukset hylätty'];

  var SANS = '"DM Sans",ui-sans-serif,system-ui,sans-serif';
  var CSS = [
    '#av-op-v6{display:block}',
    // The block: the line and a button laid out like the decision page offer
    // card's "Näytä vastaus" (AButton lg, 56px, the card's red count on the
    // corner), in AButton primary (blue-600, white).
    // Line and button share a row. They stack, the button full width, where
    // "yhteistyökumppaniltamme!" would no longer fit beside the button: below
    // 460px on the success page, below 620px in the decision page's card.
    '#av-op-v6 .av-perk-box{box-sizing:border-box;display:flex;align-items:center;gap:16px;width:100%;font-family:' + SANS + '}',
    // The line is body copy, in each page's own: the decision page hero's
    // text (text-base text-gray-600) and, on the success page, the cream
    // notice's (text-base font-medium text-slate-600).
    '#av-op-v6 .av-perk-text{flex:1 1 auto;min-width:0;margin:0;font-weight:400;font-size:16px;line-height:24px;color:#4B5563}',
    '#av-op-v6.av-op-success .av-perk-text{font-weight:500;color:#475569}',
    '#av-op-v6 .av-perk-btnwrap{position:relative;flex-shrink:0}',
    '#av-op-v6 .av-perk-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;height:56px;padding:0 32px;border:0;border-radius:8px;background:#0B6DFF;color:#fff;font-family:' + SANS + ';font-weight:400;font-size:16px;line-height:1.25;white-space:nowrap;cursor:pointer;box-shadow:inset 0 1px 2px 1px rgba(255,255,255,.2);transition:background-color .15s,color .15s}',
    '#av-op-v6 .av-perk-btn:hover{background:#0A59EB}',
    '#av-op-v6 .av-perk-btn:active{background:#0F47BE;color:#D7EDFF}',
    '#av-op-v6 .av-perk-btn:focus-visible{outline:2px solid #2890FF;outline-offset:2px}',
    '#av-op-v6 .av-perk-count{position:absolute;top:-4px;right:-4px;width:24px;padding:0;pointer-events:none}',
    // The offer card's red count (w-6 h-6 rounded-full text-xs bg-red-500),
    // also the modal's "1 saatavilla" pill. Instead of the card's opacity
    // pulse, a glow grows out of it and fades, so the pill stays solid.
    '.av-perk-pill{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 8px;box-sizing:border-box;border-radius:9999px;background:#EF4444;color:#fff;font-family:' + SANS + ';font-size:12px;line-height:16px;white-space:nowrap;animation:av-perk-glow 2s cubic-bezier(.4,0,.6,1) infinite}',
    '@keyframes av-perk-glow{0%{box-shadow:0 0 0 0 rgba(239,68,68,.55)}70%{box-shadow:0 0 0 8px rgba(239,68,68,0)}100%{box-shadow:0 0 0 0 rgba(239,68,68,0)}}',
    '@media (prefers-reduced-motion:reduce){.av-perk-pill{animation:none}}',
    // Success screen: the block follows the cream notice inside the 448px
    // column, framed like it (p-4, 2px border, rounded-lg) in white with a
    // blue-300 border, and its header takes the notice's own title style.
    '#av-op-v6.av-op-success{box-sizing:border-box;width:100%;margin-top:32px;padding:16px;border:2px solid #88CFFF;border-radius:8px;background:#fff}',
    '#av-op-v6 .av-perk-h-success{display:block;margin:0 0 10px;font-family:' + SANS + ';font-weight:700;font-size:20px;line-height:28px;color:#1E293B}',
    // Decision page: the header is the page's own section title (Section.vue:
    // Barlow 20px bold, blue-500 icon, blue-900 text), and the block sits in
    // the page's white card (p-5 rounded-xl, no outline), as wide as the
    // other sections.
    '#av-op-v6 .av-perk-h-section{display:flex;align-items:center;gap:10px;margin:0 0 20px;font-family:Barlow,ui-sans-serif,system-ui,sans-serif;font-weight:700;font-size:20px;line-height:28px}',
    '#av-op-v6 .av-perk-h-section svg{width:20px;height:20px;flex-shrink:0;color:#2890FF}',
    '#av-op-v6 .av-perk-h-section span{line-height:24px;color:#134195}',
    '#av-op-v6 .av-perk-wide .av-perk-box{padding:20px;border-radius:12px;background:#fff}',
    '@media (max-width:619.98px){#av-op-v6 .av-perk-wide .av-perk-box{flex-direction:column;align-items:stretch;gap:12px}#av-op-v6 .av-perk-wide .av-perk-btn{width:100%}}',
    '@media (max-width:459.98px){#av-op-v6 .av-perk-box{flex-direction:column;align-items:stretch;gap:12px}#av-op-v6 .av-perk-btn{width:100%}}',

    // The modal: Reveal's overlay, close button and body padding, a 512px
    // container and NegotiationGuidance's title row, with the red pill.
    '.av-perk-modal{position:fixed;inset:0;z-index:1000;display:none;justify-content:center;overflow-y:auto;overflow-x:hidden;padding:32px 16px;background:rgba(30,41,59,.5)}',
    '.av-perk-modal.av-perk-open{display:flex}',
    '.av-perk-panel{position:relative;align-self:flex-start;width:100%;max-width:512px;margin:0 auto;border-radius:8px;background:#fff;text-align:left}',
    '.av-perk-x{position:absolute;top:-2px;right:-2px;z-index:1;display:flex;align-items:center;justify-content:center;width:48px;height:48px;padding:16px;border:0;background:none;color:#000;font-size:24px;line-height:1;cursor:pointer}',
    '.av-perk-x:hover{color:#475569}',
    '.av-perk-x:focus-visible{outline:2px solid #2890FF;outline-offset:2px}',
    '.av-perk-body{padding:16px}',
    '.av-perk-head{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;margin-bottom:16px;padding-right:48px}',
    '.av-perk-title{margin:0;font-family:Barlow,ui-sans-serif,system-ui,sans-serif;font-weight:700;font-size:20px;line-height:27px;color:#0F172A}',
        '@media (min-width:620px){.av-perk-x{width:64px;height:64px;font-size:32px}.av-perk-head{padding-right:64px}}',
    '@media (min-width:992px){.av-perk-body{padding:48px 24px 24px}.av-perk-head{margin-top:-24px}}',

    // AutoVex's dashed offer card (from proto variant 3), inside the modal.
    '.av-perk-modal .av-op-card{box-sizing:border-box;display:flex;flex-direction:column;gap:16px;width:100%;padding:20px;background:#fff;border:2px dashed #CBD5E1;border-radius:12px;text-align:left}',
    '.av-perk-modal .av-op-head{display:flex;flex-direction:column;align-items:center;gap:10px;padding-bottom:4px;text-align:center}',
    '.av-perk-modal .av-op-intro{margin:0;font-family:' + SANS + ';font-weight:400;font-size:16px;line-height:20px;color:#000}',
    '.av-perk-modal .av-op-row{display:flex;align-items:center;justify-content:center;gap:12px}',
    '.av-perk-modal .av-op-logo{display:block;width:40px;height:40px;flex-shrink:0}',
    '.av-perk-modal .av-op-title{margin:0;font-family:Barlow,ui-sans-serif,system-ui,sans-serif;font-weight:700;font-size:24px;line-height:26px;letter-spacing:normal;color:#0F172A;text-align:left}',
    '.av-perk-modal .av-op-actions{display:flex;flex-direction:column;gap:8px}',
    '.av-perk-modal a.av-op-cta{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;height:56px;padding:0 32px;border-radius:8px;background:#EE5A00;color:#fff;font-family:' + SANS + ';font-weight:400;font-size:16px;line-height:1.25;text-align:center;text-decoration:none;box-shadow:inset 0 1px 2px 1px rgba(255,255,255,0.2);transition:opacity .15s}',
    '.av-perk-modal a.av-op-cta:hover{opacity:.94;color:#fff;text-decoration:none}',
    '.av-perk-modal a.av-op-cta:focus-visible{outline:2px solid #2890FF;outline-offset:2px}',
    '.av-perk-modal a.av-op-cta svg{width:20px;height:20px;flex-shrink:0}',
    '.av-perk-modal .av-op-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '.av-perk-modal .av-op-terms{margin:0;font-family:' + SANS + ';font-size:14px;line-height:20px;color:#475569;text-align:center}'
  ].join('');

  // OP's round logo, from op.fi's own inline SVG.
  var LOGO =
    '<svg class="av-op-logo" viewBox="0 0 50 50" role="img" aria-label="OP">' +
      '<path d="M25 0a25 25 0 1 0 0 50 25 25 0 1 0 0-50" fill="#ff6a10"/>' +
      '<path d="M27.5 44.5h-5V34.2c-1.7 1.1-3.8 1.8-6 1.8-6.1 0-11-4.9-11-11s4.9-11 11-11c2.2 0 4.3.7 6 1.8V5.5h5v10.3c1.7-1.1 3.8-1.8 6-1.8 6.1 0 11 4.9 11 11s-4.9 11-11 11c-2.2 0-4.3-.7-6-1.8zm6-25.5c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6m-17 0c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6" fill="#fff"/>' +
    '</svg>';

  // The production sprite's arrow-right.
  var ARROW = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/></svg>';

  // The production sprite's star.
  var ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>';

  var HEADER_SUCCESS = '<h2 class="av-perk-h-success">AutoVex-edut</h2>';
  var HEADER_SECTION = '<h2 class="av-perk-h-section">' + ICON + '<span>AutoVex-edut</span></h2>';

  var ROW =
    '<div class="av-perk-box">' +
      '<p class="av-perk-text">Sinulla on 1 uusi etu yhteistyökumppaniltamme!</p>' +
      '<div class="av-perk-btnwrap">' +
        '<button type="button" class="av-perk-btn" aria-haspopup="dialog">Näytä etu</button>' +
        '<span class="av-perk-count av-perk-pill" aria-hidden="true">1</span>' +
      '</div>' +
    '</div>';

  function card(url) {
    return '<div class="av-op-card">' +
      '<div class="av-op-head">' +
        '<p class="av-op-intro">Yhteistyökumppanimme tarjoaa</p>' +
        '<div class="av-op-row">' + LOGO +
          '<h3 class="av-op-title">Uudelle autollesi vakuutus&nbsp;−20&nbsp;%</h3>' +
        '</div>' +
      '</div>' +
      '<div class="av-op-actions">' +
        '<a class="av-op-cta" href="' + url + '" target="_blank" rel="noopener">' +
          '<span>Laske vakuutustarjous OP:ssa</span><span class="av-op-sr">(avautuu uuteen välilehteen)</span>' + ARROW +
        '</a>' +
        '<p class="av-op-terms">Etu koskee verkosta ostettuja uusia kaskoja ensimmäisen vakuutuskauden ajan. Vakuutuksen myöntää Pohjola Vakuutus Oy.</p>' +
      '</div>' +
    '</div>';
  }

  // Same queue polyfill as the app's own sendVwoEvent.
  function vwoEvent(name) {
    try {
      window.VWO = window.VWO || [];
      var VWO = window.VWO;
      VWO.event = VWO.event || function () { VWO.push(['event'].concat([].slice.call(arguments))); };
      VWO.event(name, {});
    } catch (e) {}
  }

  var modal = null;
  var lastTrigger = null;

  function closeModal() {
    if (!modal || !modal.classList.contains('av-perk-open')) return;
    modal.classList.remove('av-perk-open');
    document.body.style.overflow = '';
    if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus();
  }

  function openModal(trigger, url) {
    lastTrigger = trigger;
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'av-perk-modal';
      modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
      document.body.appendChild(modal);
    }
    modal.innerHTML =
      '<div class="av-perk-panel" role="dialog" aria-modal="true" aria-labelledby="' + ID + '-title">' +
        '<button type="button" class="av-perk-x" aria-label="Sulje">&times;</button>' +
        '<div class="av-perk-body">' +
          '<div class="av-perk-head">' +
            '<h2 class="av-perk-title" id="' + ID + '-title">AutoVex-edut</h2>' +
            '<span class="av-perk-pill">1 saatavilla</span>' +
          '</div>' +
          card(url) +
        '</div>' +
      '</div>';
    modal.querySelector('.av-perk-x').addEventListener('click', closeModal);
    modal.querySelector('a.av-op-cta').addEventListener('click', function () { vwoEvent('opPerkOfferClicked'); });
    modal.classList.add('av-perk-open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.av-perk-x').focus();
    vwoEvent('opPerkOpened');
  }

  function visible(el) {
    return !!el && el.getClientRects().length > 0;
  }

  // Funnel success screen. The cream notice with the link to the offers page
  // ("Katso ilmoitukseni") is drawn only for a verified seller whose ad is in
  // review (Review.vue) or published (Success.vue). The unverified, rejected
  // and photos-missing screens have no such notice.
  function successAnchor() {
    var notices = document.querySelectorAll('div.border-orange-300.rounded-lg');
    for (var i = 0; i < notices.length; i++) {
      if (visible(notices[i]) && notices[i].querySelector('a[href*="offers"]')) return notices[i];
    }
    return null;
  }

  // Decision page. The hero's own title names the state. The block goes
  // right after the offers, or after the "Tarvitsetko apua?" banner when the
  // page puts it directly after them (accepted, or every offer rejected).
  function decisionAnchor() {
    var titles = document.querySelectorAll('h2.text-3xl.font-bold.text-black');
    var hero = null;
    for (var i = 0; i < titles.length; i++) {
      if (DECISION_TITLES.indexOf(titles[i].textContent.trim()) !== -1 && visible(titles[i])) { hero = titles[i]; break; }
    }
    if (!hero) return null;
    var offers = hero.closest('section');
    if (!offers) return null;
    var next = offers.nextElementSibling;
    while (next && next.id !== ID && !visible(next)) next = next.nextElementSibling;
    if (next && next.id === ID) next = null;
    if (next && next.tagName === 'SECTION' && next.querySelector('h5')) return next;
    return offers;
  }

  function injectCss() {
    if (document.getElementById(ID + '-style')) return;
    var style = document.createElement('style');
    style.id = ID + '-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  // where: 'afterend' (after the anchor) or 'beforebegin' (before it).
  function place(anchor, where, tag, cls, inner, url) {
    var existing = document.getElementById(ID);
    if (existing && (where === 'afterend' ? existing.previousElementSibling : existing.nextElementSibling) === anchor) return;
    if (existing) existing.remove();
    injectCss();
    anchor.insertAdjacentHTML(where, '<' + tag + ' id="' + ID + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</' + tag + '>');
    var btn = document.getElementById(ID).querySelector('.av-perk-btn');
    btn.addEventListener('click', function () { openModal(btn, url); });
  }

  function remove() {
    var existing = document.getElementById(ID);
    if (existing) existing.remove();
    closeModal();
  }

  function sync() {
    // Finnish only, like the copy.
    if (/^en/i.test(document.documentElement.lang || '')) return remove();
    var anchor = successAnchor();
    if (anchor) return place(anchor, 'afterend', 'div', 'av-op-success', HEADER_SUCCESS + ROW, URL_SUCCESS);
    anchor = decisionAnchor();
    if (anchor) return place(anchor, 'afterend', 'section', '', '<div class="container mx-auto av-perk-wide">' + HEADER_SECTION + ROW + '</div>', URL_DECISION);
    remove();
  }

  // Both pages are single-page apps that mount after load and re-render on
  // every action, so sync whenever the DOM changes. sync is idempotent.
  function start() {
    sync();
    new MutationObserver(sync).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
}());
