/* NutriPlan — الحساب والاقتراح */
(function () {
  'use strict';

  var MEALS = window.MEALS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return new Intl.NumberFormat('en-US').format(Math.round(n)); };

  var SLOTS = [
    { key: 'breakfast', label: 'الفطور', share: 0.25 },
    { key: 'lunch', label: 'الغداء', share: 0.35 },
    { key: 'dinner', label: 'العشاء', share: 0.30 },
    { key: 'snack', label: 'حلى / سناك', share: 0.10 }
  ];

  var state = {
    sex: 'male', age: 25, height: 175, weight: 75, activity: 1.55, goal: 'maintain'
  };
  var result = null;
  var plan = null;

  /* ---------- persisted profile ---------- */
  function loadProfile() {
    try {
      var raw = localStorage.getItem('nutriplan.profile.v2');
      if (!raw) return;
      var p = JSON.parse(raw);
      ['sex', 'age', 'height', 'weight', 'activity', 'goal'].forEach(function (k) {
        if (p[k] !== undefined && p[k] !== null && p[k] !== '') state[k] = p[k];
      });
      state.age = +state.age; state.height = +state.height; state.weight = +state.weight; state.activity = +state.activity;
    } catch (e) { /* ignore */ }
  }
  function saveProfile() {
    try { localStorage.setItem('nutriplan.profile.v2', JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  /* ---------- math ---------- */
  function bmrOf(s) {
    var base = 10 * s.weight + 6.25 * s.height - 5 * s.age;
    return base + (s.sex === 'male' ? 5 : -161);
  }
  function bmiCategory(bmi) {
    if (bmi < 18.5) return { label: 'نقص في الوزن', tone: 'warn' };
    if (bmi < 25) return { label: 'وزن صحي', tone: 'good' };
    if (bmi < 30) return { label: 'زيادة في الوزن', tone: 'warn' };
    return { label: 'سمنة', tone: 'bad' };
  }
  function compute(s) {
    var bmr = bmrOf(s);
    var tdee = bmr * s.activity;
    var target = tdee;
    if (s.goal === 'lose') target = tdee * 0.8;
    if (s.goal === 'gain') target = tdee * 1.15;
    var floor = s.sex === 'male' ? 1500 : 1200;
    var floored = target < floor;
    if (floored) target = floor;
    var bmi = s.weight / Math.pow(s.height / 100, 2);
    var pPerKg = s.goal === 'lose' ? 1.8 : (s.goal === 'gain' ? 1.8 : 1.6);
    var protein = Math.min(s.weight * pPerKg, (target * 0.35) / 4);
    var fat = (target * 0.27) / 9;
    var carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);
    return {
      bmr: bmr, tdee: tdee, target: target, bmi: bmi, bmiCat: bmiCategory(bmi),
      protein: protein, fat: fat, carbs: carbs, floored: floored
    };
  }

  function scoreMeal(meal, slot, r) {
    var slotKcal = r.target * slot.share;
    var portion = Math.min(1.5, Math.max(0.6, slotKcal / meal.kcal));
    portion = Math.round(portion * 20) / 20;
    var kcal = meal.kcal * portion;
    var prot = meal.protein * portion;
    var kcalFit = 1 - Math.min(1, Math.abs(kcal - slotKcal) / slotKcal);
    var slotProtein = r.protein * slot.share;
    var protFit = Math.min(1, prot / Math.max(1, slotProtein));
    var score = 0.7 * kcalFit + 0.3 * protFit;
    return {
      meal: meal, portion: portion, kcal: kcal, protein: prot,
      carbs: meal.carbs * portion, fat: meal.fat * portion, fiber: meal.fiber * portion,
      match: Math.max(40, Math.min(99, Math.round(score * 100)))
    };
  }

  function buildPlan(r) {
    var used = {};
    var entries = SLOTS.map(function (slot) {
      var items = MEALS.filter(function (m) { return m.slots.indexOf(slot.key) > -1; })
        .map(function (m) { return scoreMeal(m, slot, r); })
        .sort(function (a, b) { return b.match - a.match; });
      var pick = 0;
      for (var i = 0; i < items.length; i++) {
        if (!used[items[i].meal.id]) { pick = i; break; }
      }
      if (items[pick]) used[items[pick].meal.id] = true;
      if (pick > 0) items.unshift(items.splice(pick, 1)[0]);
      return { slot: slot, items: items, index: 0 };
    });
    fitPlan(entries, r);
    return entries;
  }

  function rescale(entry, portion) {
    var it = entry.items[entry.index];
    var m = it.meal;
    it.portion = portion;
    it.kcal = m.kcal * portion;
    it.protein = m.protein * portion;
    it.carbs = m.carbs * portion;
    it.fat = m.fat * portion;
    it.fiber = m.fiber * portion;
    return it;
  }

  function rematch(entry, r) {
    var it = entry.items[entry.index];
    var slotKcal = r.target * entry.slot.share;
    var kcalFit = 1 - Math.min(1, Math.abs(it.kcal - slotKcal) / slotKcal);
    var slotProt = r.protein * entry.slot.share;
    var protFit = Math.min(1, it.protein / Math.max(1, slotProt));
    it.match = Math.max(40, Math.min(99, Math.round((0.7 * kcalFit + 0.3 * protFit) * 100)));
  }

  /* عدّل الحصص باش مجموع اليوم يوصل لهدف السعرات */
  function fitPlan(entries, r) {
    var sum = function () {
      return entries.reduce(function (a, e) { return a + e.items[e.index].kcal; }, 0);
    };
    var total = sum();
    if (!total) return;
    var gap = (r.target - total) / r.target;
    if (Math.abs(gap) < 0.015) { entries.forEach(function (e) { rematch(e, r); }); return; }
    var factor = Math.min(1.35, Math.max(0.75, r.target / total));
    entries.forEach(function (e) {
      var p = Math.round(e.items[e.index].portion * factor * 20) / 20;
      p = Math.min(2.2, Math.max(0.5, p));
      rescale(e, p);
      rematch(e, r);
    });
  }

  function ensureDayHead() {
    var head = document.querySelector('.plan-head');
    if (!head) return null;
    var box = document.getElementById('daySummary');
    if (!box) {
      box = document.createElement('div');
      box.className = 'day-summary';
      box.id = 'daySummary';
      box.setAttribute('aria-live', 'polite');
      head.appendChild(box);
    }
    var first = head.firstElementChild || head;
    if (!head.querySelector('.day-badge') && first) {
      var badge = document.createElement('span');
      badge.className = 'day-badge';
      badge.textContent = 'اليوم 1';
      first.insertBefore(badge, first.firstChild);
    }
    var h3 = head.querySelector('h3');
    if (h3) h3.textContent = 'خطة اليوم: أربع وجبات';
    var p = head.querySelector('p');
    if (p) p.textContent = 'فطور · غداء · عشاء · حلى/سناك. الحصص معدّلة باش مجموع الوجبات الأربع يوصل لهدفك اليومي.';
    return box;
  }

  /* ---------- render: results ---------- */
  function animateNumber(el, to) {
    var from = 0, start = null, dur = 700;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderResults() {
    var r = result;
    $('#results').hidden = false;
    $('#planSection').hidden = false;
    animateNumber($('#statBmr'), r.bmr);
    animateNumber($('#statTdee'), r.tdee);
    animateNumber($('#statTarget'), r.target);
    $('#statBmi').textContent = r.bmi.toFixed(1);
    var cat = $('#statBmiCat');
    cat.textContent = r.bmiCat.label;
    cat.className = 'stat-note tone-' + r.bmiCat.tone;

    $('#macroP').textContent = fmt(r.protein) + ' غ';
    $('#macroC').textContent = fmt(r.carbs) + ' غ';
    $('#macroF').textContent = fmt(r.fat) + ' غ';
    var pk = r.protein * 4, ck = r.carbs * 4, fk = r.fat * 9, tot = pk + ck + fk;
    var pp = Math.round((pk / tot) * 100), cp = Math.round((ck / tot) * 100);
    $('#donut').style.background = 'conic-gradient(var(--gold) 0 ' + pp + '%, var(--olive) ' + pp + '% ' + (pp + cp) + '%, #6f8fa8 ' + (pp + cp) + '% 100%)';
    $('#donutCenter').textContent = fmt(r.target);
    $('#macroNote').textContent = 'بروتين ' + pp + '% · كارب ' + cp + '% · دهون ' + (100 - pp - cp) + '%';

    $('#goalNote').textContent = state.goal === 'lose' ? 'عجز 20%' : state.goal === 'gain' ? 'فائض 15%' : 'صيانة';
    $('#targetHint').textContent = r.floored
      ? 'الهدف انضبط على الحد الأدنى الآمن (' + fmt(r.target) + ' سعرة).'
      : (state.goal === 'lose' ? 'عجز 20% تحت الصيانة.' : state.goal === 'gain' ? 'فائض 15% فوق الصيانة.' : 'على سعرات الصيانة.');

    plan = buildPlan(r);
    renderPlan();
    var hero = $('#heroTarget');
    if (hero) hero.textContent = fmt(r.target);
  }

  function portionLabel(p) {
    return p === 1 ? 'حصة واحدة' : '× ' + (Math.round(p * 100) / 100) + ' حصة';
  }

  function renderPlan() {
    var host = $('#planGrid');
    host.innerHTML = '';
    var total = 0;
    plan.forEach(function (entry) {
      var it = entry.items[entry.index];
      if (!it) return;
      total += it.kcal;
      var el = document.createElement('article');
      el.className = 'plan-card';
      el.innerHTML =
        '<div class="plan-media">' +
          '<img src="' + it.meal.img + '" alt="' + it.meal.alt + '" loading="lazy">' +
          '<span class="plan-slot">' + entry.slot.label + '</span>' +
          '<span class="match">مطابقة ' + it.match + '%</span>' +
        '</div>' +
        '<div class="plan-body">' +
          '<h4>' + it.meal.name + '</h4>' +
          '<p class="plan-sub">' + it.meal.blurb + '</p>' +
          '<div class="plan-nums">' +
            '<div><b>' + fmt(it.kcal) + '</b><span>سعرة</span></div>' +
            '<div><b>' + fmt(it.protein) + '</b><span>بروتين غ</span></div>' +
            '<div><b>' + fmt(it.carbs) + '</b><span>كارب غ</span></div>' +
            '<div><b>' + fmt(it.fat) + '</b><span>دهون غ</span></div>' +
          '</div>' +
          '<div class="plan-foot">' +
            '<span class="portion">' + portionLabel(it.portion) + '</span>' +
            (entry.items.length > 1 ? '<button class="btn-swap" type="button" data-slot="' + entry.slot.key + '">بدّل الوجبة</button>' : '') +
          '</div>' +
        '</div>';
      host.appendChild(el);
    });
    var pTot = 0, cTot = 0, fTot = 0;
    plan.forEach(function (e) { var it = e.items[e.index]; pTot += it.protein; cTot += it.carbs; fTot += it.fat; });
    var pct = Math.min(100, Math.round((total / result.target) * 100));
    var macroBar = function (label, val, goal, cls) {
      var w = Math.min(100, Math.round((val / Math.max(1, goal)) * 100));
      return '<div class="dm-row"><span>' + label + '</span><i class="' + cls + '" style="--w:' + w + '%"></i><b>' +
        fmt(val) + ' / ' + fmt(goal) + ' غ</b></div>';
    };
    var dayBox = ensureDayHead();
    if (dayBox) dayBox.innerHTML =
      '<div class="day-total"><b>' + fmt(total) + '</b><span>من ' + fmt(result.target) + ' سعرة</span>' +
      '<em style="--p:' + pct + '%">' + pct + '% من هدف اليوم</em></div>' +
      '<div class="day-macros">' +
        macroBar('بروتين', pTot, result.protein, 'p') +
        macroBar('كارب', cTot, result.carbs, 'c') +
        macroBar('دهون', fTot, result.fat, 'f') +
      '</div>';

    var diff = Math.round(total - result.target);
    var sign = diff > 0 ? '+' : '−';
    var advice = Math.abs(diff) <= 120
      ? 'الفرق طبيعي، الحصص مقرّبة.'
      : (diff < 0
        ? 'الخطة أقل من هدفك، زيد سناك خفيف أو حصة إضافية من أي وجبة.'
        : 'الخطة أعلى من هدفك، نقّص حصة السناك أو جزء من الغداء.');
    $('#planTotal').innerHTML = 'مجموع الخطة <b>' + fmt(total) + '</b> سعرة، وهدفك <b>' + fmt(result.target) +
      '</b> سعرة (الفرق ' + sign + fmt(Math.abs(diff)) + '). ' + advice;
  }

  /* ---------- render: library ---------- */
  function macroPill(meal) {
    return '<span class="pill"><i class="dot dot-p"></i>' + meal.protein + ' بروتين</span>' +
           '<span class="pill"><i class="dot dot-c"></i>' + meal.carbs + ' كارب</span>' +
           '<span class="pill"><i class="dot dot-f"></i>' + meal.fat + ' دهون</span>';
  }

  function renderLibrary(filter) {
    var host = $('#mealsGrid');
    host.innerHTML = '';
    MEALS.filter(function (m) {
      if (!filter || filter === 'all') return true;
      if (filter.indexOf('slot:') === 0) return m.slots.indexOf(filter.slice(5)) > -1;
      if (filter.indexOf('tag:') === 0) return m.tags.indexOf(filter.slice(4)) > -1;
      return true;
    }).forEach(function (m) {
      var card = document.createElement('article');
      card.className = 'card';
      card.innerHTML =
        '<button class="card-hit" type="button" data-meal="' + m.id + '" aria-label="تفاصيل ' + m.name + '">' +
          '<div class="card-media">' +
            '<img src="' + m.img + '" alt="' + m.alt + '" loading="lazy">' +
            '<span class="kcal-badge">' + m.kcal + ' سعرة</span>' +
            '<span class="time-badge">' + m.time + ' د</span>' +
          '</div>' +
          '<div class="card-body">' +
            '<h3>' + m.name + '</h3>' +
            '<p>' + m.blurb + '</p>' +
            '<div class="pills">' + macroPill(m) + '</div>' +
            '<div class="card-tags">' + m.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
          '</div>' +
        '</button>';
      host.appendChild(card);
    });
  }

  /* ---------- modal ---------- */
  var lastFocus = null;
  function openMeal(id) {
    var m = MEALS.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    var suggestion = '';
    if (result && plan) {
      var found = null;
      plan.forEach(function (e) {
        e.items.forEach(function (it) {
          if (it.meal.id === id && (!found || it.match > found.match)) found = it;
        });
      });
      if (found) {
        suggestion = '<div class="modal-fit"><span>حصتك المقترحة</span><b>' + portionLabel(found.portion) +
          '</b><span>' + fmt(found.kcal) + ' سعرة · ' + fmt(found.protein) + ' غ بروتين · مطابقة ' + found.match + '%</span></div>';
      }
    }
    $('#modalBody').innerHTML =
      '<div class="modal-media"><img src="' + m.img + '" alt="' + m.alt + '"></div>' +
      '<div class="modal-content">' +
        '<div class="modal-tags">' + m.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
        '<h3>' + m.name + '</h3>' +
        '<p class="modal-blurb">' + m.blurb + '</p>' +
        suggestion +
        '<table class="nutri"><caption>القيم الغذائية لكل حصة</caption>' +
          '<tr><th>سعرات</th><td>' + m.kcal + ' سعرة</td></tr>' +
          '<tr><th>بروتين</th><td>' + m.protein + ' غ</td></tr>' +
          '<tr><th>كارب</th><td>' + m.carbs + ' غ</td></tr>' +
          '<tr><th>دهون</th><td>' + m.fat + ' غ</td></tr>' +
          '<tr><th>ألياف</th><td>' + m.fiber + ' غ</td></tr>' +
          '<tr><th>وقت التحضير</th><td>' + m.time + ' دقيقة</td></tr>' +
        '</table>' +
        '<h4>المكوّنات</h4>' +
        '<ul class="ingredients">' + m.ingredients.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' +
        '<p class="modal-note">القيم تقديرية لحصة واحدة كما في الصورة، وتتغير حسب العلامة التجارية وطريقة الطهي.</p>' +
      '</div>';
    lastFocus = document.activeElement;
    $('#modal').classList.add('open');
    $('#modal').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('#modalClose').focus();
  }
  function closeMeal() {
    $('#modal').classList.remove('open');
    $('#modal').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- form ---------- */
  function syncForm() {
    $('#age').value = state.age; $('#ageOut').textContent = state.age;
    $('#height').value = state.height; $('#heightOut').textContent = state.height;
    $('#weight').value = state.weight; $('#weightOut').textContent = state.weight;
    ['age', 'height', 'weight'].forEach(function (id) { paintRange($('#' + id)); });
    $$('input[name="sex"]').forEach(function (r) { r.checked = r.value === state.sex; });
    $$('input[name="goal"]').forEach(function (r) { r.checked = r.value === state.goal; });
    $('#activity').value = String(state.activity);
    $$('.seg').forEach(function (seg) { seg.classList.toggle('on', $('input', seg).checked); });
  }

  function readForm() {
    state.age = +$('#age').value;
    state.height = +$('#height').value;
    state.weight = +$('#weight').value;
    var sex = $('input[name="sex"]:checked'); if (sex) state.sex = sex.value;
    var goal = $('input[name="goal"]:checked'); if (goal) state.goal = goal.value;
    state.activity = +$('#activity').value;
  }

  /* ---------- init ---------- */
  function paintRange(el) {
    var min = +el.min || 0, max = +el.max || 100;
    var pct = ((+el.value - min) / (max - min)) * 100;
    el.style.setProperty('--p', pct.toFixed(2) + '%');
  }

  function init() {
    loadProfile();
    syncForm();
    renderLibrary('all');

    ['age', 'height', 'weight'].forEach(function (id) {
      var el = $('#' + id), out = $('#' + id + 'Out');
      paintRange(el);
      el.addEventListener('input', function () { out.textContent = el.value; paintRange(el); });
    });
    $$('input[name="sex"], input[name="goal"]').forEach(function (r) {
      r.addEventListener('change', function () {
        $$('.seg').forEach(function (seg) { seg.classList.toggle('on', $('input', seg).checked); });
      });
    });

    $('#profileForm').addEventListener('submit', function (e) {
      e.preventDefault();
      readForm();
      saveProfile();
      result = compute(state);
      renderResults();
      var box = $('#results');
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#planGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-swap');
      if (!btn) return;
      var key = btn.getAttribute('data-slot');
      plan.forEach(function (entry) {
        if (entry.slot.key === key) entry.index = (entry.index + 1) % entry.items.length;
      });
      fitPlan(plan, result);
      renderPlan();
    });

    $$('.chips').forEach(function (bar) {
      bar.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        $$('.chip', bar).forEach(function (c) { c.classList.remove('on'); });
        chip.classList.add('on');
        renderLibrary(chip.getAttribute('data-filter'));
      });
    });

    $('#mealsGrid').addEventListener('click', function (e) {
      var hit = e.target.closest('[data-meal]');
      if (hit) openMeal(hit.getAttribute('data-meal'));
    });
    $('#modalClose').addEventListener('click', closeMeal);
    $('#modal').addEventListener('click', function (e) {
      if (e.target === $('#modal')) closeMeal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('#modal').classList.contains('open')) closeMeal();
    });

    $('#copyPlan').addEventListener('click', function () {
      if (!plan) return;
      var lines = ['خطة NutriPlan اليومية (' + fmt(result.target) + ' سعرة)'];
      plan.forEach(function (entry) {
        var it = entry.items[entry.index];
        if (it) lines.push('- ' + entry.slot.label + ': ' + it.meal.name + ' (' + portionLabel(it.portion) + '، ' + fmt(it.kcal) + ' سعرة)');
      });
      lines.push('القيم تقديرية وليست نصيحة طبية.');
      var text = lines.join('\n');
      var btn = $('#copyPlan');
      var done = function () {
        var old = btn.textContent;
        btn.textContent = 'تنسخت';
        setTimeout(function () { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt('انسخ الخطة', text); });
      } else {
        window.prompt('انسخ الخطة', text);
      }
    });

    /* nav shadow */
    var nav = $('#nav');
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* reveal */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
      $$('.reveal').forEach(function (el) { io.observe(el); });
    } else {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
