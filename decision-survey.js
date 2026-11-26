/* Decision page survey: a mock of the Contentsquare embedded survey the
 * `decision-page-survey` initiative proposes. Contentsquare draws the real
 * one; production only adds the empty anchor it is embedded into.
 *
 * Host-agnostic: `decision.html` renders it into its anchor, and the spec page
 * renders the same surveys as live demos, so the two cannot drift apart.
 *
 *   DecisionSurvey.render(el, { survey: 'open' | 'accepted', persist: true })
 *   DecisionSurvey.answered('open')   // true once that survey was submitted
 *   DecisionSurvey.forget()           // forget every stored answer
 *
 * The look is an approximation of Contentsquare's widget, not AutoVex UI. Its
 * base is the Hotjar survey the success page already shows, which was measured
 * from a production screenshot (320px card, system font, 13px labels). The
 * accent is the colour proposed for the survey's Design > Color setting. The
 * button labels (Seuraava, Ohita, Lähetä) are Contentsquare's own Finnish
 * system text and are not confirmed.
 */
(function () {
  var KEY = 'autovex_decision_survey';
  var ACCENT = '#0B6DFF';

  var RATING = {
    id: 'rating', type: 'stars', required: true,
    title: 'Miten arvioisit palveluamme?',
    low: 'Huono', high: 'Erinomainen'
  };

  var SURVEYS = {
    open: {
      name: 'Survey A: offers still open',
      questions: [
        RATING,
        {
          id: 'concerns', type: 'checkbox',
          title: 'Mietityttääkö jokin päätöksenteossa?',
          options: [
            'Tarjouksen suuruus',
            'Vastaavien autojen hinnat',
            'Toinen saamani tarjous',
            'Autoliike ostajana',
            'Auton luovutus ja aikataulu',
            'Maksun ajankohta',
            'Uuden auton hankinta',
            'Jokin muu',
            'Ei mikään erityinen'
          ],
          comment: 'Jokin muu'
        },
        { id: 'comment', type: 'longtext', title: 'Haluatko kertoa meille vielä jotain?' }
      ]
    },
    accepted: {
      name: 'Survey B: offer accepted',
      questions: [
        RATING,
        {
          id: 'next', type: 'radio',
          title: 'Onko sinulle selvää, mitä seuraavaksi tapahtuu?',
          options: ['Kyllä', 'Osittain', 'Ei'],
          endIf: ['Kyllä']
        },
        { id: 'want', type: 'longtext', title: 'Mitä haluaisit tietää?' }
      ]
    }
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
    '.cs-options{display:flex;flex-direction:column;gap:10px;margin-top:16px}' +
    '.cs-option{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:18px;color:#1f1f1f;cursor:pointer}' +
    '.cs-option input{margin:1px 0 0;width:16px;height:16px;flex-shrink:0;accent-color:' + ACCENT + ';cursor:pointer}' +
    '.cs-comment,.cs-text{display:block;width:100%;margin-top:8px;padding:8px 10px;border:1px solid #C9CDD2;border-radius:4px;' +
      'font:inherit;font-size:14px;line-height:18px;color:#000;background:#fff;resize:vertical}' +
    '.cs-text{margin-top:16px;min-height:88px}' +
    '.cs-comment:focus,.cs-text:focus{outline:2px solid ' + ACCENT + ';outline-offset:0;border-color:transparent}' +
    '.cs-actions{display:flex;justify-content:flex-end;margin-top:18px}' +
    '.cs-actions button{height:32px;padding:0 17px;border:0;border-radius:4px;font:inherit;font-size:13px;' +
      'background:' + ACCENT + ';color:#fff;cursor:pointer}' +
    '.cs-actions button:disabled{background:#EFF1F3;color:#A9ADB0;cursor:default}' +
    '.cs-thanks{margin:0;font-size:16px;line-height:20px;text-align:center;padding:8px 0}';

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
  function store(all) {
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function isEmpty(q, a) {
    var v = a[q.id];
    if (q.type === 'checkbox') return !v || !v.length;
    return v === undefined || v === null || v === '';
  }

  function nextIndex(survey, i, a) {
    var q = survey.questions[i];
    if (q.endIf && q.endIf.indexOf(a[q.id]) !== -1) return -1;
    return i + 1 < survey.questions.length ? i + 1 : -1;
  }

  function buttonLabel(survey, i, a) {
    var q = survey.questions[i];
    if (!q.required && isEmpty(q, a)) return 'Ohita';
    return nextIndex(survey, i, a) === -1 ? 'Lähetä' : 'Seuraava';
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
    } else if (q.type === 'checkbox' || q.type === 'radio') {
      var picked = a[q.id];
      h += '<div class="cs-options" role="group" aria-labelledby="' + uid + '-t">';
      q.options.forEach(function (o, k) {
        var on = q.type === 'checkbox' ? (picked || []).indexOf(o) !== -1 : picked === o;
        h += '<label class="cs-option"><input type="' + q.type + '" name="' + uid + '-' + q.id + '" value="' + esc(o) + '"' +
             (on ? ' checked' : '') + ' data-opt="' + k + '"><span>' + esc(o) + '</span></label>';
        if (q.comment === o && on) {
          h += '<input type="text" class="cs-comment" data-comment="1" aria-label="' + esc(o) + '" value="' + esc(a[q.id + '_comment'] || '') + '">';
        }
      });
      h += '</div>';
    } else if (q.type === 'longtext') {
      h += '<textarea class="cs-text" aria-labelledby="' + uid + '-t" data-text="1">' + esc(a[q.id] || '') + '</textarea>';
    }
    return h;
  }

  var _uid = 0;

  function render(el, opts) {
    injectCss();
    var survey = SURVEYS[opts.survey];
    if (!el || !survey) return;
    var uid = 'cs' + (++_uid);
    var all = opts.persist ? load() : {};
    var a = Object.assign({}, all[opts.survey] || {});
    delete a.submitted;
    var i = 0;
    var done = false;

    function save(submitted) {
      if (!opts.persist) return;
      var cur = load();
      cur[opts.survey] = Object.assign({}, a, submitted ? { submitted: true } : {});
      store(cur);
    }

    function draw(focusSel) {
      var q = survey.questions[i];
      var html = '<div class="cs-survey" role="group" aria-label="Kysely">';
      if (done) {
        html += '<p class="cs-thanks" role="status">' + esc(THANKS) + '</p>';
      } else {
        html += questionHtml(q, a, uid);
        var disabled = q.required && isEmpty(q, a);
        html += '<div class="cs-actions"><button type="button" data-next="1"' + (disabled ? ' disabled' : '') + '>' +
                esc(buttonLabel(survey, i, a)) + '</button></div>';
      }
      html += '</div>';
      el.innerHTML = html;
      if (focusSel) {
        var f = el.querySelector(focusSel);
        if (f) {
          f.focus();
          if ((f.type === 'text' || f.tagName === 'TEXTAREA') && f.value) f.setSelectionRange(f.value.length, f.value.length);
        }
      }
    }

    el.onclick = function (e) {
      var star = e.target.closest('[data-star]');
      if (star) { a[survey.questions[i].id] = parseInt(star.getAttribute('data-star'), 10); draw('[data-star="' + star.getAttribute('data-star') + '"]'); return; }
      var next = e.target.closest('[data-next]');
      if (next && !next.disabled) {
        save(false);
        var n = nextIndex(survey, i, a);
        if (n === -1) { done = true; save(true); if (opts.onSubmit) opts.onSubmit(a); }
        else i = n;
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
      var val = a[survey.questions[i].id] || 0;
      el.querySelectorAll('[data-star]').forEach(function (s) {
        s.classList.toggle('is-on', parseInt(s.getAttribute('data-star'), 10) <= val);
      });
    };
    el.onchange = function (e) {
      var q = survey.questions[i];
      var inp = e.target;
      if (inp.matches('input[type="checkbox"]')) {
        var list = (a[q.id] || []).slice();
        var v = inp.value, at = list.indexOf(v);
        if (inp.checked && at === -1) list.push(v);
        if (!inp.checked && at !== -1) list.splice(at, 1);
        a[q.id] = list;
        draw('input[data-opt="' + inp.getAttribute('data-opt') + '"]');
      } else if (inp.matches('input[type="radio"]')) {
        a[q.id] = inp.value;
        draw('input[data-opt="' + inp.getAttribute('data-opt') + '"]');
      }
    };
    el.oninput = function (e) {
      var q = survey.questions[i];
      if (e.target.matches('[data-comment]')) a[q.id + '_comment'] = e.target.value;
      if (e.target.matches('[data-text]')) {
        var wasEmpty = isEmpty(q, a);
        a[q.id] = e.target.value;
        if (wasEmpty !== isEmpty(q, a)) {
          var b = el.querySelector('[data-next]');
          if (b) b.textContent = buttonLabel(survey, i, a);
        }
      }
    };

    draw(null);
  }

  window.DecisionSurvey = {
    SURVEYS: SURVEYS,
    THANKS: THANKS,
    ACCENT: ACCENT,
    render: render,
    answered: function (name) { return !!(load()[name] || {}).submitted; },
    answers: function () { return load(); },
    forget: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
})();
