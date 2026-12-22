/* OP routing, proto variant 8: VWO front-end test snippet. "Proto variant 8" is
 * the prototype's number, not Wingify's; the ids (av-op-v8) and the
 * prototype's ?op-routing=v8 carry the prototype's number only.
 * A dashed coupon card with OP's 2027 offer: a blue "AutoVex-etu" bar across
 * the top, the offer and an orange button straight to OP on the left, the
 * Pohjola Vakuutus logo in a square on the right. OP's disclaimer is in the
 * card, or under it where the card is narrow.
 * One event, opPerkOfferClicked (the button to OP). Placements:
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
  var ID = 'av-op-v8';
  // OP's links, one per placement; the cmpid parameter is OP's own tracking.
  var URL_SUCCESS = 'https://www.op.fi/henkiloasiakkaat/vakuutukset/ajoneuvovakuutus/autovakuutus-henkiloautolle?cmpid=.havaku.1.banner.autovex.partner.mn_tak_huom_tp_in.ha_jn_autonvakuutukset';
  var URL_DECISION = 'https://www.op.fi/henkiloasiakkaat/vakuutukset/ajoneuvovakuutus/autovakuutus-henkiloautolle?cmpid=.havaku.1.banner.autovex.partner.mn_tak_huom_tar_hy.ha_jn_autonvakuutukset';

  // The decision page hero titles of the two states, verbatim from
  // auction.auction_hero.offer_accepted.title / .offer_rejected.title.
  var DECISION_TITLES = ['Onneksi olkoon!', 'Tarjoukset hylätty'];

  var SANS = '"DM Sans",ui-sans-serif,system-ui,sans-serif';
  var CSS = [
    '#av-op-v8{display:block}',
    // The card: a dashed slate-300 edge. Its layout follows its own width
    // (container queries), since the success column is narrower at 768px than
    // at 620px.
    // text-align: production's success column centres its text.
    '#av-op-v8 .av-perk-wrap{container-type:inline-size;width:100%;text-align:left;font-family:' + SANS + '}',
    '#av-op-v8 .av-perk-box{box-sizing:border-box;width:100%;border:2px dashed #CBD5E1;border-radius:12px;background:#fff}',
    // The bar covers the dashed edge, so the coupon has a solid top.
    '#av-op-v8 .av-perk-bar{margin:-2px -2px 0;padding:6px 22px;border-radius:12px 12px 0 0;background:#0B6DFF;color:#fff;font-weight:600;font-size:14px;line-height:20px}',
    '#av-op-v8 .av-perk-row{display:flex}',
    '#av-op-v8 .av-perk-offer{box-sizing:border-box;display:flex;flex:1 1 auto;flex-direction:column;align-items:flex-start;justify-content:center;gap:16px;min-width:0;padding:20px}',
    '#av-op-v8 .av-perk-logo{box-sizing:border-box;display:flex;flex:0 0 176px;align-items:center;justify-content:center;min-height:176px;padding:16px;border-radius:0 0 10px 0;background:#F1F5F9}',
    '#av-op-v8 .av-op-logo{display:block;width:100%;height:auto}',
    '#av-op-v8 .av-op-title{margin:0;font-family:Barlow,ui-sans-serif,system-ui,sans-serif;font-weight:700;font-size:24px;line-height:28px;letter-spacing:normal;color:#0F172A}',
    // AButton primary lg (56px, 16px label) in OP's orange, with a
    // semibold label.
    '#av-op-v8 a.av-op-cta{box-sizing:border-box;display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;gap:8px;width:100%;height:56px;padding:0 12px;border-radius:8px;background:#EE5A00;color:#fff;font-family:' + SANS + ';font-weight:600;font-size:16px;line-height:1.25;white-space:nowrap;text-decoration:none;box-shadow:inset 0 1px 2px 1px rgba(255,255,255,.2);transition:opacity .15s}',
    '#av-op-v8 a.av-op-cta:hover{opacity:.94;color:#fff;text-decoration:none}',
    '#av-op-v8 a.av-op-cta:focus-visible{outline:2px solid #2890FF;outline-offset:2px}',
    '#av-op-v8 a.av-op-cta svg{width:20px;height:20px;flex-shrink:0}',
    '#av-op-v8 .av-op-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '#av-op-v8 .av-op-terms{margin:8px 0 0;font-size:12px;line-height:16px;font-weight:400;color:#475569;text-wrap:pretty}',
    // Success screen: the card fills the 448px column under the cream notice.
    '#av-op-v8.av-op-success{width:100%;margin-top:32px}',
    // The disclaimer is in the markup twice and only one copy is displayed: in
    // the card, above the button, from 520px of the card's own width, and under
    // the card below that.
    '#av-op-v8 .av-op-terms-in{display:none;margin:-8px 0 0}',
    '@container (min-width:520px){#av-op-v8 a.av-op-cta{width:auto;padding:0 32px}#av-op-v8 .av-perk-logo{flex-basis:200px}#av-op-v8 .av-op-terms-in{display:block}#av-op-v8 .av-op-terms-out{display:none}}',
    // A phone's width: smaller type and a narrower logo column. The label has
    // to stay short enough to fit beside the logo.
    '@container (max-width:419.98px){#av-op-v8 .av-perk-bar{padding:6px 18px}#av-op-v8 .av-perk-offer{padding:20px 16px}#av-op-v8 .av-perk-logo{flex-basis:128px;min-height:128px;padding:12px}#av-op-v8 .av-op-title{font-size:20px;line-height:24px}}',
    '@container (max-width:329.98px){#av-op-v8 .av-perk-logo{flex-basis:108px;padding:8px}}',
    '@container (max-width:289.98px){#av-op-v8 .av-perk-logo{flex-basis:96px}#av-op-v8 .av-perk-bar{padding:6px 14px}#av-op-v8 .av-perk-offer{padding:20px 12px}#av-op-v8 a.av-op-cta svg{display:none}}'
  ].join('');

  var TERMS = 'Etu koskee verkosta ostettuja uusia kaskoja ensimmäisen vakuutuskauden ajan. Vakuutuksen myöntää Pohjola Vakuutus Oy.';
  // Pohjola Vakuutus's own logo (brand.op.fi), stacked version.
  var LOGO =
    '<svg class="av-op-logo" viewBox="0 0 286.17 203.2" role="img" aria-label="Pohjola Vakuutus">' +
    '<path fill="#FF6A10" d="M143.09,143.2c-39.14,0-70.87-31.73-70.87-70.87s31.73-70.86,70.87-70.86s70.87,31.73,70.87,70.86 S182.22,143.2,143.09,143.2"/>' +
    '<path fill="#FFFFFF" d="M87.48,72.33c0,17.32,14.04,31.36,31.36,31.36c6.31,0,12.19-1.87,17.11-5.08v29.32h14.26V98.62 c4.92,3.21,10.79,5.08,17.11,5.08c17.32,0,31.36-14.04,31.36-31.36c0-17.32-14.04-31.36-31.36-31.36 c-6.31,0-12.19,1.87-17.11,5.08V16.73h-14.26v29.32c-4.92-3.21-10.79-5.08-17.11-5.08C101.53,40.97,87.48,55.01,87.48,72.33 M150.21,72.33c0-9.45,7.66-17.11,17.11-17.11c9.45,0,17.11,7.66,17.11,17.11c0,9.45-7.66,17.11-17.11,17.11 C157.87,89.44,150.21,81.78,150.21,72.33 M101.74,72.33c0-9.45,7.66-17.11,17.11-17.11c9.45,0,17.11,7.66,17.11,17.11 c0,9.45-7.66,17.11-17.11,17.11C109.4,89.44,101.74,81.78,101.74,72.33"/>' +
    '<path fill="#6E6E6E" d="M12.16,180.5h-7.8V193c0,0.87-0.64,1.51-1.51,1.51c-0.82,0-1.51-0.64-1.51-1.51v-30.65 c0-0.82,0.68-1.51,1.51-1.51h8.76c7.8,0,10.58,4.52,10.58,8.76v2.33C22.2,176.94,18.46,180.5,12.16,180.5z M19.19,169.64 c0-2.69-1.69-5.98-7.71-5.98H4.36v14.05h7.71c4.88,0,7.12-2.65,7.12-5.84V169.64z"/>' +
    '<path fill="#6E6E6E" d="M31.73,194.37c-6.34,0-8.85-4.2-8.85-9.31v-4.61c0-5.15,2.51-9.31,8.85-9.31s8.85,4.15,8.85,9.31v4.61 C40.58,190.17,38.07,194.37,31.73,194.37z M37.71,180.46c0-3.97-1.73-6.57-5.98-6.57c-4.29,0-5.98,2.6-5.98,6.57v4.61 c0,3.97,1.69,6.57,5.98,6.57c4.24,0,5.98-2.6,5.98-6.57V180.46z"/>' +
    '<path fill="#6E6E6E" d="M59.55,194.37c-0.78,0-1.46-0.64-1.46-1.46V179.5c0-3.38-0.91-5.56-4.84-5.56c-3.1,0-5.29,1.32-6.39,3.38 v15.6c0,0.82-0.68,1.46-1.46,1.46c-0.82,0-1.46-0.64-1.46-1.46v-30.38c0-0.82,0.64-1.46,1.46-1.46c0.78,0,1.46,0.64,1.46,1.46 v11.13c1.51-1.6,3.74-2.51,6.8-2.51c5.79,0,7.34,3.6,7.34,8.16v13.59C61.01,193.73,60.37,194.37,59.55,194.37z"/>' +
    '<path fill="#6E6E6E" d="M61.47,202.44c-0.87,0-1.32-0.64-1.32-1.32c0-0.68,0.46-1.28,1.32-1.32c2.55-0.05,3.88-1.14,3.88-5.25v-21.94 c0-0.82,0.68-1.46,1.46-1.46c0.87,0,1.46,0.64,1.46,1.46v21.85C68.26,199.84,66.03,202.44,61.47,202.44z M66.8,161.71 c1.09,0,1.96,0.87,1.96,1.96c0,1.09-0.87,1.92-1.96,1.92s-1.96-0.82-1.96-1.92C64.84,162.57,65.71,161.71,66.8,161.71z"/>' +
    '<path fill="#6E6E6E" d="M80.76,194.37c-6.34,0-8.85-4.2-8.85-9.31v-4.61c0-5.15,2.51-9.31,8.85-9.31c6.34,0,8.85,4.15,8.85,9.31v4.61 C89.61,190.17,87.1,194.37,80.76,194.37z M86.74,180.46c0-3.97-1.73-6.57-5.98-6.57c-4.29,0-5.98,2.6-5.98,6.57v4.61 c0,3.97,1.69,6.57,5.98,6.57c4.24,0,5.98-2.6,5.98-6.57V180.46z"/>' +
    '<path fill="#6E6E6E" d="M96.77,194.37c-0.55,0-1.55-0.36-2.19-0.96c-1.05-0.96-1.46-2.33-1.46-3.69v-27.19 c0-0.82,0.64-1.46,1.41-1.46c0.82,0,1.46,0.64,1.46,1.46v26.41c0,2.01,0.5,2.55,1.51,2.96c0.5,0.23,0.68,0.64,0.68,1.14 C98.18,193.91,97.59,194.37,96.77,194.37z"/>' +
    '<path fill="#6E6E6E" d="M116.79,194.37c-0.73,0-1.37-0.27-1.92-0.73c-0.5-0.46-0.87-1.14-1.09-1.82c-1.64,2.1-4.38,2.55-6.39,2.55 c-5.75,0-7.89-3.01-7.89-6.52v-0.36c0-3.56,2.28-6.43,8.12-6.43h5.75v-1.28c0-4.11-1-6.11-5.34-6.11c-1.64,0-2.74,0.23-3.65,0.59 c-1.05,0.46-1.51,0.82-2.05,0.82c-0.68,0-1.23-0.55-1.23-1.23c0-0.78,0.78-1.37,1.96-1.87c1.51-0.59,3.33-0.82,5.11-0.82 c6.43,0,8.07,3.24,8.07,8.8v8.99c0,1.96,0.32,2.55,1.32,2.96c0.5,0.23,0.73,0.64,0.73,1.14 C118.3,193.91,117.66,194.37,116.79,194.37z M113.37,183.47h-5.56c-4.33,0-5.43,2.01-5.43,4.06v0.32c0,2.1,1.09,4.06,5.34,4.06 c3.56,0,5.66-1.78,5.66-5.43V183.47z"/>' +
    '<path fill="#6E6E6E" d="M142.56,193.04c-0.36,1.05-0.91,1.46-1.69,1.46c-0.87,0-1.41-0.41-1.82-1.46 c-4.01-10.9-7.39-21.07-10.22-30.7c-0.36-1.14,0.55-1.92,1.46-1.92c0.59,0,1.19,0.36,1.41,1.14c2.55,8.67,5.61,18.11,9.26,27.92 c3.6-9.85,6.8-19.29,9.35-28.05c0.23-0.68,0.78-1,1.32-1c0.87,0,1.69,0.73,1.37,1.78C150.18,171.83,146.62,182.1,142.56,193.04z"/>' +
    '<path fill="#6E6E6E" d="M169.66,194.37c-0.73,0-1.37-0.27-1.92-0.73c-0.5-0.46-0.87-1.14-1.09-1.82c-1.64,2.1-4.38,2.55-6.39,2.55 c-5.75,0-7.89-3.01-7.89-6.52v-0.36c0-3.56,2.28-6.43,8.12-6.43h5.75v-1.28c0-4.11-1-6.11-5.34-6.11c-1.64,0-2.74,0.23-3.65,0.59 c-1.05,0.46-1.51,0.82-2.05,0.82c-0.68,0-1.23-0.55-1.23-1.23c0-0.78,0.77-1.37,1.96-1.87c1.51-0.59,3.33-0.82,5.11-0.82 c6.43,0,8.07,3.24,8.07,8.8v8.99c0,1.96,0.32,2.55,1.32,2.96c0.5,0.23,0.73,0.64,0.73,1.14 C171.16,193.91,170.52,194.37,169.66,194.37z M166.23,183.47h-5.56c-4.33,0-5.43,2.01-5.43,4.06v0.32c0,2.1,1.09,4.06,5.34,4.06 c3.56,0,5.66-1.78,5.66-5.43V183.47z"/>' +
    '<path fill="#6E6E6E" d="M188.9,194.37c-0.46,0-0.96-0.23-1.23-0.82c-2.01-3.88-4.56-7.75-7.16-11.22l-3.51,3.6v6.98 c0,0.82-0.68,1.46-1.46,1.46c-0.82,0-1.46-0.64-1.46-1.46v-30.38c0-0.82,0.64-1.46,1.46-1.46c0.78,0,1.46,0.64,1.46,1.46v19.75 l10.49-10.76c0.55-0.5,1.37-0.5,1.91,0c0.5,0.5,0.5,1.37-0.05,1.87l-6.8,6.93c2.78,3.69,5.52,7.85,7.66,12 C190.77,193.46,189.86,194.37,188.9,194.37z"/>' +
    '<path fill="#6E6E6E" d="M210.48,194.37c-0.59,0-1.6-0.36-2.19-0.96c-0.59-0.55-0.96-1.19-1.14-1.87c-1.55,1.78-3.88,2.83-7.16,2.83 c-5.75,0-7.39-3.65-7.39-8.21v-13.55c0-0.87,0.68-1.46,1.46-1.46c0.82,0,1.46,0.59,1.46,1.46v13.36c0,3.47,0.96,5.56,4.88,5.56 c3.28,0,5.34-1.41,6.39-3.6v-15.33c0-0.87,0.64-1.46,1.46-1.46c0.82,0,1.46,0.64,1.46,1.46v16.33c0,2.01,0.46,2.55,1.46,2.96 c0.5,0.23,0.77,0.64,0.77,1.14C211.94,193.91,211.25,194.37,210.48,194.37z"/>' +
    '<path fill="#6E6E6E" d="M231.96,194.37c-0.59,0-1.6-0.36-2.19-0.96c-0.59-0.55-0.96-1.19-1.14-1.87c-1.55,1.78-3.88,2.83-7.16,2.83 c-5.75,0-7.39-3.65-7.39-8.21v-13.55c0-0.87,0.68-1.46,1.46-1.46c0.82,0,1.46,0.59,1.46,1.46v13.36c0,3.47,0.96,5.56,4.88,5.56 c3.28,0,5.34-1.41,6.39-3.6v-15.33c0-0.87,0.64-1.46,1.46-1.46c0.82,0,1.46,0.64,1.46,1.46v16.33c0,2.01,0.46,2.55,1.46,2.96 c0.5,0.23,0.78,0.64,0.78,1.14C233.42,193.91,232.73,194.37,231.96,194.37z"/>' +
    '<path fill="#6E6E6E" d="M245.41,194.09h-1.14c-6.2,0-7.48-3.79-7.48-9.53v-10.54h-1.6c-0.73,0-1.32-0.59-1.32-1.32 s0.59-1.28,1.32-1.28h1.6v-5.52c0-0.82,0.64-1.46,1.46-1.46c0.82,0,1.46,0.64,1.46,1.46v5.52h4.56c0.73,0,1.32,0.55,1.32,1.28 s-0.59,1.32-1.32,1.32h-4.56v10.54c0,4.93,0.77,6.8,4.74,6.8h0.96c0.78,0,1.37,0.64,1.37,1.37 C246.78,193.5,246.19,194.09,245.41,194.09z"/>' +
    '<path fill="#6E6E6E" d="M266.07,194.37c-0.59,0-1.6-0.36-2.19-0.96c-0.59-0.55-0.96-1.19-1.14-1.87c-1.55,1.78-3.88,2.83-7.16,2.83 c-5.75,0-7.39-3.65-7.39-8.21v-13.55c0-0.87,0.68-1.46,1.46-1.46c0.82,0,1.46,0.59,1.46,1.46v13.36c0,3.47,0.96,5.56,4.88,5.56 c3.28,0,5.34-1.41,6.39-3.6v-15.33c0-0.87,0.64-1.46,1.46-1.46c0.82,0,1.46,0.64,1.46,1.46v16.33c0,2.01,0.46,2.55,1.46,2.96 c0.5,0.23,0.77,0.64,0.77,1.14C267.53,193.91,266.85,194.37,266.07,194.37z"/>' +
    '<path fill="#6E6E6E" d="M276.52,194.37c-2.83,0-4.61-0.32-6.39-1c-0.77-0.27-1-1.09-0.73-1.73c0.23-0.68,0.96-1.05,1.69-0.73 c1.51,0.55,2.92,0.87,5.47,0.87c3.83,0,5.43-1.69,5.43-4.11c0-3.15-3.24-3.38-6.48-4.06c-3.1-0.68-6.11-1.69-6.11-5.98 c0-4.11,3.15-6.48,7.48-6.48c2.37,0,3.97,0.23,5.66,0.96c0.77,0.27,1,1.09,0.73,1.78c-0.27,0.59-0.96,1-1.69,0.68 c-1.51-0.59-2.74-0.87-4.65-0.87c-3.1,0-4.74,1.6-4.74,3.83c0,2.83,2.87,3.24,5.88,3.83c3.33,0.68,6.75,1.55,6.75,6.2 C284.82,192,281.53,194.37,276.52,194.37z"/>' +
    '</svg>';

  // The production sprite's arrow-right.
  var ARROW = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/></svg>';

  function offer(url) {
    return '<div class="av-perk-wrap">' +
      '<div class="av-perk-box">' +
        '<p class="av-perk-bar">AutoVex-etu</p>' +
        '<div class="av-perk-row">' +
          '<div class="av-perk-offer">' +
            '<h2 class="av-op-title">Uudelle autollesi vakuutus&nbsp;−20&nbsp;%</h2>' +
            '<p class="av-op-terms av-op-terms-in">' + TERMS + '</p>' +
            '<a class="av-op-cta" href="' + url + '" target="_blank" rel="noopener">' +
              '<span>Tutustu OP:ssa</span><span class="av-op-sr">(avautuu uuteen välilehteen)</span>' + ARROW +
            '</a>' +
          '</div>' +
          '<div class="av-perk-logo">' + LOGO + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="av-op-terms av-op-terms-out">' + TERMS + '</p>' +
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
  function place(anchor, where, tag, cls, inner) {
    var existing = document.getElementById(ID);
    if (existing && (where === 'afterend' ? existing.previousElementSibling : existing.nextElementSibling) === anchor) return;
    if (existing) existing.remove();
    injectCss();
    anchor.insertAdjacentHTML(where, '<' + tag + ' id="' + ID + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</' + tag + '>');
    document.getElementById(ID).querySelector('a.av-op-cta').addEventListener('click', function () { vwoEvent('opPerkOfferClicked'); });
  }

  function remove() {
    var existing = document.getElementById(ID);
    if (existing) existing.remove();
  }

  function sync() {
    // Finnish only, like the copy.
    if (/^en/i.test(document.documentElement.lang || '')) return remove();
    var anchor = successAnchor();
    if (anchor) return place(anchor, 'afterend', 'div', 'av-op-success', offer(URL_SUCCESS));
    anchor = decisionAnchor();
    if (anchor) return place(anchor, 'afterend', 'section', '', '<div class="container mx-auto">' + offer(URL_DECISION) + '</div>');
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
