(function () {
  var D = window.DM;
  var panel = document.getElementById('panel');

  function renderSide(side) {
    var s = D.sides[side];
    var items = s.steps.map(function (st, i) {
      return '<li style="animation-delay:' + (i * 60) + 'ms">' +
        '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div><h3>' + st.h + '</h3><p>' + st.p + '</p></div></li>';
    }).join('');
    panel.innerHTML = '<ol class="steps">' + items + '</ol>' +
      '<p class="panel-note">' + s.note + '</p>';
  }

  Array.prototype.forEach.call(document.querySelectorAll('.switch-btn'), function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.switch-btn').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderSide(btn.dataset.side);
    });
  });
  renderSide('founder');

  // weights
  var wl = document.getElementById('weights');
  wl.innerHTML = D.weights.map(function (w) {
    return '<li><div class="wtop"><h3>' + w.h + '</h3><span class="pct">' + w.pct + '%</span></div>' +
      '<p>' + w.p + '</p><div class="bar"><i data-pct="' + w.pct + '"></i></div></li>';
  }).join('');

  // spec
  document.getElementById('spec').innerHTML = D.spec.map(function (s) {
    return '<div class="spec-item"><h3>' + s.h + '</h3><p>' + s.p + '</p><span class="tag">' + s.tag + '</span></div>';
  }).join('');

  // demo reasons
  document.getElementById('reasons').innerHTML = D.reasons.map(function (r) {
    return '<li>' + r + '</li>';
  }).join('');

  // animations on scroll
  function fillBars() {
    document.querySelectorAll('.bar i').forEach(function (i) {
      i.style.width = (Number(i.dataset.pct) / 35 * 100) + '%';
    });
  }
  function runScore() {
    var target = D.demoScore;
    document.getElementById('meterFill').style.width = target + '%';
    var el = document.getElementById('scoreNum');
    var n = 0;
    var tick = setInterval(function () {
      n += Math.max(1, Math.round((target - n) / 6));
      if (n >= target) { n = target; clearInterval(tick); }
      el.textContent = n;
    }, 28);
  }

  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || seen[e.target.id]) return;
        seen[e.target.id] = true;
        if (e.target.id === 'weights') fillBars();
        if (e.target.id === 'demo') runScore();
      });
    }, { threshold: 0.25 });
    io.observe(wl);
    io.observe(document.getElementById('demo'));
  } else {
    fillBars(); runScore();
  }
})();
