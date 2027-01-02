/* NutriPlan — الحساب والاقتراح */
(function () {
  'use strict';

  var MEALS = [];
  var CREDITS = {};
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
  var planPicks = null;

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
    var pPerKg = 1.8;
    var protein = Math.min(s.weight * pPerKg, (target * 0.30) / 4);
    protein = Math.max(protein, (target * 0.15) / 4);
    var fat = (target * 0.28) / 9;
    var carbs = Math.max(1, (target - protein * 4 - fat * 9) / 4);
    return {
      bmr: bmr, tdee: tdee, target: target, bmi: bmi, bmiCat: bmiCategory(bmi),
      protein: protein, fat: fat, carbs: carbs, floored: floored
    };
  }

  /* ---------- اختيار الوجبات وتعديل الحصص ---------- */
  var LO_PORTION = 0.6, HI_PORTION = 2.4;

  function candidatesFor(slot, fixedId) {
    var list = MEALS.filter(function (m) { return m.slots.indexOf(slot.key) > -1; });
    if (fixedId) {
      var chosen = list.filter(function (m) { return m.id === fixedId; })[0];
      if (chosen) return [chosen];
    }
    return list;
  }

  function statsOf(combo, portions) {
    var out = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 };
    for (var i = 0; i < combo.length; i++) {
      var m = combo[i], q = portions[i];
      out.kcal += m.kcal * q;
      out.protein += m.protein * q;
      out.carbs += m.carbs * q;
      out.fat += m.fat * q;
      out.fiber += m.fiber * q;
    }
    return out;
  }

  /* خطأ الماكروز + وزن خفيف باش الحصص تبقى موزّعة على الخانات */
  function errorFull(combo, portions, r) {
    var e = errorOf(statsOf(combo, portions), r);
    var penalty = 0;
    for (var i = 0; i < combo.length; i++) {
      var goal = r.target * SLOTS[i].share;
      var d = (combo[i].kcal * portions[i]) / goal - 1;
      penalty += d * d;
    }
    return e + 0.12 * penalty;
  }

  function errorOf(st, r) {
    return Math.pow(st.kcal / r.target - 1, 2) +
      Math.pow(st.protein / r.protein - 1, 2) +
      Math.pow(st.carbs / r.carbs - 1, 2) +
      Math.pow(st.fat / r.fat - 1, 2);
  }

  /* يقلّب الحصص ديال أربع وجبات باش السعرات والماكروز يوصلو للهدف */
  function fitCombo(combo, r) {
    var p = [1, 1, 1, 1];
    var cur = errorFull(combo, p, r);
    var step = 0.2;
    for (var guard = 0; guard < 140 && step > 0.004; guard++) {
      var improved = false;
      for (var i = 0; i < 4; i++) {
        for (var k = 0; k < 2; k++) {
          var q = p.slice();
          q[i] = Math.min(HI_PORTION, Math.max(LO_PORTION, q[i] + (k === 0 ? step : -step)));
          var e = errorFull(combo, q, r);
          if (e < cur - 1e-9) { p = q; cur = e; improved = true; }
        }
      }
      if (!improved) step = step / 2;
    }
    var rounded = p.map(function (x) { return Math.round(x * 20) / 20; });
    var st = statsOf(combo, rounded);
    var dev = Math.max(
      Math.abs(st.kcal / r.target - 1),
      Math.abs(st.protein / r.protein - 1),
      Math.abs(st.carbs / r.carbs - 1),
      Math.abs(st.fat / r.fat - 1)
    );
    return { combo: combo, portions: rounded, stats: st, dev: dev };
  }

  function buildPlan(r, picks) {
    var lists = SLOTS.map(function (slot) { return candidatesFor(slot, picks && picks[slot.key]); });
    var best = null;
    for (var a = 0; a < lists[0].length; a++)
      for (var b = 0; b < lists[1].length; b++)
        for (var c = 0; c < lists[2].length; c++)
          for (var d = 0; d < lists[3].length; d++) {
            var combo = [lists[0][a], lists[1][b], lists[2][c], lists[3][d]];
            var seen = {}, dup = false;
            for (var i = 0; i < 4; i++) {
              if (seen[combo[i].id]) { dup = true; break; }
              seen[combo[i].id] = 1;
            }
            if (dup) continue;
            var fit = fitCombo(combo, r);
            if (!best || fit.dev < best.dev - 1e-6) best = fit;
          }
    if (!best) return null;
    var entries = SLOTS.map(function (slot, i) {
      var m = best.combo[i], q = best.portions[i];
      return {
        slot: slot, meal: m, portion: q,
        kcal: m.kcal * q, protein: m.protein * q, carbs: m.carbs * q, fat: m.fat * q, fiber: m.fiber * q,
        share: Math.round(slot.share * 100)
      };
    });
    return { entries: entries, totals: best.stats, dev: best.dev };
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

    planPicks = null;
    plan = buildPlan(r, planPicks);
    renderPlan();
    var hero = $('#heroTarget');
    if (hero) hero.textContent = fmt(r.target);
  }

  function servingsLabel(n) {
    if (!n || n === 1) return 'حصة واحدة';
    if (n === 2) return 'حصتان';
    if (n <= 10) return n + ' حصص';
    return n + ' حصة';
  }

  function portionLabel(p) {
    return p === 1 ? 'حصة واحدة' : '× ' + (Math.round(p * 100) / 100) + ' حصة';
  }

  function devClass(d) { return d <= 0.05 ? 'ok' : (d <= 0.10 ? 'warn' : 'bad'); }

  function devText(val, goal) {
    var d = (val / goal - 1) * 100;
    var r = Math.round(d);
    return {
      text: (r === 0 ? '0' : (r > 0 ? '+' : '−') + Math.abs(r)) + '%',
      cls: devClass(Math.abs(d) / 100)
    };
  }

  function renderPlan() {
    var host = $('#planGrid');
    host.innerHTML = '';
    if (!plan) return;

    plan.entries.forEach(function (it) {
      var el = document.createElement('article');
      el.className = 'plan-card';
      el.innerHTML =
        '<div class="plan-media">' +
          '<img src="' + it.meal.img + '" alt="' + it.meal.alt + '" loading="lazy">' +
          '<span class="plan-slot">' + it.slot.label + '</span>' +
          '<span class="match">' + Math.round((it.kcal / plan.totals.kcal) * 100) + '% من اليوم</span>' +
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
            '<button class="btn-swap" type="button" data-slot="' + it.slot.key + '">بدّل الوجبة</button>' +
          '</div>' +
        '</div>';
      host.appendChild(el);
    });

    var t = plan.totals;
    var kd = devText(t.kcal, result.target);
    var row = function (label, val, goal, cls) {
      var w = Math.min(100, Math.round((val / Math.max(1, goal)) * 100));
      var d = devText(val, goal);
      return '<div class="dm-row"><span>' + label + '</span><i class="' + cls + '" style="--w:' + w + '%"></i>' +
        '<b>' + fmt(val) + ' غ من ' + fmt(goal) + '</b><em class="' + d.cls + '" dir="ltr">' + d.text + '</em></div>';
    };
    var dayBox = ensureDayHead();
    if (dayBox) {
      dayBox.innerHTML =
        '<div class="day-total"><b>' + fmt(t.kcal) + '</b><span>من ' + fmt(result.target) + ' سعرة</span>' +
        '<em class="' + kd.cls + '" style="--p:' + Math.min(100, Math.round((t.kcal / result.target) * 100)) + '%">' +
        kd.text + ' عن هدف السعرات</em></div>' +
        '<div class="day-macros">' +
          row('بروتين', t.protein, result.protein, 'p') +
          row('كارب', t.carbs, result.carbs, 'c') +
          row('دهون', t.fat, result.fat, 'f') +
        '</div>';
    }

    var diff = t.kcal - result.target;
    var balance = Math.max(
      Math.abs(t.protein / result.protein - 1),
      Math.abs(t.carbs / result.carbs - 1),
      Math.abs(t.fat / result.fat - 1)
    );
    var verdict = balance <= 0.05
      ? 'الماكروز الأربعة داخل ±5% من الهدف.'
      : (balance <= 0.10
        ? 'الماكروز الأربعة داخل ±10% من الهدف.'
        : 'أقرب تركيبة من المكتبة الحالية، الفرق الأكبر ' + Math.round(balance * 100) + '%، بدّل وجبة إلا بغيت تقرّب أكثر.');
    var sign = diff > 0 ? '+' : '−';
    $('#planTotal').innerHTML = 'مجموع اليوم <b>' + fmt(t.kcal) + '</b> سعرة مقابل هدف <b>' + fmt(result.target) +
      '</b> سعرة (' + sign + fmt(Math.abs(diff)) + '). ' + verdict;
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
            creditLine(m.img) +
          '</div>' +
          '<div class="card-body">' +
            '<h3>' + m.name + '</h3>' +
            (m.name_en ? '<p class="card-en" dir="ltr">' + m.name_en + '</p>' : '') +
            '<p>' + m.blurb + '</p>' +
            '<p class="card-serv">الوصفة لـ ' + servingsLabel(m.servings) + ' · ' + m.time + ' دقيقة</p>' +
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
      plan.entries.forEach(function (it) {
        if (it.meal.id === id) found = it;
      });
      if (found) {
        suggestion = '<div class="modal-fit"><span>حصتك المقترحة فخطة اليوم</span><b>' + portionLabel(found.portion) +
          '</b><span>' + fmt(found.kcal) + ' سعرة · ' + fmt(found.protein) + ' غ بروتين · ' + found.slot.label + '</span></div>';
      }
    }
    $('#modalBody').innerHTML =
      '<div class="modal-media"><img src="' + m.img + '" alt="' + m.alt + '">' + creditLine(m.img) + '</div>' +
      '<div class="modal-content">' +
        '<div class="modal-tags">' + m.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
        '<h3>' + m.name + '</h3>' +
        (m.name_en ? '<p class="modal-name" dir="ltr">' + m.name_en + '</p>' : '') +
        (m.name_tr ? '<p class="modal-name tr" dir="ltr">TR: ' + m.name_tr + '</p>' : '') +
        (m.estimate ? '<p class="modal-estimate">الحصص والغرامات تقديرية من عندنا: المصدر الأصلي كيعطي غير المكوّنات بلا كميات.</p>' : '') +
        '<p class="modal-blurb">' + m.blurb + '</p>' +
        suggestion +
        '<table class="nutri"><caption>القيم الغذائية لكل حصة' + (m.servings ? ' (الوصفة لـ ' + m.servings + ' حصص)' : '') + '</caption>' +
          '<tr><th>سعرات</th><td>' + m.kcal + ' سعرة</td></tr>' +
          '<tr><th>بروتين</th><td>' + m.protein + ' غ</td></tr>' +
          '<tr><th>كارب</th><td>' + m.carbs + ' غ</td></tr>' +
          '<tr><th>دهون</th><td>' + m.fat + ' غ</td></tr>' +
          '<tr><th>ألياف</th><td>' + m.fiber + ' غ</td></tr>' +
          '<tr><th>وقت التحضير</th><td>' + m.time + ' دقيقة</td></tr>' +
        '</table>' +
        '<h4>المكوّنات (لكل الوصفة)</h4>' +
        '<ul class="ingredients">' + m.ingredients.map(function (i) { return '<li>' + i.ar + ' <b>' + i.g + ' غ</b></li>'; }).join('') + '</ul>' +
        (m.method ? '<h4>طريقة التحضير</h4><p class="modal-method">' + m.method + '</p>' : '') +
        '<p class="modal-note">كل القيم محسوبة من المكوّنات: غرامات × قيم USDA FoodData Central لكل 100 غ، مقسومة على عدد الحصص. تقديرية، ماشي تحليل مخبري.</p>' +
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
      if (!plan || !result) return;
      var slot = SLOTS.filter(function (s) { return s.key === key; })[0];
      var list = MEALS.filter(function (m) { return m.slots.indexOf(key) > -1; });
      var current = null;
      plan.entries.forEach(function (e) { if (e.slot.key === key) current = e.meal.id; });
      var idx = 0;
      list.forEach(function (m, i) { if (m.id === current) idx = i; });
      var next = list[(idx + 1) % list.length].id;
      planPicks = planPicks || {};
      planPicks[key] = next;
      plan = buildPlan(result, planPicks);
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
      plan.entries.forEach(function (it) {
        lines.push('- ' + it.slot.label + ': ' + it.meal.name + ' (' + portionLabel(it.portion) + '، ' + fmt(it.kcal) + ' سعرة)');
      });
      var tt = plan.totals;
      lines.push('المجموع: ' + fmt(tt.kcal) + ' سعرة · بروتين ' + fmt(tt.protein) + ' غ · كارب ' + fmt(tt.carbs) + ' غ · دهون ' + fmt(tt.fat) + ' غ');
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

  function bootError() {
    var host = document.getElementById('mealsGrid');
    if (host) {
      host.innerHTML = '<p class="photo-note">ما قدرناش نحمّلو قاعدة الوجبات (data/meals.json). عاود حمّل الصفحة، وإلا حلّها من سيرفر محلي ماشي من الملف مباشرة.</p>';
    }
  }

  function creditLine(img) {
    var f = (img || '').split('/').pop();
    var c = CREDITS[f];
    if (!c) return '';
    var label = c.author + ' · ' + c.license;
    return '<a class="img-credit" href="' + (c.page_url || 'credits.html') + '" target="_blank" rel="noopener">' + label + '</a>';
  }

  function boot() {
    if (!window.fetch) { bootError(); return; }
    var credits = fetch('data/image_credits.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; });
    Promise.all([
      fetch('data/meals.json', { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }),
      credits
    ]).then(function (res) { MEALS = res[0]; CREDITS = res[1] || {}; init(); })
      .catch(function () { bootError(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
