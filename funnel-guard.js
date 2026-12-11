/**
 * Which funnel steps a draft may open, by draft status.
 *
 * Prod decides this on mount, before any step renders. TenderRequestDraftForm
 * sends CONFIRM_PUBLISHED (or ADD_MISSING_IMAGES for `?step=add-images`), and
 * tenderFormMachine's root handlers route a published, in-review or queued
 * draft straight to its waiting/success screen. The draft save endpoint also
 * refuses those three statuses with a 422, so there is no way back into the
 * steps once an ad is submitted.
 *
 * A REJECTED draft has exactly two ways back in, and they differ:
 *
 *   store.rejection = 'other'           "Päivitä tarjouspyyntöä" — EDIT_DRAFT,
 *                                        enters at the equipment step
 *                                        (details.html). Re-submitting sends it
 *                                        back to review (ReviewRejections).
 *   store.rejection = 'missing-images'  the add-photos link, prod's own
 *                                        `?step=add-images`. Enters at the
 *                                        photos step, and Jatka there skips
 *                                        price and contact. Re-submitting
 *                                        publishes without review
 *                                        (DoNotReviewAdQualityRejections),
 *                                        using the asking price the advisor
 *                                        set in the call.
 *
 * `store.rejection` is the draft's status while it is rejected, not a UI flag:
 * it is cleared by whichever step re-submits the draft.
 *
 * It also records `store.funnelPosition`, the step the seller is on.
 *
 * Entry params:
 *   ?step=add-images  prod's param, verbatim
 *   ?edit=rejected    proto-only. Prod fires EDIT_DRAFT in-page; the proto
 *                     crosses a page boundary, so the event travels as a param.
 *   ?edit=review      prod's seller edit before review (prod: ?edit=1&from=
 *                     offers|waiting), with ?return= the page to go back to.
 *                     Sets store.reviewEdit.
 *
 * The guard only runs in test mode (`?mode=test`, what user tests use), and is
 * skipped even there when the URL carries `?scenario=` (a tester forcing a
 * state), `?plate=` (the front page starting a new draft) or `?mode=mobile`
 * (the photo-upload frame opened from a QR code).
 *
 * Load in <head>, after proto-mock.js, so seeding has happened and the redirect
 * fires before the step paints.
 */
(function () {
  var KEY = 'autovex_funnel';
  var ADVISOR_ASKING_PRICE = '12000';

  function getStore() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  function setStore(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }

  /* Same rule success.html applies: prod's publish step refuses an ad below the
     minimum, which leaves the draft `open` and the funnel editable. */
  function photosComplete(s) {
    var ph = s.photos || {};
    var total = Object.keys(ph).reduce(function (n, k) { return n + (ph[k] ? ph[k].length : 0); }, 0);
    return total >= 5;
  }

  /* Prod's seller edit before review: an ad in review, or queued until the
     seller verifies their email, opened from "Muokkaa tietoja" walks the
     funnel from the equipment step (START_SELLER_EDIT). */
  function activeReviewEdit(s) {
    return s.reviewEdit || null;
  }

  /* A first publish refused for its photos leaves the draft open, so its rule
     is the publish step's own (photo-rules.js), service book included. */
  function publishable(s) {
    return window.PhotoRules ? window.PhotoRules.publishable(s) : photosComplete(s);
  }

  function isSubmitted(s) {
    return !s.rejection && !activeReviewEdit(s) && !s.publishBlocked && !!s.successVisited && publishable(s);
  }

  /* Ends the edit (prod's sellerEditEnded): the draft keeps its status, and the
     seller goes back to the view they started from, where a toast greets them.
     If an advisor booked the ad meanwhile (`store.reviewBooked`), prod refuses
     the next save with a 409 and the toast says why. */
  function finishReviewEdit(s) {
    var back = (s.reviewEdit && s.reviewEdit.returnTo) || 'offers.html';
    delete s.reviewEdit;
    if (s.reviewBooked) {
      s.pendingToast = 'booked';
      /* The return URL was taken when the edit began; a ?booked=0 in it would
         undo the booking on arrival (proto-mock.js). */
      back = back.replace(/([?&])booked=0\b/, '$1booked=1');
    } else {
      s.pendingToast = 'saved';
    }
    return back;
  }

  /* Re-submitting a rejected draft either publishes it, which ends the
     rejection, or is refused for too few photos, which leaves it rejected and
     parks the funnel on the publish step's "Lisää vielä kuvat autostasi"
     screen. prod persists that screen with the form state, so a reload shows it
     again; `publishRefused` stands in for that. */
  function recordPublishAttempt(s) {
    var ok = window.PhotoRules ? window.PhotoRules.attemptPublish(s) : photosComplete(s);
    if (ok) {
      delete s.rejection;
      delete s.publishRefused;
    } else {
      s.publishRefused = true;
    }
    return s;
  }

  window.FunnelGuard = {
    rejection: function (s) { return (s || getStore()).rejection || null; },
    photosComplete: photosComplete,
    publishable: publishable,
    isSubmitted: isSubmitted,
    recordPublishAttempt: recordPublishAttempt,
    reviewEdit: function (s) { return activeReviewEdit(s || getStore()); },
    finishReviewEdit: finishReviewEdit
  };

  var params = new URLSearchParams(window.location.search);
  var entry = params.get('step') === 'add-images' ? 'missing-images'
            : params.get('edit') === 'rejected'   ? 'other'
            : null;
  var reviewEntry = params.get('edit') === 'review';

  var store = getStore();
  if (reviewEntry) {
    store.reviewEdit = { returnTo: params.get('return') || 'offers.html' };
    setStore(store);
  }
  if (entry || reviewEntry) {
    if (entry) {
      store.rejection = entry;
      delete store.publishRefused;
      setStore(store);
    }
    params.delete('step');
    params.delete('edit');
    params.delete('return');
    var qs = params.toString();
    history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
  }

  /* An ad-quality rejection makes the draft unreviewable, so publishing it
     requires an asking price. Prod's review screen will not accept or reject a
     consumer ad until the pricing tool saves, and that tool's asking price is
     required, so a draft rejected in a call always has one. The proto has no
     advisor, so it stands in for that value however the rejection was set. */
  if (store.rejection === 'missing-images' && !store.askingPrice) {
    store.askingPrice = ADVISOR_ASKING_PRICE;
    setStore(store);
  }

  /* A booking that lands mid-edit is noticed on the seller's next Jatka: the
     step they arrive at is where the next save would go. In production that
     save is refused, so the answer on the step they just left would be lost;
     the prototype has already stored it. */
  if (activeReviewEdit(store) && store.reviewBooked) {
    var back = finishReviewEdit(store);
    setStore(store);
    window.location.replace(back);
    return;
  }

  /* The prototype bar's Events popover (Review section) sets store.reviewBooked. */

  /* The lock applies in test mode only. It reproduces what a seller meets, and
     a participant runs with ?mode=test; in dev mode the prototype bar's Go to
     and Seed car are tooling, and a seeded car is a submitted draft, so the
     lock would bounce every Go to off the funnel. */
  var bypass = params.has('scenario') || params.has('plate') || params.get('mode') === 'mobile' ||
    window.protoMode !== 'test';
  if (!bypass && isSubmitted(store)) {
    window.location.replace('success.html');
    return;
  }

  /* prod saves the funnel's position on every step change and resumes it when
     the draft's link is opened without a step (FormStateController). The
     offers page's "Muokkaa tietoja" on an open draft reads this. */
  if (params.get('mode') !== 'mobile') {
    store.funnelPosition = window.location.pathname.split('/').pop() || 'details.html';
    setStore(store);
  }
})();
