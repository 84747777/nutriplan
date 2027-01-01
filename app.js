/* NutriPlan — ربط الحاسبة بالصفحة */
(function () {
  'use strict';

  var N = window.Nutrition;
  var form = document.getElementById('calc-form');
  var results = document.getElementById('results');
  var formError = document.getElementById('form-error');
  var mealsList = document.getElementById('meals-list');
  var shuffleBtn = document.getElementById('shuffle-btn');
  var resetBtn = document.getElementById('reset-btn');

  var FIELDS = ['age', 'weight', 'height'];
  var lastPlan = null;   // آخر مدخلات صحيحة
  var shift = 0;         // تبديل الاقتراح

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function clearErrors() {
    FIELDS.forEach(function (name) {
      var input = document.getElementById(name);
      var error = document.getElementById(name + '-error');
      input.removeAttribute('aria-invalid');
      if (error) error.textContent = '';
    });
    formError.hidden = true;
    formError.textContent = '';
  }

  function showFieldError(name, message) {
    var input = document.getElementById(name);
    var error = document.getElementById(name + '-error');
    input.setAttribute('aria-invalid', 'true');
    if (error) error.textContent = message;
  }

  function readForm() {
    clearErrors();
    var values = {};
    var invalid = [];

    FIELDS.forEach(function (name) {
      var input = document.getElementById(name);
      var check = N.validateField(name, input.value);
      if (!check.ok) {
        invalid.push(name);
        showFieldError(name, check.message);
      } else {
        values[name] = check.value;
      }
    });

    var activity = document.getElementById('activity').value;
    if (!N.ACTIVITY_FACTORS[activity]) {
      invalid.push('activity');
      showFieldError('activity', 'المرجو اختيار مستوى النشاط.');
    }
    values.activity = activity;

    var gender = form.querySelector('input[name="gender"]:checked');
    if (!gender) {
      invalid.push('gender');
    }
    values.gender = gender ? gender.value : null;

    var goal = form.querySelector('input[name="goal"]:checked');
    if (!goal) {
      invalid.push('goal');
    }
    values.goal = goal ? goal.value : null;

    return { values: values, invalid: invalid };
  }

  function renderMeals(target, slotIndex) {
    var plan = N.mealPlan(target, slotIndex);
    mealsList.innerHTML = '';
    plan.forEach(function (meal) {
      var li = document.createElement('li');
      li.className = 'meal';

      var top = document.createElement('div');
      top.className = 'meal-top';

      var slot = document.createElement('span');
      slot.className = 'meal-slot';
      slot.textContent = meal.slotLabel;

      var portion = document.createElement('span');
      portion.className = 'meal-portion';
      portion.textContent = 'الحصة × ' + meal.multiplier.toFixed(2).replace(/0$/, '').replace(/\.$/, '');

      var kcal = document.createElement('span');
      kcal.className = 'meal-kcal';
      kcal.textContent = meal.calories + ' سعرة';

      top.appendChild(slot);
      top.appendChild(portion);
      top.appendChild(kcal);

      var name = document.createElement('p');
      name.className = 'meal-name';
      name.textContent = meal.name;

      var macros = document.createElement('p');
      macros.className = 'meal-macros';
      macros.textContent = 'بروتين ' + meal.protein + ' غ · دهون ' + meal.fat + ' غ · كارب ' + meal.carbs + ' غ';

      li.appendChild(top);
      li.appendChild(name);
      li.appendChild(macros);
      mealsList.appendChild(li);
    });
  }

  function render(data, slotIndex) {
    var bmrValue = N.bmr(data.gender, data.weight, data.height, data.age);
    var tdeeValue = N.tdee(bmrValue, data.activity);
    var target = Math.round(N.targetCalories(tdeeValue, data.goal));
    var bmiValue = N.bmi(data.weight, data.height);
    var category = N.bmiCategory(bmiValue);
    var macro = N.macros(target, data.weight);

    setText('out-bmr', Math.round(bmrValue).toLocaleString('en-US'));
    setText('out-tdee', Math.round(tdeeValue).toLocaleString('en-US'));
    setText('out-factor', String(N.ACTIVITY_FACTORS[data.activity]));
    setText('out-target', target.toLocaleString('en-US'));
    var goalNote = {
      lose: 'خسارة الوزن — 500 سعرة أقل من الصيانة',
      maintain: 'الحفاظ على الوزن — بدون تغيير',
      gain: 'زيادة الوزن — 300 سعرة أكثر من الصيانة'
    }[data.goal];
    setText('out-goal-note', goalNote);
    setText('out-bmi', bmiValue.toFixed(1));

    var badge = document.getElementById('out-bmi-cat');
    badge.textContent = category.label;
    badge.className = 'badge ' + category.tone;

    setText('out-protein', macro.proteinG);
    setText('out-fat', macro.fatG);
    setText('out-carbs', macro.carbsG);
    setText('out-protein-kcal', macro.proteinKcal.toLocaleString('en-US'));
    setText('out-fat-kcal', macro.fatKcal.toLocaleString('en-US'));
    setText('out-carbs-kcal', macro.carbsKcal.toLocaleString('en-US'));

    var total = macro.totalKcal || 1;
    document.getElementById('bar-protein').style.inlineSize = (macro.proteinKcal / total * 100).toFixed(1) + '%';
    document.getElementById('bar-fat').style.inlineSize = (macro.fatKcal / total * 100).toFixed(1) + '%';
    document.getElementById('bar-carbs').style.inlineSize = (macro.carbsKcal / total * 100).toFixed(1) + '%';

    setText('out-macro-total', macro.totalKcal.toLocaleString('en-US'));
    setText('out-macro-target', target.toLocaleString('en-US'));
    setText('out-macro-diff', Math.abs(macro.totalKcal - target));

    renderMeals(target, slotIndex);
    results.hidden = false;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var read = readForm();
    if (read.invalid.length) {
      results.hidden = true;
      formError.hidden = false;
      formError.textContent = 'تعذّر الحساب: تحقّق من الخانات المظلّلة ثم أعد المحاولة.';
      var first = document.getElementById(read.invalid[0]);
      if (first && first.focus) first.focus();
      return;
    }
    shift = 0;
    lastPlan = read.values;
    render(lastPlan, shift);
  });

  shuffleBtn.addEventListener('click', function () {
    if (!lastPlan) return;
    shift = (shift + 1) % 3;
    var bmrValue = N.bmr(lastPlan.gender, lastPlan.weight, lastPlan.height, lastPlan.age);
    var target = Math.round(N.targetCalories(N.tdee(bmrValue, lastPlan.activity), lastPlan.goal));
    renderMeals(target, shift);
  });

  resetBtn.addEventListener('click', function () {
    clearErrors();
    results.hidden = true;
    lastPlan = null;
    shift = 0;
  });
})();
