/* C2B decision page survey: VWO variation code for the consumer decision page
 * (autovex.fi/decision/<id>). While a consumer offer card shows an accept
 * button, it puts an empty placeholder directly above the FAQ section and
 * sends a Contentsquare event. The Contentsquare survey is an Inline
 * (embedded) survey that renders inside that placeholder.
 *
 * Contentsquare settings it pairs with:
 *   Type: Inline · Position on page: #c2b-decision-page-survey
 *   Event: c2b-decision-page-survey (events override URL targeting)
 *
 * Source of truth: design-specs/decision-page-survey.html.
 */
(function () {
  var ID = 'c2b-decision-page-survey';
  var EVENT = 'c2b-decision-page-survey';
  var FAQ_TITLE = 'Usein kysytyt kysymykset';

  // The page grid puts 48px between its sections, so an empty placeholder
  // (no statistics consent, survey already answered, Contentsquare not loaded
  // yet) must take no row of its own.
  var CSS = '#' + ID + ':empty{display:none}';

  // Contentsquare's documented stub: queues the event until its tag loads,
  // which happens only after the visitor allows statistics cookies.
  window.hj = window.hj || function () { (window.hj.q = window.hj.q || []).push(arguments); };

  // The distance row ("15 km (Helsinki)") closes the footer of every consumer
  // offer card and appears nowhere else; the B2B card has none.
  function distanceRows() {
    return document.querySelectorAll('div.rounded-b-lg div.flex.text-xs.text-left.mb-4');
  }

  // An offer is open for a decision while its card shows an accept button
  // ("Hyväksy korkein tarjous", "Hyväksy alhaisempi tarjous", "Hyväksy
  // lopullinen tarjous"). Accepted, rejected and expired cards show none, and
  // the warm-up screen shows no cards at all.
  function canAccept(row) {
    var card = row.closest('.rounded-xl');
    if (!card) return false;
    return Array.prototype.some.call(card.querySelectorAll('button'), function (b) {
      return /^\s*Hyväksy/.test(b.textContent);
    });
  }

  // The decision page has no stable hooks, so the FAQ section is found by its
  // heading, as the OP banner test does.
  function faqSection() {
    var h = Array.prototype.find.call(document.querySelectorAll('section h2'), function (el) {
      return el.textContent.trim() === FAQ_TITLE;
    });
    return h ? h.closest('section') : null;
  }

  function injectCss() {
    if (document.getElementById(ID + '-style')) return;
    var style = document.createElement('style');
    style.id = ID + '-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function sync() {
    var existing = document.getElementById(ID);
    var open = Array.prototype.some.call(distanceRows(), canAccept);
    // Once the seller accepts or rejects, the OP banner takes this slot.
    if (!open) {
      if (existing) existing.remove();
      return;
    }
    var faq = faqSection();
    if (!faq || !faq.parentNode) return;
    if (existing) {
      // Moved rather than recreated, so a survey already drawn inside it stays.
      if (existing.nextElementSibling !== faq) faq.parentNode.insertBefore(existing, faq);
      return;
    }
    injectCss();
    var el = document.createElement('section');
    el.id = ID;
    el.className = 'container mx-auto';
    faq.parentNode.insertBefore(el, faq);
    // Sent after the placeholder exists: an embedded survey renders only into
    // an element that is on the page when its targeting matches.
    window.hj('event', EVENT);
  }

  // VWO re-runs variation code on in-app route changes, so an earlier
  // observer is disconnected first. The page mounts after load and re-renders
  // on every action; sync is idempotent.
  var Observer = (window.Wingify && window.Wingify._ && window.Wingify._.WandzMutationObserver) || window.MutationObserver;
  function start() {
    if (window.__c2bDecisionSurveyObserver) window.__c2bDecisionSurveyObserver.disconnect();
    sync();
    window.__c2bDecisionSurveyObserver = new Observer(sync);
    window.__c2bDecisionSurveyObserver.observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
}());
