/* Field errors the way production's ad funnel shows them
   (tenderRequestDraftForm/fields and TenderRequestDraftForm.vue, 2026-12-07 build).

   - Text and number fields (Input, NumberInput, TextArea): the field's border
     turns red-500 and its fill red-500/10, with the message under the field.
   - Dropdowns (VueSelect), the phone field (PhoneNumberInput), option groups
     (Chips) and the terms checkbox: the field itself does not change; only the
     message shows under it.
   - Messages: red-500, 14px. Text fields and groups use 16px line-height and
     6px above; dropdowns are medium weight with 21px line-height and 4px above;
     a textarea has 4px above and below; the phone field 20px line-height and
     4px above.
   - After a failed Jatka the page scrolls smoothly to the topmost field marked
     aria-invalid, centred. Production also adds a "highlight-error" outline, but
     its selector never matches an element, so nothing flashes.
   - Errors clear when the seller leaves a filled field (blur), or picks an
     option in a group, as production's fields emit clear-error. Forms outside
     the funnel (DAC7) keep them until the next submit: clearOn 'none'.
   - The gap above a message is measured from the field, so a flex or grid
     column's own gap is taken off the message's top margin.

   Usage: FieldErrors.field(box, message, opts), .select(), .group(), .check(),
   .clear(target), .scrollToFirst(). `box` is the element that draws the
   field's border; opts.input is the element to listen to (default: box). */
(function () {
  if (window.FieldErrors) return;

  var css =
    '.pf-invalid{border-color:#ef4444 !important;background-color:rgba(239,68,68,.1) !important}' +
    '.pf-invalid-border{border-color:#ef4444 !important}' +
    '.pf-error{color:#ef4444;font-size:.875rem;line-height:1rem;font-weight:400;margin:.375rem 0 0}' +
    '.pf-error--select{font-weight:500;line-height:1.3125rem;margin-top:.25rem}' +
    '.pf-error--textarea{margin:.25rem 0}' +
    '.pf-error--phone{line-height:1.25rem;margin-top:.25rem}';
  var style = document.createElement('style');
  style.setAttribute('data-field-errors', '');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var seq = 0;

  function keyOf(el) {
    if (!el.dataset.pfKey) el.dataset.pfKey = 'pf' + (++seq);
    return el.dataset.pfKey;
  }

  function message(anchor, text, kind, key, extraClass) {
    var id = 'pf-err-' + key;
    var p = document.getElementById(id);
    if (!p) {
      p = document.createElement(kind === 'group' || kind === 'check' ? 'div' : 'p');
      p.id = id;
      anchor.parentNode.insertBefore(p, anchor.nextSibling);
    }
    p.className = 'pf-error' + (kind === 'select' ? ' pf-error--select' : '') +
      (kind === 'textarea' ? ' pf-error--textarea' : '') + (extraClass ? ' ' + extraClass : '');
    p.textContent = text;
    p.style.marginTop = '';
    var parent = p.parentNode;
    var ps = parent && getComputedStyle(parent);
    if (ps && /flex|grid/.test(ps.display) && (ps.display.indexOf('grid') > -1 || /column/.test(ps.flexDirection))) {
      var gap = parseFloat(ps.rowGap) || 0;
      if (gap) p.style.marginTop = (parseFloat(getComputedStyle(p).marginTop) - gap) + 'px';
    }
    return p;
  }

  function filled(input) {
    if (!input) return false;
    if (input.type === 'checkbox') return input.checked;
    return String(input.value || '').trim() !== '';
  }

  function clear(target) {
    if (!target) return;
    var key = target.dataset && target.dataset.pfKey;
    target.classList.remove('pf-invalid', 'pf-invalid-border');
    if (target.getAttribute('aria-invalid') === 'true') target.removeAttribute('aria-invalid');
    var input = target._pfInput;
    if (input && input.getAttribute('aria-invalid') === 'true') input.removeAttribute('aria-invalid');
    if (key) {
      var p = document.getElementById('pf-err-' + key);
      if (p) p.remove();
    }
    if (target._pfOff) { target._pfOff(); target._pfOff = null; }
  }

  /* Text, number and textarea fields. opts: { input, after, borderOnly,
     noBox (message only), textarea, messageClass,
     clearOn: 'blur' (default) | 'input' | 'none' } */
  function field(box, text, opts) {
    if (!box) return null;
    opts = opts || {};
    clear(box);
    var key = keyOf(box);
    var input = opts.input || box;
    box._pfInput = input;
    if (!opts.noBox) box.classList.add(opts.borderOnly ? 'pf-invalid-border' : 'pf-invalid');
    input.setAttribute('aria-invalid', 'true');
    message(opts.after || box, text, opts.textarea ? 'textarea' : 'field', key, opts.messageClass);
    if (opts.clearOn === 'none') return box;
    var ev = opts.clearOn === 'input' ? 'input' : 'blur';
    var onEv = function () { if (filled(input)) clear(box); };
    input.addEventListener(ev, onEv);
    box._pfOff = function () { input.removeEventListener(ev, onEv); };
    return box;
  }

  /* Dropdowns: message only, the select keeps its look. */
  function select(sel, text, opts) {
    if (!sel) return null;
    opts = opts || {};
    clear(sel);
    var key = keyOf(sel);
    sel._pfInput = sel;
    sel.setAttribute('aria-invalid', 'true');
    message(opts.after || sel, text, 'select', key, opts.messageClass);
    var onEv = function () { if (filled(sel)) clear(sel); };
    sel.addEventListener('change', onEv);
    sel._pfOff = function () { sel.removeEventListener('change', onEv); };
    return sel;
  }

  /* Option groups (Chips) and checkboxes: message under the group, marked
     aria-invalid itself, as production's Chips does. Clears on a pick. */
  function group(groupEl, text, opts) {
    if (!groupEl) return null;
    opts = opts || {};
    clear(groupEl);
    var key = keyOf(groupEl);
    var p = message(opts.after || groupEl, text, opts.check ? 'check' : 'group', key, opts.messageClass);
    p.setAttribute('aria-invalid', 'true');
    var onPick = function () { clear(groupEl); };
    var evs = opts.events || ['click', 'change'];
    evs.forEach(function (e) { groupEl.addEventListener(e, onPick); });
    groupEl._pfOff = function () { evs.forEach(function (e) { groupEl.removeEventListener(e, onPick); }); };
    return p;
  }

  function check(container, text, opts) {
    opts = opts || {};
    opts.check = true;
    opts.events = ['change'];
    return group(container, text, opts);
  }

  /* TenderRequestDraftForm.vue: the topmost [aria-invalid="true"], centred. */
  function scrollToFirst() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[aria-invalid="true"]'))
      .filter(function (el) { return el.offsetParent !== null; });
    if (!els.length) return;
    var top = els.reduce(function (a, b) {
      return b.getBoundingClientRect().top < a.getBoundingClientRect().top ? b : a;
    });
    top.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  window.FieldErrors = { field: field, select: select, group: group, check: check, clear: clear, scrollToFirst: scrollToFirst };
})();
