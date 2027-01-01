/* NutriPlan — حسابات التغذية (بدون مكتبات خارجية) */
(function (global) {
  'use strict';

  var ACTIVITY_FACTORS = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };

  var ACTIVITY_LABELS = {
    sedentary: 'قليل الحركة (بدون رياضة)',
    light: 'نشاط خفيف (1–3 أيام/أسبوع)',
    moderate: 'نشاط متوسط (3–5 أيام/أسبوع)',
    active: 'نشاط عالٍ (6–7 أيام/أسبوع)',
    very_active: 'نشاط مرتفع جداً (عمل بدني)'
  };

  var GOALS = {
    lose: { delta: -500, label: 'خسارة الوزن' },
    maintain: { delta: 0, label: 'الحفاظ على الوزن' },
    gain: { delta: 300, label: 'زيادة الوزن' }
  };

  /* Mifflin-St Jeor */
  function bmr(gender, weightKg, heightCm, age) {
    var base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    return gender === 'male' ? base + 5 : base - 161;
  }

  function tdee(bmrValue, activityKey) {
    var factor = ACTIVITY_FACTORS[activityKey];
    if (!factor) return NaN;
    return bmrValue * factor;
  }

  function targetCalories(tdeeValue, goalKey) {
    var goal = GOALS[goalKey];
    if (!goal) return NaN;
    return tdeeValue + goal.delta;
  }

  function bmi(weightKg, heightCm) {
    var m = heightCm / 100;
    return weightKg / (m * m);
  }

  function bmiCategory(value) {
    if (!isFinite(value) || value <= 0) return { key: 'unknown', label: '—', tone: 'neutral' };
    if (value < 18.5) return { key: 'under', label: 'نقص في الوزن', tone: 'low' };
    if (value < 25) return { key: 'normal', label: 'وزن طبيعي', tone: 'good' };
    if (value < 30) return { key: 'over', label: 'زيادة في الوزن', tone: 'warn' };
    return { key: 'obese', label: 'سمنة', tone: 'bad' };
  }

  /* بروتين 1.8 غ/كغ، دهون 25% من السعرات، والباقي كارب */
  function macros(calories, weightKg) {
    var proteinG = Math.round(1.8 * weightKg);
    var proteinKcal = proteinG * 4;
    var fatKcal = Math.round(calories * 0.25);
    var fatG = Math.round(fatKcal / 9);
    var carbsKcal = calories - proteinKcal - fatKcal;
    var carbsG = Math.round(carbsKcal / 4);
    return {
      proteinG: proteinG,
      fatG: fatG,
      carbsG: carbsG,
      proteinKcal: proteinKcal,
      fatKcal: fatKcal,
      carbsKcal: carbsKcal,
      totalKcal: proteinG * 4 + fatG * 9 + carbsG * 4
    };
  }

  /* قاعدة الوجبات: القيم لكل حصة أساسية */
  var MEALS = {
    breakfast: [
      { name: 'شكشوكة بالبيض مع خبز كامل', kcal: 420, protein: 22, fat: 18, carbs: 42 },
      { name: 'زبادي يوناني بالفواكه والشوفان', kcal: 350, protein: 20, fat: 8, carbs: 48 },
      { name: 'عصيدة الشوفان بالحليب والموز', kcal: 400, protein: 15, fat: 10, carbs: 62 }
    ],
    lunch: [
      { name: 'صدر دجاج مشوي مع أرز وخضر', kcal: 620, protein: 45, fat: 16, carbs: 70 },
      { name: 'سمك مشوي مع بطاطس مسلوقة وسلطة', kcal: 560, protein: 40, fat: 18, carbs: 52 },
      { name: 'عدس مطبوخ مع خبز كامل وسلطة', kcal: 520, protein: 24, fat: 12, carbs: 76 }
    ],
    dinner: [
      { name: 'سلطة كينوا بالحمص والخضر', kcal: 480, protein: 18, fat: 16, carbs: 62 },
      { name: 'جبن قريش مع خبز كامل وطماطم', kcal: 380, protein: 26, fat: 10, carbs: 44 },
      { name: 'شوربة عدس مع خبز محمص وسلطة', kcal: 420, protein: 18, fat: 10, carbs: 60 }
    ],
    snack: [
      { name: 'تفاحة مع ملعقة زبدة الفول السوداني', kcal: 200, protein: 6, fat: 10, carbs: 24 },
      { name: 'حفنة لوز (30 غ)', kcal: 180, protein: 6, fat: 16, carbs: 6 },
      { name: 'زبادي طبيعي مع العسل', kcal: 150, protein: 10, fat: 4, carbs: 18 }
    ]
  };

  var MEAL_SLOTS = [
    { key: 'breakfast', label: 'الفطور', share: 0.25 },
    { key: 'lunch', label: 'الغداء', share: 0.35 },
    { key: 'dinner', label: 'العشاء', share: 0.3 },
    { key: 'snack', label: 'سناك', share: 0.1 }
  ];

  function roundToQuarter(value) {
    return Math.round(value * 4) / 4;
  }

  /* الحصص كتتكيف مع الهدف: كل وجبة كتاخد نسبة من سعرات الهدف */
  function mealPlan(target, slotIndex) {
    return MEAL_SLOTS.map(function (slot) {
      var options = MEALS[slot.key];
      var index = typeof slotIndex === 'number' ? slotIndex % options.length : 0;
      var meal = options[index];
      var multiplier = roundToQuarter((target * slot.share) / meal.kcal);
      if (multiplier < 0.5) multiplier = 0.5;
      if (multiplier > 2.5) multiplier = 2.5;
      return {
        slot: slot.key,
        slotLabel: slot.label,
        share: slot.share,
        name: meal.name,
        optionIndex: index,
        multiplier: multiplier,
        calories: Math.round(meal.kcal * multiplier),
        protein: Math.round(meal.protein * multiplier),
        fat: Math.round(meal.fat * multiplier),
        carbs: Math.round(meal.carbs * multiplier)
      };
    });
  }

  /* التحقق من المدخلات */
  var RANGES = {
    age: { min: 10, max: 100, label: 'العمر', unit: 'سنة' },
    weight: { min: 30, max: 300, label: 'الوزن', unit: 'كغ' },
    height: { min: 100, max: 250, label: 'الطول', unit: 'سم' }
  };

  function parseNumber(raw) {
    if (raw === null || raw === undefined) return NaN;
    var text = String(raw).trim().replace(',', '.');
    if (text === '') return NaN;
    if (!/^[0-9]+(\.[0-9]+)?$/.test(text)) return NaN;
    return parseFloat(text);
  }

  function validateField(name, raw) {
    var rule = RANGES[name];
    var value = parseNumber(raw);
    if (!isFinite(value)) {
      return { ok: false, value: NaN, message: 'المرجو إدخال ' + rule.label + ' بالأرقام.' };
    }
    if (value < rule.min || value > rule.max) {
      return {
        ok: false,
        value: value,
        message: 'يجب أن يكون ' + rule.label + ' بين ' + rule.min + ' و ' + rule.max + ' ' + rule.unit + '.'
      };
    }
    return { ok: true, value: value, message: '' };
  }

  var Nutrition = {
    ACTIVITY_FACTORS: ACTIVITY_FACTORS,
    ACTIVITY_LABELS: ACTIVITY_LABELS,
    GOALS: GOALS,
    MEAL_SLOTS: MEAL_SLOTS,
    RANGES: RANGES,
    bmr: bmr,
    tdee: tdee,
    targetCalories: targetCalories,
    bmi: bmi,
    bmiCategory: bmiCategory,
    macros: macros,
    mealPlan: mealPlan,
    validateField: validateField,
    parseNumber: parseNumber
  };

  global.Nutrition = Nutrition;
  if (typeof module !== 'undefined' && module.exports) module.exports = Nutrition;
})(typeof window !== 'undefined' ? window : globalThis);
