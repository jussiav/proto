/**
 * Which photos the publish step accepts, per arm of the Mandatory service book
 * photos initiative (registry slug `mandatory-service-book-photos`).
 *
 *   control  prod: at least 5 photos in total (validation.custom.images.min)
 *   v1       the same rule, and the minimum is stated on the photos step and
 *            in "Ohita kuvien lisäys?" (planned for every seller before the test)
 *   v2       v1, plus: a seller whose service book is on paper, or both paper
 *            and digital, needs at least 1 photo in the Huoltokirja section
 *
 * The service book rule applies at a first publish and when a seller edit
 * before review saves the photos step. A rejected draft's re-publish keeps
 * prod's rule: the test leaves the advisor-rejection path as it is.
 *
 * Load in <head> after proto-mode.js and before funnel-guard.js, which reads it
 * as it loads.
 */
(function () {
  var SLUG = 'mandatory-service-book-photos';
  var MIN = 5;

  var MSG = {
    min:         'Lisää vähintään 5 kuvaa',
    service:     'Lisää kuvat huoltokirjasta',
    minAndService: 'Lisää vähintään 5 kuvaa, mukaan lukien huoltokirja'
  };

  function arm() {
    return window.protoVariant ? window.protoVariant(SLUG, 'control') : 'control';
  }

  /* The services step clears the book type when Huoltohistoria is "Ei
     tiedossa", and "En tiedä" stores 'unknown', so both stay out. */
  function eligible(s) {
    var type = ((s || {}).services || {}).bookType;
    return type === 'paper' || type === 'both';
  }

  function counts(s) {
    var ph = (s || {}).photos || {};
    var total = Object.keys(ph).reduce(function (n, k) { return n + (ph[k] ? ph[k].length : 0); }, 0);
    return { total: total, service: (ph.huoltokirja || []).length };
  }

  function serviceBookRequired(s) {
    return arm() === 'v2' && eligible(s) && !(s || {}).rejection;
  }

  function missing(s) {
    var c = counts(s);
    return {
      photos: c.total < MIN,
      serviceBook: serviceBookRequired(s) && c.service < 1
    };
  }

  function publishable(s) {
    var m = missing(s);
    return !m.photos && !m.serviceBook;
  }

  /* The publish endpoint's 422 message: prod's toast shows it as is
     (tenderDraftRepository's handleNotFoundException). One combined message,
     so the toast never reads "… (ja 1 muuta virhettä)". */
  function message(m) {
    if (m.photos && m.serviceBook) return MSG.minAndService;
    if (m.serviceBook) return MSG.service;
    return MSG.min;
  }

  /* A publish attempt: refused drafts carry the toast to the publish step's
     refusal screen, which shows it once. `publishBlocked` keeps the draft
     open until the next attempt succeeds: adding the missing photo does not
     publish it, the seller re-submits through price and contact, as prod's
     funnel routes them (funnel-guard.js reads it). */
  function attemptPublish(s) {
    if (publishable(s)) { delete s.publishToast; delete s.publishBlocked; return true; }
    s.publishToast = message(missing(s));
    s.publishBlocked = true;
    return false;
  }

  window.PhotoRules = {
    MIN: MIN,
    arm: arm,
    statesMinimum: function () { return arm() !== 'control'; },
    eligible: eligible,
    serviceBookRequired: serviceBookRequired,
    counts: counts,
    missing: missing,
    publishable: publishable,
    message: message,
    attemptPublish: attemptPublish
  };
})();
