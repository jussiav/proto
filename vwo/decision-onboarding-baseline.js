/* Decision onboarding, baseline: VWO code for the comparison group. Changes
 * nothing on the page; counts the sellers who meet the first-visit warm-up
 * card, with the same rule as the slides, so both groups are read from the same
 * sellers.
 *
 * Source of truth: design-specs/decision-onboarding.html#build.
 */
(function () {
  if (window.avDecisionOnboarding) return;
  window.avDecisionOnboarding = true;

  // Production draws the card for a moment to sellers whose offers have expired
  // too, so it counts only once it has stayed this long. Same wait as the slides.
  var SETTLE_MS = 400;
  var countedOn = null;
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

  function hasWarmupCard() {
    var img = document.querySelector('img[src*="excellent_auction"]');
    var card = img && img.closest('.rounded-xl');
    return !!card && !!card.querySelector('button');
  }

  function sync() {
    if (settling || countedOn === location.pathname || !hasWarmupCard()) return;
    settling = setTimeout(function () {
      settling = null;
      if (!hasWarmupCard()) return;
      countedOn = location.pathname;
      vwoEvent('decisionWarmupShown');
    }, SETTLE_MS);
  }

  function start() {
    sync();
    var Observer = (window.Wingify && window.Wingify._ && window.Wingify._.WandzMutationObserver) || window.MutationObserver;
    new Observer(sync).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
}());
