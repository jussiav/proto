/* Decision page survey: a mock of the Contentsquare popover survey the
 * `decision-page-survey` initiative proposes. Contentsquare draws and places
 * the real one; production code does not change.
 *
 * Host-agnostic: `decision.html` opens it as a popover, and the spec page
 * renders the same survey as live demos, so the two cannot drift apart.
 *
 *   DecisionSurvey.popover({ persist: true, bottom: 30 })  // fixed, bottom-right
 *   DecisionSurvey.popover({ mount: el, minimized: true })  // inside el, for demos
 *   DecisionSurvey.render(el, { persist: false })           // the card alone
 *   DecisionSurvey.answered()   // true once the survey was submitted
 *   DecisionSurvey.forget()     // forget the stored answers and minimized state
 *
 * The look is an approximation of Contentsquare's widget, not AutoVex UI. The
 * card's base is the Hotjar survey the success page already shows, measured
 * from a production screenshot (320px card, system font, 13px labels); the
 * popover's two states (expanded with a down caret, minimized as a bar
 * showing the first question) follow Contentsquare's own help-centre picture.
 * The accent is the colour proposed for the survey's Design > Color setting.
 * The button labels (Seuraava, Ohita, Lähetä) are Contentsquare's own Finnish
 * system text and are not confirmed.
 */
(function () {
  var KEY = 'autovex_decision_survey';
  var ACCENT = '#0B6DFF';

  var SURVEY = {
    name: 'Decision page survey',
    questions: [
      {
        id: 'rating', type: 'stars', required: true,
        title: 'Miten arvioisit palvelumme?',
        low: 'Huono', high: 'Erinomainen'
      },
      { id: 'concerns', type: 'longtext', title: 'Mietityttääkö jokin päätöksenteossa?' }
    ]
  };

  var THANKS = 'Kiitos vastauksestasi!';

  var STAR_PATH = 'M20 1.5L24.37 14.94H38.5L27.07 23.25L31.43 36.69L20 28.38L8.57 36.69L12.93 23.25L1.5 14.94H15.63Z';

  /* Hand-written because the markup is built by script: Tailwind's Play CDN
     generates utilities a tick after first paint, which would flash an
     unstyled widget. */
  var CSS = '' +
    '.cs-survey{width:320px;max-width:100%;box-sizing:border-box;padding:16px 20px 20px;background:#fff;border-radius:6px;' +
      'box-shadow:0 0 36px rgba(0,0,0,.08);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#000;text-align:left}' +
    '.cs-survey *{box-sizing:border-box}' +
    '.cs-title{margin:0;font-size:16px;line-height:20px;font-weight:400;color:#000;font-family:inherit}' +
    '.cs-stars{display:flex;margin-top:20px}' +
    '.cs-star{flex:1 1 0;height:38px;padding:0;border:0;background:none;cursor:pointer;display:flex;justify-content:center}' +
    '.cs-star svg{height:38px;width:40px;fill:#848697}' +
    '.cs-star path{stroke:#848697;stroke-width:3;stroke-linejoin:round}' +
    '.cs-star.is-on svg{fill:' + ACCENT + '}' +
    '.cs-star.is-on path{stroke:' + ACCENT + '}' +
    '.cs-star:focus-visible{outline:2px solid ' + ACCENT + ';outline-offset:2px;border-radius:4px}' +
    '.cs-scale{display:flex;justify-content:space-between;gap:12px;margin-top:17px;font-size:13px;line-height:16px;color:#464646}' +
    '.cs-text{display:block;width:100%;margin-top:16px;min-height:88px;padding:8px 10px;border:1px solid #C9CDD2;border-radius:4px;' +
      'font:inherit;font-size:14px;line-height:18px;color:#000;background:#fff;resize:vertical}' +
    '.cs-text:focus{outline:2px solid ' + ACCENT + ';outline-offset:0;border-color:transparent}' +
    '.cs-actions{display:flex;justify-content:flex-end;margin-top:18px}' +
    '.cs-actions button{height:32px;padding:0 17px;border:0;border-radius:4px;font:inherit;font-size:13px;' +
      'background:' + ACCENT + ';color:#fff;cursor:pointer}' +
    '.cs-actions button:disabled{background:#EFF1F3;color:#A9ADB0;cursor:default}' +
    '.cs-thanks{margin:0;font-size:16px;line-height:20px;text-align:center;padding:8px 0}' +
    '.cs-pop{position:fixed;right:16px;bottom:0;z-index:2147482000;width:320px;max-width:calc(100% - 32px)}' +
    '.cs-pop.cs-pop-inline{position:absolute}' +
    '.cs-pop .cs-survey{border-radius:6px 6px 0 0;box-shadow:0 0 36px rgba(0,0,0,.14)}' +
    '.cs-pop .cs-title{padding-right:28px}' +
    '.cs-pop-full{position:relative}' +
    '.cs-pop-toggle{position:absolute;top:10px;right:10px;width:28px;height:28px;padding:0;border:0;border-radius:4px;' +
      'background:none;color:#6B6F7B;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.cs-pop-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;' +
      'padding:14px 16px;border:0;border-radius:6px 6px 0 0;background:#fff;box-shadow:0 0 36px rgba(0,0,0,.14);' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:20px;' +
      'color:#000;text-align:left;cursor:pointer}' +
    '.cs-pop-bar svg,.cs-pop-toggle svg{flex-shrink:0;color:#6B6F7B}' +
    '.cs-pop-toggle:focus-visible,.cs-pop-bar:focus-visible{outline:2px solid ' + ACCENT + ';outline-offset:2px}' +
    '.cs-pop.is-min .cs-pop-full{display:none}' +
    '.cs-pop:not(.is-min) .cs-pop-min{display:none}';

  var CARET_UP = '<svg width="14" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="M1 8l6-6 6 6" fill="currentColor"/></svg>';
  var CARET_DOWN = '<svg width="14" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="currentColor"/></svg>';
  var MIN_KEY = 'autovex_decision_survey_min';

  function injectCss() {
    if (document.getElementById('cs-survey-css')) return;
    var s = document.createElement('style');
    s.id = 'cs-survey-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function store(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function isEmpty(q, a) {
    var v = a[q.id];
    return v === undefined || v === null || v === '';
  }

  function isLast(i) {
    return i === SURVEY.questions.length - 1;
  }

  function buttonLabel(i, a) {
    var q = SURVEY.questions[i];
    if (!q.required && isEmpty(q, a)) return 'Ohita';
    return isLast(i) ? 'Lähetä' : 'Seuraava';
  }

  function questionHtml(q, a, uid) {
    var h = '<p class="cs-title" id="' + uid + '-t">' + esc(q.title) + '</p>';
    if (q.type === 'stars') {
      var val = a[q.id] || 0;
      h += '<div class="cs-stars" role="radiogroup" aria-labelledby="' + uid + '-t">';
      for (var n = 1; n <= 5; n++) {
        h += '<button type="button" class="cs-star' + (n <= val ? ' is-on' : '') + '" data-star="' + n + '"' +
             ' role="radio" aria-checked="' + (n === val) + '" aria-label="' + n + ' / 5">' +
             '<svg viewBox="0 0 40 38" aria-hidden="true"><path d="' + STAR_PATH + '"/></svg></button>';
      }
      h += '</div><div class="cs-scale"><span>' + esc(q.low) + '</span><span>' + esc(q.high) + '</span></div>';
    } else if (q.type === 'longtext') {
      h += '<textarea class="cs-text" aria-labelledby="' + uid + '-t" data-text="1">' + esc(a[q.id] || '') + '</textarea>';
    }
    return h;
  }

  var _uid = 0;

  function render(el, opts) {
    opts = opts || {};
    injectCss();
    if (!el) return;
    var uid = 'cs' + (++_uid);
    var a = Object.assign({}, opts.persist ? load() : {});
    delete a.submitted;
    var i = 0;
    var done = false;

    function save(submitted) {
      if (!opts.persist) return;
      store(Object.assign({}, a, submitted ? { submitted: true } : {}));
    }

    function draw(focusSel) {
      var q = SURVEY.questions[i];
      var html = '<div class="cs-survey" role="group" aria-label="Kysely">';
      if (done) {
        html += '<p class="cs-thanks" role="status">' + esc(THANKS) + '</p>';
      } else {
        html += questionHtml(q, a, uid);
        var disabled = q.required && isEmpty(q, a);
        html += '<div class="cs-actions"><button type="button" data-next="1"' + (disabled ? ' disabled' : '') + '>' +
                esc(buttonLabel(i, a)) + '</button></div>';
      }
      html += '</div>';
      el.innerHTML = html;
      if (focusSel) {
        var f = el.querySelector(focusSel);
        if (f) {
          f.focus();
          if (f.tagName === 'TEXTAREA' && f.value) f.setSelectionRange(f.value.length, f.value.length);
        }
      }
    }

    el.onclick = function (e) {
      var star = e.target.closest('[data-star]');
      if (star) { a[SURVEY.questions[i].id] = parseInt(star.getAttribute('data-star'), 10); draw('[data-star="' + star.getAttribute('data-star') + '"]'); return; }
      var next = e.target.closest('[data-next]');
      if (next && !next.disabled) {
        save(false);
        if (isLast(i)) { done = true; save(true); if (opts.onSubmit) opts.onSubmit(a); }
        else i += 1;
        draw(done ? null : '.cs-title');
      }
    };
    el.onmouseover = function (e) {
      var star = e.target.closest('[data-star]');
      if (!star) return;
      var n = parseInt(star.getAttribute('data-star'), 10);
      el.querySelectorAll('[data-star]').forEach(function (s) {
        s.classList.toggle('is-on', parseInt(s.getAttribute('data-star'), 10) <= n);
      });
    };
    el.onmouseout = function (e) {
      if (!e.target.closest('[data-star]') || (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.cs-stars'))) return;
      var val = a[SURVEY.questions[i].id] || 0;
      el.querySelectorAll('[data-star]').forEach(function (s) {
        s.classList.toggle('is-on', parseInt(s.getAttribute('data-star'), 10) <= val);
      });
    };
    el.oninput = function (e) {
      var q = SURVEY.questions[i];
      if (e.target.matches('[data-text]')) {
        var wasEmpty = isEmpty(q, a);
        a[q.id] = e.target.value;
        if (wasEmpty !== isEmpty(q, a)) {
          var b = el.querySelector('[data-next]');
          if (b) b.textContent = buttonLabel(i, a);
        }
      }
    };

    draw(null);
  }

  /* Contentsquare opens a popover expanded on tablet and desktop and minimized
     on phones, and keeps a popover the visitor minimized minimized on later
     pages (a cookie). The minimized bar shows the first question. */
  function popover(opts) {
    opts = opts || {};
    injectCss();
    var wrap = document.createElement('div');
    wrap.className = 'cs-pop' + (opts.mount ? ' cs-pop-inline' : '');
    wrap.setAttribute('role', 'complementary');
    wrap.setAttribute('aria-label', 'Kysely');
    if (opts.bottom) wrap.style.bottom = opts.bottom + 'px';
    wrap.innerHTML =
      '<div class="cs-pop-min"><button type="button" class="cs-pop-bar" aria-expanded="false">' +
        '<span data-bar-label>' + esc(SURVEY.questions[0].title) + '</span>' + CARET_UP + '</button></div>' +
      '<div class="cs-pop-full"><div data-body></div>' +
        '<button type="button" class="cs-pop-toggle" aria-expanded="true" aria-label="Pienennä">' + CARET_DOWN + '</button></div>';
    (opts.mount || document.body).appendChild(wrap);

    function setMin(min, remember) {
      wrap.classList.toggle('is-min', min);
      if (remember && opts.persist) {
        try { localStorage.setItem(MIN_KEY, min ? '1' : '0'); } catch (e) {}
      }
    }

    var stored = null;
    if (opts.persist) {
      try { stored = localStorage.getItem(MIN_KEY); } catch (e) {}
    }
    var startMin = typeof opts.minimized === 'boolean' ? opts.minimized
      : stored !== null ? stored === '1'
      : window.matchMedia('(max-width: 767px)').matches;
    setMin(startMin, false);

    wrap.querySelector('.cs-pop-bar').onclick = function () { setMin(false, true); };
    wrap.querySelector('.cs-pop-toggle').onclick = function () { setMin(true, true); };

    render(wrap.querySelector('[data-body]'), {
      persist: opts.persist,
      onSubmit: function (a) {
        wrap.querySelector('[data-bar-label]').textContent = THANKS;
        if (opts.onSubmit) opts.onSubmit(a);
      }
    });

    return {
      el: wrap,
      setBottom: function (px) { wrap.style.bottom = (px || 0) + 'px'; },
      remove: function () { wrap.remove(); }
    };
  }

  window.DecisionSurvey = {
    SURVEY: SURVEY,
    THANKS: THANKS,
    ACCENT: ACCENT,
    render: render,
    popover: popover,
    answered: function () { return !!load().submitted; },
    answers: function () { return load(); },
    forget: function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(MIN_KEY); } catch (e) {}
    }
  };
})();
