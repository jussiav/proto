/* Decision page survey: a stand-in for the Contentsquare Inline survey that
 * runs in production. Contentsquare draws the real one inside the
 * placeholder VWO campaign #124 inserts (vwo/c2b-decision-page-survey.js);
 * the prototype has no Contentsquare, so decision.html draws this mock there
 * instead, and the spec page renders the same card as its live demo.
 *
 *   DecisionSurvey.render(el, { persist: true })  // the card, inside el
 *   DecisionSurvey.answered()   // true once the survey was submitted
 *   DecisionSurvey.answers()    // what was submitted
 *   DecisionSurvey.forget()     // forget the stored answer
 *
 * The look approximates Contentsquare's widget, not AutoVex UI: a ~344px card
 * centred in the column, system font, accent #0B6DFF (the survey's Design >
 * Color), measured from the staging test on 2026-12-01. "Ohita" and
 * "Seuraava" are Contentsquare's Finnish system text, as its editor previews
 * them for a single optional question.
 */
(function () {
  var KEY = 'autovex_decision_survey';
  var ACCENT = '#0B6DFF';

  var SURVEY = {
    name: 'C2B decision page survey',
    questions: [
      { id: 'concerns', type: 'longtext', title: 'Anna palautetta: Mietityttääkö jokin päätöksenteossa?' }
    ]
  };

  var THANKS = 'Kiitos vastauksestasi!';

  /* Hand-written because the markup is built by script: Tailwind's Play CDN
     generates utilities a tick after first paint, which would flash an
     unstyled widget. */
  var CSS = '' +
    '.cs-inline{display:flex;justify-content:center;padding:24px 0}' +
    '.cs-survey{width:344px;max-width:100%;box-sizing:border-box;padding:20px;background:#fff;border-radius:6px;' +
      'box-shadow:0 0 36px rgba(0,0,0,.08);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#000;text-align:left}' +
    '.cs-survey *{box-sizing:border-box}' +
    '.cs-title{margin:0;font-size:16px;line-height:20px;font-weight:400;color:#000;font-family:inherit}' +
    '.cs-text{display:block;width:100%;margin-top:16px;min-height:88px;padding:8px 10px;border:1px solid #C9CDD2;border-radius:4px;' +
      'font:inherit;font-size:14px;line-height:18px;color:#000;background:#fff;resize:vertical}' +
    '.cs-text:focus{outline:2px solid ' + ACCENT + ';outline-offset:0;border-color:transparent}' +
    '.cs-actions{display:flex;justify-content:flex-end;align-items:center;gap:16px;margin-top:18px}' +
    '.cs-skip{padding:0;border:0;background:none;font:inherit;font-size:13px;color:#000;text-decoration:underline;cursor:pointer}' +
    '.cs-next{height:32px;padding:0 17px;border:0;border-radius:4px;font:inherit;font-size:13px;background:' + ACCENT + ';color:#fff;cursor:pointer}' +
    '.cs-next:disabled{background:#EFF1F3;color:#A9ADB0;cursor:default}' +
    '.cs-skip:focus-visible,.cs-next:focus-visible{outline:2px solid ' + ACCENT + ';outline-offset:2px}' +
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
  function store(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var _uid = 0;

  function render(el, opts) {
    opts = opts || {};
    injectCss();
    if (!el) return;
    var uid = 'cs' + (++_uid);
    var q = SURVEY.questions[0];
    var value = '';

    function draw(state) {
      var html = '<div class="cs-inline"><div class="cs-survey" role="group" aria-label="Kysely">';
      if (state === 'done') {
        html += '<p class="cs-thanks" role="status">' + esc(THANKS) + '</p>';
      } else {
        html += '<p class="cs-title" id="' + uid + '-t">' + esc(q.title) + '</p>' +
          '<textarea class="cs-text" aria-labelledby="' + uid + '-t" data-text="1"></textarea>' +
          '<div class="cs-actions"><button type="button" class="cs-skip" data-skip="1">Ohita</button>' +
          '<button type="button" class="cs-next" data-next="1" disabled>Seuraava</button></div>';
      }
      el.innerHTML = html + '</div></div>';
    }

    el.oninput = function (e) {
      if (!e.target.matches('[data-text]')) return;
      value = e.target.value;
      var b = el.querySelector('[data-next]');
      if (b) b.disabled = !value.trim();
    };
    el.onclick = function (e) {
      if (e.target.closest('[data-skip]')) {
        // Skipping is not a response, so frequency "Once per response" shows it again next session.
        el.innerHTML = '';
        return;
      }
      var next = e.target.closest('[data-next]');
      if (next && !next.disabled) {
        var a = {};
        a[q.id] = value;
        if (opts.persist) store(Object.assign({ submitted: true }, a));
        if (opts.onSubmit) opts.onSubmit(a);
        draw('done');
      }
    };

    draw('ask');
  }

  window.DecisionSurvey = {
    SURVEY: SURVEY,
    THANKS: THANKS,
    ACCENT: ACCENT,
    render: render,
    answered: function () { return !!load().submitted; },
    answers: function () { return load(); },
    forget: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();
