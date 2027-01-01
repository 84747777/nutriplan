/* NutriPlan — بيانات الوجبات (مولّدة آلياً)
   المصدر: data/recipes.json + data/ingredients.json
   القيم لكل 100 غ من USDA FoodData Central (SR Legacy, public domain).
   باش تبدّل وجبة: بدّل الوصفة ولا المكونات، ومن بعد شد `python3 build_nutrition.py`.
   ما تعدّلش هاد الملف بيدك. */
window.MEALS = [
 {
  "id": "oatmeal-berries",
  "name": "شوفان بالحليب والتوت",
  "blurb": "شوفان مطبوخ بالحليب مع التوت والموز واللوز. فطور كل صباح.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "نباتي",
   "سريع"
  ],
  "servings": 1,
  "time": 10,
  "img": "assets/img/dish-oatmeal.jpg",
  "alt": "شوفان بالحليب والتوت",
  "method": "طيّب الشوفان فالحليب 5 دقائق، زيد القرفة والعسل، وزيّن بالتوت والموز واللوز.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "oats",
    "ar": "شوفان",
    "g": 60,
    "kcal": 227.4,
    "p": 7.9,
    "c": 40.6,
    "f": 3.9
   },
   {
    "key": "milk",
    "ar": "حليب كامل",
    "g": 200,
    "kcal": 122.0,
    "p": 6.2,
    "c": 9.6,
    "f": 6.4
   },
   {
    "key": "blueberries",
    "ar": "توت أزرق",
    "g": 60,
    "kcal": 34.2,
    "p": 0.4,
    "c": 8.7,
    "f": 0.2
   },
   {
    "key": "banana",
    "ar": "موز",
    "g": 60,
    "kcal": 53.4,
    "p": 0.7,
    "c": 13.7,
    "f": 0.2
   },
   {
    "key": "almonds",
    "ar": "لوز",
    "g": 10,
    "kcal": 57.9,
    "p": 2.1,
    "c": 2.2,
    "f": 5.0
   },
   {
    "key": "honey",
    "ar": "عسل",
    "g": 10,
    "kcal": 30.4,
    "p": 0.0,
    "c": 8.2,
    "f": 0.0
   },
   {
    "key": "cinnamon",
    "ar": "قرفة",
    "g": 1,
    "kcal": 2.5,
    "p": 0.0,
    "c": 0.8,
    "f": 0.0
   }
  ],
  "kcal": 528,
  "protein": 17,
  "carbs": 84,
  "fat": 16,
  "fiber": 11
 },
 {
  "id": "veggie-omelette",
  "name": "أومليت بالخضر والجبن",
  "blurb": "بيض مخفوق بالطماطم والبصل والجبن. أسرع فطور بروتيني.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "عالي البروتين",
   "سريع"
  ],
  "servings": 2,
  "time": 15,
  "img": "assets/img/dish-omelette.jpg",
  "alt": "أومليت بالخضر والجبن",
  "method": "شوّح البصل والطماطم، زيد البيض المخفوق بالحليب، رشّ الجبن والبقدونس واطوِ الأومليت.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "egg",
    "ar": "بيض",
    "g": 200,
    "kcal": 286.0,
    "p": 25.2,
    "c": 1.4,
    "f": 19.0
   },
   {
    "key": "milk",
    "ar": "حليب كامل",
    "g": 30,
    "kcal": 18.3,
    "p": 0.9,
    "c": 1.4,
    "f": 1.0
   },
   {
    "key": "cheese",
    "ar": "جبن",
    "g": 40,
    "kcal": 142.8,
    "p": 10.0,
    "c": 0.6,
    "f": 11.4
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 100,
    "kcal": 18.0,
    "p": 0.9,
    "c": 3.9,
    "f": 0.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 50,
    "kcal": 20.0,
    "p": 0.6,
    "c": 4.7,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 10,
    "kcal": 3.6,
    "p": 0.3,
    "c": 0.6,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 2,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 289,
  "protein": 19,
  "carbs": 6,
  "fat": 21,
  "fiber": 1
 },
 {
  "id": "avocado-toast-egg",
  "name": "توست أفوكادو بالبيض",
  "blurb": "خبز كامل محمّص بالأفوكادو والبيض المسلوق. فطور عصري خفيف.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "سريع"
  ],
  "servings": 1,
  "time": 10,
  "img": "assets/img/dish-avocado-toast.jpg",
  "alt": "توست أفوكادو بالبيض",
  "method": "حمّص الخبز، هرس الأفوكادو مع الليمون والملح، وحطّ فوقه البيض والفلفل الحار.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "bread_whole",
    "ar": "خبز كامل",
    "g": 60,
    "kcal": 151.2,
    "p": 7.4,
    "c": 25.6,
    "f": 2.1
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 70,
    "kcal": 112.0,
    "p": 1.4,
    "c": 6.0,
    "f": 10.3
   },
   {
    "key": "egg",
    "ar": "بيض",
    "g": 50,
    "kcal": 71.5,
    "p": 6.3,
    "c": 0.4,
    "f": 4.8
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 5,
    "kcal": 1.1,
    "p": 0.0,
    "c": 0.3,
    "f": 0.0
   },
   {
    "key": "chili_flakes",
    "ar": "فلفل حار مجفف",
    "g": 1,
    "kcal": 3.2,
    "p": 0.1,
    "c": 0.6,
    "f": 0.2
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 1,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 339,
  "protein": 15,
  "carbs": 33,
  "fat": 17,
  "fiber": 9
 },
 {
  "id": "greek-salad",
  "name": "سلطة يونانية",
  "blurb": "طماطم وخيار وبصل وزيتون وجبن فيتا بزيت الزيتون والأوريغانو.",
  "slots": [
   "lunch",
   "snack"
  ],
  "tags": [
   "متوسطي",
   "نباتي",
   "سريع"
  ],
  "servings": 2,
  "time": 10,
  "img": "assets/img/dish-greek-salad.jpg",
  "alt": "سلطة يونانية",
  "method": "قطّع الخضر خشين، زيد الزيتون والفيتا، ورشّ الزيت والأوريغانو والملح.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 300,
    "kcal": 54.0,
    "p": 2.7,
    "c": 11.7,
    "f": 0.6
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 200,
    "kcal": 30.0,
    "p": 1.4,
    "c": 7.2,
    "f": 0.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 60,
    "kcal": 24.0,
    "p": 0.7,
    "c": 5.6,
    "f": 0.1
   },
   {
    "key": "olives",
    "ar": "زيتون أخضر",
    "g": 60,
    "kcal": 87.0,
    "p": 0.6,
    "c": 2.3,
    "f": 9.2
   },
   {
    "key": "feta",
    "ar": "جبن فيتا",
    "g": 80,
    "kcal": 212.0,
    "p": 11.4,
    "c": 3.1,
    "f": 17.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 25,
    "kcal": 221.0,
    "p": 0.0,
    "c": 0.0,
    "f": 25.0
   },
   {
    "key": "oregano",
    "ar": "أوريغانو",
    "g": 2,
    "kcal": 5.3,
    "p": 0.2,
    "c": 1.4,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 2,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 317,
  "protein": 8,
  "carbs": 16,
  "fat": 26,
  "fiber": 4
 },
 {
  "id": "caesar-chicken",
  "name": "سلطة سيزر بالدجاج",
  "blurb": "خس روماني مع دجاج مشوي وخبز محمّص وصلصة سيزر بالبارميزان.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "عالي البروتين",
   "سريع"
  ],
  "servings": 2,
  "time": 20,
  "img": "assets/img/dish-caesar-salad.jpg",
  "alt": "سلطة سيزر بالدجاج",
  "method": "اشوي الدجاج وقطّعو. خلّط المايونيز والليمون والثوم والبارميزان، وخلّط مع الخس والخبز.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "lettuce",
    "ar": "خس",
    "g": 200,
    "kcal": 28.0,
    "p": 1.8,
    "c": 6.0,
    "f": 0.2
   },
   {
    "key": "chicken_breast",
    "ar": "صدور دجاج",
    "g": 200,
    "kcal": 330.0,
    "p": 62.0,
    "c": 0.0,
    "f": 7.2
   },
   {
    "key": "bread_whole",
    "ar": "خبز كامل",
    "g": 50,
    "kcal": 126.0,
    "p": 6.2,
    "c": 21.4,
    "f": 1.8
   },
   {
    "key": "parmesan",
    "ar": "جبن بارميزان",
    "g": 30,
    "kcal": 126.0,
    "p": 8.5,
    "c": 4.2,
    "f": 8.3
   },
   {
    "key": "mayonnaise",
    "ar": "مايونيز",
    "g": 40,
    "kcal": 272.0,
    "p": 0.4,
    "c": 0.2,
    "f": 29.9
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 15,
    "kcal": 3.3,
    "p": 0.0,
    "c": 1.0,
    "f": 0.0
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 5,
    "kcal": 7.5,
    "p": 0.3,
    "c": 1.7,
    "f": 0.0
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   }
  ],
  "kcal": 491,
  "protein": 40,
  "carbs": 17,
  "fat": 29,
  "fiber": 3
 },
 {
  "id": "tabbouleh",
  "name": "تبولة",
  "blurb": "بقدونس وطماطم وخيار ونعنع مع كسكس وليمون.",
  "slots": [
   "lunch",
   "snack"
  ],
  "tags": [
   "شرقي",
   "نباتي",
   "سريع"
  ],
  "servings": 4,
  "time": 20,
  "img": "assets/img/dish-tabbouleh.jpg",
  "alt": "تبولة",
  "method": "قطّع البقدونس والطماطم والخيار والنعنع، زيد الكسكس والليمون والزيت، وخلّط.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 150,
    "kcal": 54.0,
    "p": 4.5,
    "c": 9.5,
    "f": 1.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 250,
    "kcal": 45.0,
    "p": 2.3,
    "c": 9.8,
    "f": 0.5
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 150,
    "kcal": 22.5,
    "p": 1.1,
    "c": 5.4,
    "f": 0.2
   },
   {
    "key": "mint",
    "ar": "نعنع",
    "g": 20,
    "kcal": 14.0,
    "p": 0.8,
    "c": 3.0,
    "f": 0.2
   },
   {
    "key": "couscous",
    "ar": "كسكس مطبوخ",
    "g": 150,
    "kcal": 168.0,
    "p": 5.7,
    "c": 34.8,
    "f": 0.3
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 30,
    "kcal": 265.2,
    "p": 0.0,
    "c": 0.0,
    "f": 30.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 30,
    "kcal": 6.6,
    "p": 0.1,
    "c": 2.1,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 144,
  "protein": 4,
  "carbs": 16,
  "fat": 8,
  "fiber": 3
 },
 {
  "id": "spaghetti-bolognese",
  "name": "سباغيتي بولونيز",
  "blurb": "معكرونة بصلصة لحم مفروم وطماطم مطبوخة ببطء.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "إيطالي",
   "عالي البروتين"
  ],
  "servings": 3,
  "time": 40,
  "img": "assets/img/dish-spaghetti-bolognese.jpg",
  "alt": "سباغيتي بولونيز",
  "method": "شوّح البصل والثوم، زيد اللحم المفروم حتى يحمارّ، زيد الطماطم والمركز والأوريغانو، وطيّب 25 دقيقة. قدّم مع المعكرونة.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "pasta_dry",
    "ar": "معكرونة جافة",
    "g": 250,
    "kcal": 927.5,
    "p": 32.5,
    "c": 186.8,
    "f": 3.8
   },
   {
    "key": "ground_beef",
    "ar": "لحم مفروم",
    "g": 300,
    "kcal": 696.0,
    "p": 73.8,
    "c": 0.0,
    "f": 42.0
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 400,
    "kcal": 72.0,
    "p": 3.6,
    "c": 15.6,
    "f": 0.8
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 100,
    "kcal": 40.0,
    "p": 1.1,
    "c": 9.3,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 10,
    "kcal": 14.9,
    "p": 0.6,
    "c": 3.3,
    "f": 0.1
   },
   {
    "key": "tomato_paste",
    "ar": "مركز طماطم",
    "g": 30,
    "kcal": 24.6,
    "p": 1.3,
    "c": 5.7,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 20,
    "kcal": 176.8,
    "p": 0.0,
    "c": 0.0,
    "f": 20.0
   },
   {
    "key": "oregano",
    "ar": "أوريغانو",
    "g": 3,
    "kcal": 8.0,
    "p": 0.3,
    "c": 2.1,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 653,
  "protein": 38,
  "carbs": 74,
  "fat": 22,
  "fiber": 6
 },
 {
  "id": "fried-rice",
  "name": "أرز مقلي بالخضر والبيض",
  "blurb": "أرز مطبوخ مقلي بالبيض والبازلاء والجزر وصوص الصويا.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "آسيوي",
   "سريع"
  ],
  "servings": 3,
  "time": 20,
  "img": "assets/img/dish-fried-rice.jpg",
  "alt": "أرز مقلي بالخضر والبيض",
  "method": "سخّن الزيت، اقلِ البيض، زيد الخضر، من بعد الأرز البارد وصوص الصويا وزيت السمسم، وقلّب على نار قوية.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 450,
    "kcal": 585.0,
    "p": 12.2,
    "c": 126.9,
    "f": 1.4
   },
   {
    "key": "egg",
    "ar": "بيض",
    "g": 100,
    "kcal": 143.0,
    "p": 12.6,
    "c": 0.7,
    "f": 9.5
   },
   {
    "key": "peas",
    "ar": "بازلاء",
    "g": 100,
    "kcal": 84.0,
    "p": 5.4,
    "c": 15.6,
    "f": 0.2
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 100,
    "kcal": 41.0,
    "p": 0.9,
    "c": 9.6,
    "f": 0.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 80,
    "kcal": 32.0,
    "p": 0.9,
    "c": 7.4,
    "f": 0.1
   },
   {
    "key": "soy_sauce",
    "ar": "صوص الصويا",
    "g": 30,
    "kcal": 17.1,
    "p": 2.7,
    "c": 1.7,
    "f": 0.1
   },
   {
    "key": "sesame_oil",
    "ar": "زيت السمسم",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 8,
    "kcal": 11.9,
    "p": 0.5,
    "c": 2.6,
    "f": 0.0
   }
  ],
  "kcal": 334,
  "protein": 12,
  "carbs": 55,
  "fat": 7,
  "fiber": 4
 },
 {
  "id": "chicken-biryani",
  "name": "برياني بالدجاج",
  "blurb": "أرز بالدجاج والزبادي والبهارات الهندية.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "هندي",
   "عالي البروتين"
  ],
  "servings": 4,
  "time": 60,
  "img": "assets/img/dish-biryani.jpg",
  "alt": "برياني بالدجاج",
  "method": "تبّل الدجاج بالزبادي والبهارات، شوّح البصل، رتّب الأرز فوق الدجاج مع الماء وطيّب 25 دقيقة مغطى، وزيّن بالكزبر.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 400,
    "kcal": 520.0,
    "p": 10.8,
    "c": 112.8,
    "f": 1.2
   },
   {
    "key": "chicken_thigh",
    "ar": "أفخاذ دجاج",
    "g": 600,
    "kcal": 1074.0,
    "p": 148.8,
    "c": 0.0,
    "f": 49.2
   },
   {
    "key": "yogurt",
    "ar": "زبادي",
    "g": 150,
    "kcal": 91.5,
    "p": 5.3,
    "c": 7.1,
    "f": 4.8
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 150,
    "kcal": 60.0,
    "p": 1.7,
    "c": 14.0,
    "f": 0.2
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 15,
    "kcal": 22.4,
    "p": 1.0,
    "c": 5.0,
    "f": 0.1
   },
   {
    "key": "ginger",
    "ar": "سكينجبير",
    "g": 10,
    "kcal": 33.5,
    "p": 0.9,
    "c": 7.2,
    "f": 0.4
   },
   {
    "key": "turmeric",
    "ar": "كركم",
    "g": 3,
    "kcal": 9.4,
    "p": 0.3,
    "c": 2.0,
    "f": 0.1
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 4,
    "kcal": 15.0,
    "p": 0.7,
    "c": 1.8,
    "f": 0.9
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 4,
    "kcal": 11.3,
    "p": 0.6,
    "c": 2.2,
    "f": 0.5
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 30,
    "kcal": 265.2,
    "p": 0.0,
    "c": 0.0,
    "f": 30.0
   },
   {
    "key": "cilantro",
    "ar": "كزبر",
    "g": 20,
    "kcal": 4.6,
    "p": 0.4,
    "c": 0.7,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 6,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 527,
  "protein": 43,
  "carbs": 38,
  "fat": 22,
  "fiber": 2
 },
 {
  "id": "lentil-soup",
  "name": "شوربة العدس",
  "blurb": "عدس بالجزر والبصل والكمون، مع ليمون فوقه.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "نباتي",
   "سريع"
  ],
  "servings": 4,
  "time": 35,
  "img": "assets/img/dish-lentil-soup.jpg",
  "alt": "شوربة العدس",
  "method": "شوّح البصل والجزر والكرفس والثوم، زيد العدس والطماطم والكمون والماء، وطيّب 25 دقيقة، وخلّط إلا بغيت.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "lentils",
    "ar": "عدس مسلوق",
    "g": 300,
    "kcal": 348.0,
    "p": 27.0,
    "c": 60.3,
    "f": 1.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 120,
    "kcal": 48.0,
    "p": 1.3,
    "c": 11.2,
    "f": 0.1
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 100,
    "kcal": 41.0,
    "p": 0.9,
    "c": 9.6,
    "f": 0.2
   },
   {
    "key": "celery",
    "ar": "كرفس",
    "g": 60,
    "kcal": 8.4,
    "p": 0.4,
    "c": 1.8,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 10,
    "kcal": 14.9,
    "p": 0.6,
    "c": 3.3,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 20,
    "kcal": 176.8,
    "p": 0.0,
    "c": 0.0,
    "f": 20.0
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 3,
    "kcal": 11.3,
    "p": 0.5,
    "c": 1.3,
    "f": 0.7
   },
   {
    "key": "tomato_paste",
    "ar": "مركز طماطم",
    "g": 20,
    "kcal": 16.4,
    "p": 0.9,
    "c": 3.8,
    "f": 0.1
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 15,
    "kcal": 3.3,
    "p": 0.0,
    "c": 1.0,
    "f": 0.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 167,
  "protein": 8,
  "carbs": 23,
  "fat": 6,
  "fiber": 8
 },
 {
  "id": "minestrone",
  "name": "شوربة مينستروني",
  "blurb": "شوربة خضر إيطالية بالفاصوليا والمعكرونة الصغيرة.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "إيطالي",
   "نباتي"
  ],
  "servings": 4,
  "time": 40,
  "img": "assets/img/dish-minestrone.jpg",
  "alt": "شوربة مينستروني",
  "method": "شوّح البصل والجزر والكرفس، زيد الطماطم والفاصوليا والكوسة والماء، وطيّب 20 دقيقة، وزيد المعكرونة آخر 10 دقائق.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "white_beans",
    "ar": "لوبيا بيضاء مسلوقة",
    "g": 200,
    "kcal": 278.0,
    "p": 19.4,
    "c": 50.2,
    "f": 0.6
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 300,
    "kcal": 54.0,
    "p": 2.7,
    "c": 11.7,
    "f": 0.6
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 120,
    "kcal": 49.2,
    "p": 1.1,
    "c": 11.5,
    "f": 0.2
   },
   {
    "key": "celery",
    "ar": "كرفس",
    "g": 60,
    "kcal": 8.4,
    "p": 0.4,
    "c": 1.8,
    "f": 0.1
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 100,
    "kcal": 40.0,
    "p": 1.1,
    "c": 9.3,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 10,
    "kcal": 14.9,
    "p": 0.6,
    "c": 3.3,
    "f": 0.1
   },
   {
    "key": "zucchini",
    "ar": "كوسة",
    "g": 150,
    "kcal": 25.5,
    "p": 1.8,
    "c": 4.7,
    "f": 0.5
   },
   {
    "key": "pasta_dry",
    "ar": "معكرونة جافة",
    "g": 60,
    "kcal": 222.6,
    "p": 7.8,
    "c": 44.8,
    "f": 0.9
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 20,
    "kcal": 176.8,
    "p": 0.0,
    "c": 0.0,
    "f": 20.0
   },
   {
    "key": "oregano",
    "ar": "أوريغانو",
    "g": 2,
    "kcal": 5.3,
    "p": 0.2,
    "c": 1.4,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 219,
  "protein": 9,
  "carbs": 35,
  "fat": 6,
  "fiber": 7
 },
 {
  "id": "chicken-noodle-soup",
  "name": "شوربة الدجاج بالشعرية",
  "blurb": "مرقة دجاج صافية بالجزر والكرفس والشعرية. دوا الروح.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "عالي البروتين"
  ],
  "servings": 4,
  "time": 40,
  "img": "assets/img/dish-chicken-soup.jpg",
  "alt": "شوربة الدجاج بالشعرية",
  "method": "طيّب الدجاج مع البصل والجزر والكرفس 25 دقيقة، فتّت الدجاج، زيد الشعرية وطيّب 8 دقائق، ورشّ البقدونس.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chicken_breast",
    "ar": "صدور دجاج",
    "g": 400,
    "kcal": 660.0,
    "p": 124.0,
    "c": 0.0,
    "f": 14.4
   },
   {
    "key": "pasta_dry",
    "ar": "معكرونة جافة",
    "g": 80,
    "kcal": 296.8,
    "p": 10.4,
    "c": 59.8,
    "f": 1.2
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 120,
    "kcal": 49.2,
    "p": 1.1,
    "c": 11.5,
    "f": 0.2
   },
   {
    "key": "celery",
    "ar": "كرفس",
    "g": 60,
    "kcal": 8.4,
    "p": 0.4,
    "c": 1.8,
    "f": 0.1
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 100,
    "kcal": 40.0,
    "p": 1.1,
    "c": 9.3,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 8,
    "kcal": 11.9,
    "p": 0.5,
    "c": 2.6,
    "f": 0.0
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 15,
    "kcal": 5.4,
    "p": 0.5,
    "c": 0.9,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 301,
  "protein": 34,
  "carbs": 22,
  "fat": 8,
  "fiber": 2
 },
 {
  "id": "chana-masala",
  "name": "حمص بالكاري (شانا ماسالا)",
  "blurb": "حمص فمرقة طماطم بالبهارات الهندية. نباتي ورخيص.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "هندي",
   "نباتي"
  ],
  "servings": 4,
  "time": 35,
  "img": "assets/img/dish-chana-masala.jpg",
  "alt": "حمص بالكاري (شانا ماسالا)",
  "method": "شوّح البصل والثوم والزنجبيل، زيد الطماطم والبهارات، من بعد الحمص وقليل من الماء وطيّب 20 دقيقة، ورشّ الكزبر.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 500,
    "kcal": 820.0,
    "p": 44.5,
    "c": 137.0,
    "f": 13.0
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 400,
    "kcal": 72.0,
    "p": 3.6,
    "c": 15.6,
    "f": 0.8
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 150,
    "kcal": 60.0,
    "p": 1.7,
    "c": 14.0,
    "f": 0.2
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 15,
    "kcal": 22.4,
    "p": 1.0,
    "c": 5.0,
    "f": 0.1
   },
   {
    "key": "ginger",
    "ar": "سكينجبير",
    "g": 10,
    "kcal": 33.5,
    "p": 0.9,
    "c": 7.2,
    "f": 0.4
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 4,
    "kcal": 15.0,
    "p": 0.7,
    "c": 1.8,
    "f": 0.9
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 4,
    "kcal": 11.3,
    "p": 0.6,
    "c": 2.2,
    "f": 0.5
   },
   {
    "key": "turmeric",
    "ar": "كركم",
    "g": 3,
    "kcal": 9.4,
    "p": 0.3,
    "c": 2.0,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 25,
    "kcal": 221.0,
    "p": 0.0,
    "c": 0.0,
    "f": 25.0
   },
   {
    "key": "cilantro",
    "ar": "كزبر",
    "g": 20,
    "kcal": 4.6,
    "p": 0.4,
    "c": 0.7,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 317,
  "protein": 13,
  "carbs": 46,
  "fat": 10,
  "fiber": 12
 },
 {
  "id": "stir-fry-tofu",
  "name": "ستير فراي توفو بالخضر",
  "blurb": "توفو مقلّي مع بروكلي وجزر وفلفل وصوص الصويا فوق أرز.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "آسيوي",
   "نباتي",
   "سريع"
  ],
  "servings": 2,
  "time": 20,
  "img": "assets/img/dish-stir-fry-tofu.jpg",
  "alt": "ستير فراي توفو بالخضر",
  "method": "قلّي التوفو حتى يحمارّ، زيد الخضر والثوم والزنجبيل، زيد صوص الصويا وزيت السمسم، وقدّمو فوق الأرز.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "tofu",
    "ar": "توفو",
    "g": 250,
    "kcal": 195.0,
    "p": 22.5,
    "c": 7.3,
    "f": 10.5
   },
   {
    "key": "broccoli",
    "ar": "بروكلي",
    "g": 150,
    "kcal": 52.5,
    "p": 3.6,
    "c": 10.8,
    "f": 0.6
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 100,
    "kcal": 41.0,
    "p": 0.9,
    "c": 9.6,
    "f": 0.2
   },
   {
    "key": "green_pepper",
    "ar": "فلفل أخضر",
    "g": 100,
    "kcal": 20.0,
    "p": 0.9,
    "c": 4.6,
    "f": 0.2
   },
   {
    "key": "soy_sauce",
    "ar": "صوص الصويا",
    "g": 25,
    "kcal": 14.3,
    "p": 2.3,
    "c": 1.4,
    "f": 0.1
   },
   {
    "key": "sesame_oil",
    "ar": "زيت السمسم",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 8,
    "kcal": 11.9,
    "p": 0.5,
    "c": 2.6,
    "f": 0.0
   },
   {
    "key": "ginger",
    "ar": "سكينجبير",
    "g": 5,
    "kcal": 16.8,
    "p": 0.5,
    "c": 3.6,
    "f": 0.2
   },
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 300,
    "kcal": 390.0,
    "p": 8.1,
    "c": 84.6,
    "f": 0.9
   }
  ],
  "kcal": 415,
  "protein": 20,
  "carbs": 62,
  "fat": 11,
  "fiber": 7
 },
 {
  "id": "chili-con-carne",
  "name": "تشيلي كون كارني",
  "blurb": "لحم مفروم وفاصوليا حمراء وطماطم بالكمون والفلفل الحار.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "أمريكي",
   "عالي البروتين"
  ],
  "servings": 4,
  "time": 45,
  "img": "assets/img/dish-chili-con-carne.jpg",
  "alt": "تشيلي كون كارني",
  "method": "شوّح البصل والثوم، زيد اللحم، من بعد الطماطم والمركز والبهارات والفاصوليا، وطيّب 30 دقيقة.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "ground_beef",
    "ar": "لحم مفروم",
    "g": 400,
    "kcal": 928.0,
    "p": 98.4,
    "c": 0.0,
    "f": 56.0
   },
   {
    "key": "kidney_beans",
    "ar": "فاصوليا حمراء",
    "g": 400,
    "kcal": 508.0,
    "p": 34.8,
    "c": 91.2,
    "f": 2.0
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 400,
    "kcal": 72.0,
    "p": 3.6,
    "c": 15.6,
    "f": 0.8
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 150,
    "kcal": 60.0,
    "p": 1.7,
    "c": 14.0,
    "f": 0.2
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 12,
    "kcal": 17.9,
    "p": 0.8,
    "c": 4.0,
    "f": 0.1
   },
   {
    "key": "tomato_paste",
    "ar": "مركز طماطم",
    "g": 30,
    "kcal": 24.6,
    "p": 1.3,
    "c": 5.7,
    "f": 0.2
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 4,
    "kcal": 15.0,
    "p": 0.7,
    "c": 1.8,
    "f": 0.9
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 5,
    "kcal": 14.1,
    "p": 0.7,
    "c": 2.7,
    "f": 0.6
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 20,
    "kcal": 176.8,
    "p": 0.0,
    "c": 0.0,
    "f": 20.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 454,
  "protein": 36,
  "carbs": 34,
  "fat": 20,
  "fiber": 9
 },
 {
  "id": "risotto",
  "name": "ريزوتو بالمشروم",
  "blurb": "أرز كريمي بالمشروم والبارميزان والزبدة.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "إيطالي",
   "نباتي"
  ],
  "servings": 3,
  "time": 35,
  "img": "assets/img/dish-risotto.jpg",
  "alt": "ريزوتو بالمشروم",
  "method": "شوّح البصل والمشروم، زيد الأرز وقلّب، زيد الماء سخون شوية بشوية 20 دقيقة، وآخر شي الزبدة والبارميزان.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 250,
    "kcal": 325.0,
    "p": 6.8,
    "c": 70.5,
    "f": 0.8
   },
   {
    "key": "mushrooms",
    "ar": "مشروم",
    "g": 200,
    "kcal": 56.0,
    "p": 4.4,
    "c": 10.6,
    "f": 1.0
   },
   {
    "key": "parmesan",
    "ar": "جبن بارميزان",
    "g": 40,
    "kcal": 168.0,
    "p": 11.4,
    "c": 5.6,
    "f": 11.1
   },
   {
    "key": "butter",
    "ar": "زبدة",
    "g": 30,
    "kcal": 215.1,
    "p": 0.2,
    "c": 0.0,
    "f": 24.3
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 100,
    "kcal": 40.0,
    "p": 1.1,
    "c": 9.3,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 312,
  "protein": 8,
  "carbs": 32,
  "fat": 17,
  "fiber": 2
 },
 {
  "id": "hummus",
  "name": "حمص بطحينة",
  "blurb": "حمص مهروس بالطحينة والليمون والثوم مع زيت زيتون.",
  "slots": [
   "snack",
   "lunch"
  ],
  "tags": [
   "شرقي",
   "نباتي",
   "سريع"
  ],
  "servings": 4,
  "time": 15,
  "img": "assets/img/dish-hummus.jpg",
  "alt": "حمص بطحينة",
  "method": "خلّط الحمص مع الطحينة والليمون والثوم والكمون وقليل من الماء حتى يولي كريمي، وزيّد الزيت.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 400,
    "kcal": 656.0,
    "p": 35.6,
    "c": 109.6,
    "f": 10.4
   },
   {
    "key": "tahini",
    "ar": "طحينة",
    "g": 80,
    "kcal": 476.0,
    "p": 13.6,
    "c": 17.0,
    "f": 43.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 40,
    "kcal": 8.8,
    "p": 0.1,
    "c": 2.8,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 10,
    "kcal": 14.9,
    "p": 0.6,
    "c": 3.3,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 30,
    "kcal": 265.2,
    "p": 0.0,
    "c": 0.0,
    "f": 30.0
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 3,
    "kcal": 11.3,
    "p": 0.5,
    "c": 1.3,
    "f": 0.7
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 358,
  "protein": 13,
  "carbs": 34,
  "fat": 21,
  "fiber": 10
 },
 {
  "id": "falafel",
  "name": "فلافل",
  "blurb": "أقراص حمص بالكزبر والكمون، مقليّة، كتتقدّم فخبز مع سلطة.",
  "slots": [
   "lunch",
   "snack"
  ],
  "tags": [
   "شرقي",
   "نباتي"
  ],
  "servings": 4,
  "time": 40,
  "img": "assets/img/dish-falafel.jpg",
  "alt": "فلافل",
  "method": "اخلط الحمص مع البصل والثوم والكزبر والتوابل، زيد الدقيق، شكّل أقراص واقليها.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 300,
    "kcal": 492.0,
    "p": 26.7,
    "c": 82.2,
    "f": 7.8
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 100,
    "kcal": 40.0,
    "p": 1.1,
    "c": 9.3,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 10,
    "kcal": 14.9,
    "p": 0.6,
    "c": 3.3,
    "f": 0.1
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 30,
    "kcal": 10.8,
    "p": 0.9,
    "c": 1.9,
    "f": 0.2
   },
   {
    "key": "cilantro",
    "ar": "كزبر",
    "g": 30,
    "kcal": 6.9,
    "p": 0.6,
    "c": 1.1,
    "f": 0.2
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 5,
    "kcal": 18.8,
    "p": 0.9,
    "c": 2.2,
    "f": 1.1
   },
   {
    "key": "flour_white",
    "ar": "دقيق أبيض",
    "g": 30,
    "kcal": 109.2,
    "p": 3.1,
    "c": 22.9,
    "f": 0.3
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 60,
    "kcal": 530.4,
    "p": 0.0,
    "c": 0.0,
    "f": 60.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 4,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 306,
  "protein": 8,
  "carbs": 31,
  "fat": 17,
  "fiber": 7
 },
 {
  "id": "yogurt-oats",
  "name": "زبادي يوناني بالشوفان والتوت",
  "blurb": "زبادي يوناني مع شوفان وتوت وعسلة. فطور بارد بتحضير دقيقتين.",
  "slots": [
   "breakfast",
   "snack"
  ],
  "tags": [
   "فطور",
   "عالي البروتين",
   "سريع"
  ],
  "servings": 1,
  "time": 5,
  "img": "assets/img/meal-10.jpg",
  "alt": "زبادي يوناني بالشوفان والتوت",
  "method": "حط الزبادي فبول، زيد الشوفان والتوت والعسلة والقرفة.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "greek_yogurt",
    "ar": "زبادي يوناني",
    "g": 200,
    "kcal": 194.0,
    "p": 18.0,
    "c": 8.0,
    "f": 10.0
   },
   {
    "key": "oats",
    "ar": "شوفان",
    "g": 40,
    "kcal": 151.6,
    "p": 5.3,
    "c": 27.1,
    "f": 2.6
   },
   {
    "key": "blueberries",
    "ar": "توت أزرق",
    "g": 50,
    "kcal": 28.5,
    "p": 0.4,
    "c": 7.3,
    "f": 0.2
   },
   {
    "key": "strawberries",
    "ar": "فراولة",
    "g": 50,
    "kcal": 16.0,
    "p": 0.4,
    "c": 3.9,
    "f": 0.2
   },
   {
    "key": "honey",
    "ar": "عسل",
    "g": 10,
    "kcal": 30.4,
    "p": 0.0,
    "c": 8.2,
    "f": 0.0
   }
  ],
  "kcal": 420,
  "protein": 24,
  "carbs": 54,
  "fat": 13,
  "fiber": 6
 },
 {
  "id": "shakshuka",
  "name": "شكشوكة بالبيض",
  "blurb": "بيض مطبوخ في صلصة طماطم وفلفل بالكمون.",
  "slots": [
   "breakfast",
   "dinner"
  ],
  "tags": [
   "شرقي",
   "نباتي",
   "سريع"
  ],
  "servings": 2,
  "time": 25,
  "img": "assets/img/meal-8.jpg",
  "alt": "شكشوكة بالبيض",
  "method": "شوّح الفلفل والبصل والثوم، زيد الطماطم والكمون والتحميرة، طيّب 10 دقائق، وكسّر البيض فوقها وغطّي.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "egg",
    "ar": "بيض",
    "g": 150,
    "kcal": 214.5,
    "p": 18.9,
    "c": 1.1,
    "f": 14.3
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 400,
    "kcal": 72.0,
    "p": 3.6,
    "c": 15.6,
    "f": 0.8
   },
   {
    "key": "green_pepper",
    "ar": "فلفل أخضر",
    "g": 100,
    "kcal": 20.0,
    "p": 0.9,
    "c": 4.6,
    "f": 0.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 80,
    "kcal": 32.0,
    "p": 0.9,
    "c": 7.4,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 8,
    "kcal": 11.9,
    "p": 0.5,
    "c": 2.6,
    "f": 0.0
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 20,
    "kcal": 176.8,
    "p": 0.0,
    "c": 0.0,
    "f": 20.0
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 2,
    "kcal": 7.5,
    "p": 0.4,
    "c": 0.9,
    "f": 0.4
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 3,
    "kcal": 8.5,
    "p": 0.4,
    "c": 1.6,
    "f": 0.4
   },
   {
    "key": "cilantro",
    "ar": "كزبر",
    "g": 10,
    "kcal": 2.3,
    "p": 0.2,
    "c": 0.4,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 273,
  "protein": 13,
  "carbs": 17,
  "fat": 18,
  "fiber": 5
 },
 {
  "id": "fruit-bowl",
  "name": "بول فواكه باللوز",
  "blurb": "موز وتفاح وكيوي وتمر مع لوز وعسلة.",
  "slots": [
   "breakfast",
   "snack"
  ],
  "tags": [
   "فطور",
   "نباتي",
   "سريع"
  ],
  "servings": 1,
  "time": 5,
  "img": "assets/img/meal-4.jpg",
  "alt": "بول فواكه باللوز",
  "method": "قطّع الفواكه، زيد التمر واللوز والعسلة.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "banana",
    "ar": "موز",
    "g": 100,
    "kcal": 89.0,
    "p": 1.1,
    "c": 22.8,
    "f": 0.3
   },
   {
    "key": "kiwi",
    "ar": "كيوي",
    "g": 100,
    "kcal": 61.0,
    "p": 1.1,
    "c": 14.7,
    "f": 0.5
   },
   {
    "key": "apple",
    "ar": "تفاح",
    "g": 100,
    "kcal": 59.0,
    "p": 0.3,
    "c": 14.1,
    "f": 0.2
   },
   {
    "key": "dates",
    "ar": "تمر",
    "g": 30,
    "kcal": 83.1,
    "p": 0.5,
    "c": 22.5,
    "f": 0.0
   },
   {
    "key": "almonds",
    "ar": "لوز",
    "g": 20,
    "kcal": 115.8,
    "p": 4.2,
    "c": 4.3,
    "f": 10.0
   },
   {
    "key": "honey",
    "ar": "عسل",
    "g": 10,
    "kcal": 30.4,
    "p": 0.0,
    "c": 8.2,
    "f": 0.0
   }
  ],
  "kcal": 438,
  "protein": 7,
  "carbs": 87,
  "fat": 11,
  "fiber": 12
 },
 {
  "id": "quinoa-bowl",
  "name": "سلطة كينوا بالحمص",
  "blurb": "كينوا وخمص وخيار وطماطم وأفوكادو بصلصة ليمون.",
  "slots": [
   "lunch",
   "snack"
  ],
  "tags": [
   "نباتي",
   "سريع"
  ],
  "servings": 3,
  "time": 20,
  "img": "assets/img/meal-9.jpg",
  "alt": "سلطة كينوا بالحمص",
  "method": "طيّب الكينوا، خلّطها مع الحمص والخضر، وزيد الزيت والليمون والبقدونس.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "quinoa",
    "ar": "كينوا مطبوخة",
    "g": 300,
    "kcal": 360.0,
    "p": 13.2,
    "c": 63.9,
    "f": 5.7
   },
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 150,
    "kcal": 246.0,
    "p": 13.4,
    "c": 41.1,
    "f": 3.9
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 100,
    "kcal": 15.0,
    "p": 0.7,
    "c": 3.6,
    "f": 0.1
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 150,
    "kcal": 27.0,
    "p": 1.4,
    "c": 5.9,
    "f": 0.3
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 100,
    "kcal": 160.0,
    "p": 2.0,
    "c": 8.5,
    "f": 14.7
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 20,
    "kcal": 4.4,
    "p": 0.1,
    "c": 1.4,
    "f": 0.0
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 15,
    "kcal": 5.4,
    "p": 0.5,
    "c": 0.9,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 317,
  "protein": 10,
  "carbs": 42,
  "fat": 13,
  "fiber": 10
 },
 {
  "id": "tuna-pasta",
  "name": "معكرونة بالتونة",
  "blurb": "معكرونة كاملة السمرة مع تونة وطماطم وزيت زيتون.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "بحري",
   "سريع"
  ],
  "servings": 2,
  "time": 15,
  "img": "assets/img/meal-3.jpg",
  "alt": "معكرونة بالتونة",
  "method": "طيّب المعكرونة. شوّح البصل والثوم والطماطم، زيد التونة والزيت، وخلّط.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "pasta_dry",
    "ar": "معكرونة جافة",
    "g": 180,
    "kcal": 667.8,
    "p": 23.4,
    "c": 134.5,
    "f": 2.7
   },
   {
    "key": "tuna_water",
    "ar": "تونة في الماء",
    "g": 240,
    "kcal": 307.2,
    "p": 56.6,
    "c": 0.0,
    "f": 7.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 200,
    "kcal": 36.0,
    "p": 1.8,
    "c": 7.8,
    "f": 0.4
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 80,
    "kcal": 32.0,
    "p": 0.9,
    "c": 7.4,
    "f": 0.1
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 8,
    "kcal": 11.9,
    "p": 0.5,
    "c": 2.6,
    "f": 0.0
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 594,
  "protein": 42,
  "carbs": 76,
  "fat": 13,
  "fiber": 5
 },
 {
  "id": "chicken-rice",
  "name": "دجاج مشوي مع أرز بني وكوسة",
  "blurb": "صدر دجاج مشوي مع أرز بني وكوسة مشوية.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "عالي البروتين"
  ],
  "servings": 1,
  "time": 30,
  "img": "assets/img/meal-7.jpg",
  "alt": "دجاج مشوي مع أرز بني وكوسة",
  "method": "تبّل الدجاج واشويه 15 دقيقة، طيّب الأرز، واشوي الكوسة مع شوية زيت.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chicken_breast",
    "ar": "صدور دجاج",
    "g": 180,
    "kcal": 297.0,
    "p": 55.8,
    "c": 0.0,
    "f": 6.5
   },
   {
    "key": "rice_brown",
    "ar": "أرز بني مطبوخ",
    "g": 200,
    "kcal": 246.0,
    "p": 5.4,
    "c": 51.2,
    "f": 2.0
   },
   {
    "key": "zucchini",
    "ar": "كوسة",
    "g": 100,
    "kcal": 17.0,
    "p": 1.2,
    "c": 3.1,
    "f": 0.3
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 2,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 648,
  "protein": 62,
  "carbs": 54,
  "fat": 19,
  "fiber": 4
 },
 {
  "id": "fish-salad",
  "name": "حوت مشوي مع سلطة وخبز كامل",
  "blurb": "فيليه حوت مشوي بالليمون والكمون مع سلطة خضراء وخبز كامل.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "بحري",
   "عالي البروتين"
  ],
  "servings": 2,
  "time": 25,
  "img": "assets/img/meal-2.jpg",
  "alt": "حوت مشوي مع سلطة وخبز كامل",
  "method": "تبّل الحوت بالليمون والكمون والزيت، واشويه 12 دقيقة، وقدّمو مع السلطة والخبز.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "white_fish",
    "ar": "حوت أبيض",
    "g": 300,
    "kcal": 315.0,
    "p": 68.4,
    "c": 0.0,
    "f": 2.7
   },
   {
    "key": "lettuce",
    "ar": "خس",
    "g": 100,
    "kcal": 14.0,
    "p": 0.9,
    "c": 3.0,
    "f": 0.1
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 100,
    "kcal": 18.0,
    "p": 0.9,
    "c": 3.9,
    "f": 0.2
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 100,
    "kcal": 15.0,
    "p": 0.7,
    "c": 3.6,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 20,
    "kcal": 4.4,
    "p": 0.1,
    "c": 1.4,
    "f": 0.0
   },
   {
    "key": "bread_whole",
    "ar": "خبز كامل",
    "g": 60,
    "kcal": 151.2,
    "p": 7.4,
    "c": 25.6,
    "f": 2.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 2,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 325,
  "protein": 39,
  "carbs": 19,
  "fat": 10,
  "fiber": 3
 },
 {
  "id": "sardines-bread",
  "name": "سردين مشوي مع خبز وزيتون",
  "blurb": "سردين مشوي بالكمون والليمون مع خبز كامل وزيتون.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "بحري",
   "سريع"
  ],
  "servings": 2,
  "time": 20,
  "img": "assets/img/meal-6.jpg",
  "alt": "سردين مشوي مع خبز وزيتون",
  "method": "تبّل السردين بالكمون والثوم والليمون، واشويه 8 دقائق، وقدّمو مع الخبز والزيتون.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "sardines",
    "ar": "سردين",
    "g": 300,
    "kcal": 624.0,
    "p": 73.8,
    "c": 0.0,
    "f": 34.2
   },
   {
    "key": "bread_whole",
    "ar": "خبز كامل",
    "g": 120,
    "kcal": 302.4,
    "p": 14.9,
    "c": 51.2,
    "f": 4.2
   },
   {
    "key": "olives",
    "ar": "زيتون أخضر",
    "g": 40,
    "kcal": 58.0,
    "p": 0.4,
    "c": 1.5,
    "f": 6.1
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 20,
    "kcal": 4.4,
    "p": 0.1,
    "c": 1.4,
    "f": 0.0
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 2,
    "kcal": 7.5,
    "p": 0.4,
    "c": 0.9,
    "f": 0.4
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 2,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 542,
  "protein": 45,
  "carbs": 28,
  "fat": 28,
  "fiber": 4
 },
 {
  "id": "stuffed-potato",
  "name": "بطاطا محشية بالجبن والأعشاب",
  "blurb": "نصفان بطاطا مشوية محشية بالجبن والزبادي والبقدونس.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "نباتي"
  ],
  "servings": 2,
  "time": 45,
  "img": "assets/img/meal-5.jpg",
  "alt": "بطاطا محشية بالجبن والأعشاب",
  "method": "اشوي البطاطا 40 دقيقة، نقّيها وحشّيها بالجبن والزبادي والبقدونس، ورجّعها للفرن 5 دقائق.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "potato",
    "ar": "بطاطا مسلوقة",
    "g": 400,
    "kcal": 344.0,
    "p": 6.8,
    "c": 80.0,
    "f": 0.4
   },
   {
    "key": "cheese",
    "ar": "جبن",
    "g": 60,
    "kcal": 214.2,
    "p": 15.0,
    "c": 0.8,
    "f": 17.2
   },
   {
    "key": "greek_yogurt",
    "ar": "زبادي يوناني",
    "g": 40,
    "kcal": 38.8,
    "p": 3.6,
    "c": 1.6,
    "f": 2.0
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 15,
    "kcal": 132.6,
    "p": 0.0,
    "c": 0.0,
    "f": 15.0
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 10,
    "kcal": 3.6,
    "p": 0.3,
    "c": 0.6,
    "f": 0.1
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 3,
    "kcal": 8.5,
    "p": 0.4,
    "c": 1.6,
    "f": 0.4
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 3,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 371,
  "protein": 13,
  "carbs": 42,
  "fat": 18,
  "fiber": 4
 },
 {
  "id": "tagine-chicken",
  "name": "طاجين الدجاج بالليمون والزيتون",
  "blurb": "طاجين دجاج بالزيتون وقشر الليمون المصير. الطبق المغربي الوحيد فاللائحة.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "مغربي",
   "عالي البروتين"
  ],
  "servings": 4,
  "time": 60,
  "img": "assets/img/dish-tagine-chicken.jpg",
  "alt": "طاجين الدجاج بالليمون والزيتون",
  "method": "شوّح البصل والثوم، زيد الدجاج والتوابل، مرّق بقليل من الماء وطيّب 40 دقيقة، وزيد الزيتون والليمون آخر 10 دقائق.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "chicken_thigh",
    "ar": "أفخاذ دجاج",
    "g": 800,
    "kcal": 1432.0,
    "p": 198.4,
    "c": 0.0,
    "f": 65.6
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 250,
    "kcal": 100.0,
    "p": 2.8,
    "c": 23.3,
    "f": 0.3
   },
   {
    "key": "garlic",
    "ar": "ثوم",
    "g": 15,
    "kcal": 22.4,
    "p": 1.0,
    "c": 5.0,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 30,
    "kcal": 265.2,
    "p": 0.0,
    "c": 0.0,
    "f": 30.0
   },
   {
    "key": "olives",
    "ar": "زيتون أخضر",
    "g": 80,
    "kcal": 116.0,
    "p": 0.8,
    "c": 3.0,
    "f": 12.2
   },
   {
    "key": "lemon_peel",
    "ar": "قشر ليمون مصير",
    "g": 15,
    "kcal": 7.1,
    "p": 0.2,
    "c": 2.4,
    "f": 0.0
   },
   {
    "key": "ginger",
    "ar": "سكينجبير",
    "g": 5,
    "kcal": 16.8,
    "p": 0.5,
    "c": 3.6,
    "f": 0.2
   },
   {
    "key": "turmeric",
    "ar": "كركم",
    "g": 3,
    "kcal": 9.4,
    "p": 0.3,
    "c": 2.0,
    "f": 0.1
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 3,
    "kcal": 11.3,
    "p": 0.5,
    "c": 1.3,
    "f": 0.7
   },
   {
    "key": "cilantro",
    "ar": "كزبر",
    "g": 25,
    "kcal": 5.8,
    "p": 0.5,
    "c": 0.9,
    "f": 0.1
   },
   {
    "key": "parsley",
    "ar": "بقدونس",
    "g": 20,
    "kcal": 7.2,
    "p": 0.6,
    "c": 1.3,
    "f": 0.2
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 6,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 498,
  "protein": 51,
  "carbs": 11,
  "fat": 27,
  "fiber": 3
 },
 {
  "id": "couscous-veg",
  "name": "كسكس بالخضر",
  "blurb": "كسكس بالجزر واللفت والقرعة والحمص فمرقة خفيفة.",
  "slots": [
   "lunch",
   "dinner"
  ],
  "tags": [
   "مغربي",
   "نباتي"
  ],
  "servings": 6,
  "time": 75,
  "img": "assets/img/dish-couscous-veg.jpg",
  "alt": "كسكس بالخضر",
  "method": "طيّب الخضر والحمص فمرقة بالطماطم والتوابل 40 دقيقة. فتّت الكسكس وطيّبو بالبخار، وقدّمو بالمرقة.",
  "name_en": null,
  "name_tr": null,
  "estimate": false,
  "ingredients": [
   {
    "key": "couscous",
    "ar": "كسكس مطبوخ",
    "g": 900,
    "kcal": 1008.0,
    "p": 34.2,
    "c": 208.8,
    "f": 1.8
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 250,
    "kcal": 102.5,
    "p": 2.3,
    "c": 24.0,
    "f": 0.5
   },
   {
    "key": "zucchini",
    "ar": "كوسة",
    "g": 250,
    "kcal": 42.5,
    "p": 3.0,
    "c": 7.8,
    "f": 0.8
   },
   {
    "key": "turnip",
    "ar": "لفت",
    "g": 200,
    "kcal": 56.0,
    "p": 1.8,
    "c": 12.8,
    "f": 0.2
   },
   {
    "key": "pumpkin",
    "ar": "قرعة حمراء",
    "g": 250,
    "kcal": 65.0,
    "p": 2.5,
    "c": 16.3,
    "f": 0.3
   },
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 200,
    "kcal": 328.0,
    "p": 17.8,
    "c": 54.8,
    "f": 5.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 200,
    "kcal": 36.0,
    "p": 1.8,
    "c": 7.8,
    "f": 0.4
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 150,
    "kcal": 60.0,
    "p": 1.7,
    "c": 14.0,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 40,
    "kcal": 353.6,
    "p": 0.0,
    "c": 0.0,
    "f": 40.0
   },
   {
    "key": "cumin",
    "ar": "كمون",
    "g": 4,
    "kcal": 15.0,
    "p": 0.7,
    "c": 1.8,
    "f": 0.9
   },
   {
    "key": "turmeric",
    "ar": "كركم",
    "g": 3,
    "kcal": 9.4,
    "p": 0.3,
    "c": 2.0,
    "f": 0.1
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 8,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 346,
  "protein": 11,
  "carbs": 58,
  "fat": 8,
  "fiber": 8
 },
 {
  "id": "tr-toast-avocado-egg",
  "name": "توست أفوكادو بالبيض المخفوق والجرجير",
  "blurb": "خبز عجين مخمّر مع أفوكادو وبيض مخفوق وجرجير وطماطم كرزية.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "سريع",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 12,
  "img": "assets/img/dish-avocado-toast.jpg",
  "alt": "توست أفوكادو بالبيض المخفوق والجرجير",
  "method": "حمّص الخبز، اهرس الأفوكادو بالليمون والملح، حطّ البيض المخفوق والجرجير والطماطم.",
  "name_en": "Sourdough toast with avocado, scrambled egg, rocket & cherry tomatoes",
  "name_tr": "Ekşi maya ekmek • Avokado • Çırpılmış yumurta • Roka & çeri domates",
  "estimate": true,
  "ingredients": [
   {
    "key": "sourdough_bread",
    "ar": "خبز عجين مخمّر",
    "g": 70,
    "kcal": 190.4,
    "p": 7.6,
    "c": 36.3,
    "f": 1.7
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 70,
    "kcal": 112.0,
    "p": 1.4,
    "c": 6.0,
    "f": 10.3
   },
   {
    "key": "egg",
    "ar": "بيض",
    "g": 100,
    "kcal": 143.0,
    "p": 12.6,
    "c": 0.7,
    "f": 9.5
   },
   {
    "key": "arugula",
    "ar": "جرجير",
    "g": 25,
    "kcal": 6.3,
    "p": 0.7,
    "c": 0.9,
    "f": 0.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 80,
    "kcal": 14.4,
    "p": 0.7,
    "c": 3.1,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 5,
    "kcal": 44.2,
    "p": 0.0,
    "c": 0.0,
    "f": 5.0
   },
   {
    "key": "salt",
    "ar": "ملح",
    "g": 1,
    "kcal": 0.0,
    "p": 0.0,
    "c": 0.0,
    "f": 0.0
   }
  ],
  "kcal": 510,
  "protein": 23,
  "carbs": 47,
  "fat": 27,
  "fiber": 8
 },
 {
  "id": "tr-yogurt-bowl-pb",
  "name": "بول زبادي بالشوفان والموز وزبدة الفول السوداني",
  "blurb": "زبادي يوناني بالشوفان والموز والتوت وزبدة الفول السوداني وبزر القرع.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "عالي البروتين",
   "سريع",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 6,
  "img": "assets/img/meal-10.jpg",
  "alt": "بول زبادي بالشوفان والموز وزبدة الفول السوداني",
  "method": "حط الزبادي، زيد الشوفان والموز والتوت، وملعقة زبدة فول سوداني وبزر القرع.",
  "name_en": "Greek yogurt bowl with oats, banana, berries, peanut butter & pumpkin seeds",
  "name_tr": "Süzme yoğurt • Yulaf • Muz • Orman meyveleri • Fıstık ezmesi & kabak çekirdeği",
  "estimate": true,
  "ingredients": [
   {
    "key": "greek_yogurt",
    "ar": "زبادي يوناني",
    "g": 200,
    "kcal": 194.0,
    "p": 18.0,
    "c": 8.0,
    "f": 10.0
   },
   {
    "key": "oats",
    "ar": "شوفان",
    "g": 40,
    "kcal": 151.6,
    "p": 5.3,
    "c": 27.1,
    "f": 2.6
   },
   {
    "key": "banana",
    "ar": "موز",
    "g": 80,
    "kcal": 71.2,
    "p": 0.9,
    "c": 18.2,
    "f": 0.2
   },
   {
    "key": "blueberries",
    "ar": "توت أزرق",
    "g": 60,
    "kcal": 34.2,
    "p": 0.4,
    "c": 8.7,
    "f": 0.2
   },
   {
    "key": "peanut_butter",
    "ar": "زبدة الفول السوداني",
    "g": 15,
    "kcal": 89.7,
    "p": 3.3,
    "c": 3.3,
    "f": 7.7
   },
   {
    "key": "pumpkin_seeds",
    "ar": "بزر القرع",
    "g": 10,
    "kcal": 57.4,
    "p": 3.0,
    "c": 1.5,
    "f": 4.9
   }
  ],
  "kcal": 598,
  "protein": 31,
  "carbs": 67,
  "fat": 26,
  "fiber": 9
 },
 {
  "id": "tr-turkish-breakfast",
  "name": "فطور تركي: بيض مسلوق وجبن أبيض وزيتون",
  "blurb": "طبق فطور تركي: بيض مسلوق وجبن مالح وزيتون وطماطم وخيار وخبز كامل.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 10,
  "img": "assets/img/plate-turkish-breakfast.jpg",
  "alt": "فطور تركي: بيض مسلوق وجبن أبيض وزيتون",
  "method": "سلق البيض، رتّب الجبن والزيتون والخضر فالطبق، وقدّم مع الخبز.",
  "name_en": "Turkish breakfast plate: boiled eggs, white cheese, olives, tomato & cucumber, wholewheat bread",
  "name_tr": "Haşlanmış yumurta • Beyaz peynir • Zeytin • Domates & salatalık • Tam buğday ekmeği",
  "estimate": true,
  "ingredients": [
   {
    "key": "egg",
    "ar": "بيض",
    "g": 100,
    "kcal": 143.0,
    "p": 12.6,
    "c": 0.7,
    "f": 9.5
   },
   {
    "key": "feta",
    "ar": "جبن فيتا",
    "g": 50,
    "kcal": 132.5,
    "p": 7.1,
    "c": 2.0,
    "f": 10.8
   },
   {
    "key": "olives",
    "ar": "زيتون أخضر",
    "g": 30,
    "kcal": 43.5,
    "p": 0.3,
    "c": 1.1,
    "f": 4.6
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 100,
    "kcal": 18.0,
    "p": 0.9,
    "c": 3.9,
    "f": 0.2
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 100,
    "kcal": 15.0,
    "p": 0.7,
    "c": 3.6,
    "f": 0.1
   },
   {
    "key": "bread_whole",
    "ar": "خبز كامل",
    "g": 60,
    "kcal": 151.2,
    "p": 7.4,
    "c": 25.6,
    "f": 2.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 5,
    "kcal": 44.2,
    "p": 0.0,
    "c": 0.0,
    "f": 5.0
   }
  ],
  "kcal": 547,
  "protein": 29,
  "carbs": 37,
  "fat": 32,
  "fiber": 6
 },
 {
  "id": "tr-rye-labneh-salmon",
  "name": "توست شيلم باللبنة والسلمون المدخّن",
  "blurb": "خبز شيلم باللبنة والسلمون المدخّن والأفوكادو والخيار.",
  "slots": [
   "breakfast"
  ],
  "tags": [
   "فطور",
   "بحري",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 8,
  "img": "assets/img/plate-rye-salmon.jpg",
  "alt": "توست شيلم باللبنة والسلمون المدخّن",
  "method": "حمّص الخبز، دهنو باللبنة، حط السلمون والأفوكادو والخيار.",
  "name_en": "Rye toast with labneh, smoked salmon, avocado & cucumber",
  "name_tr": "Tam çavdar ekmeği • Labne • Somon füme • Avokado & salatalık",
  "estimate": true,
  "ingredients": [
   {
    "key": "rye_bread",
    "ar": "خبز الشيلم",
    "g": 70,
    "kcal": 181.3,
    "p": 6.0,
    "c": 33.8,
    "f": 2.3
   },
   {
    "key": "labneh",
    "ar": "لبنة",
    "g": 50,
    "kcal": 48.5,
    "p": 4.5,
    "c": 2.0,
    "f": 2.5
   },
   {
    "key": "smoked_salmon",
    "ar": "سلمون مدخّن",
    "g": 60,
    "kcal": 70.2,
    "p": 11.0,
    "c": 0.0,
    "f": 2.6
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 50,
    "kcal": 80.0,
    "p": 1.0,
    "c": 4.3,
    "f": 7.4
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 60,
    "kcal": 9.0,
    "p": 0.4,
    "c": 2.2,
    "f": 0.1
   }
  ],
  "kcal": 389,
  "protein": 23,
  "carbs": 42,
  "fat": 15,
  "fiber": 8
 },
 {
  "id": "tr-salmon-rice-bowl",
  "name": "بول سلمون مع أرز بسمتي وإدامامي",
  "blurb": "سلمون مشوي فوق أرز بسمتي مع إدامامي وأفوكادو وخيار.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "بحري",
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 25,
  "img": "assets/img/plate-salmon-bowl.jpg",
  "alt": "بول سلمون مع أرز بسمتي وإدامامي",
  "method": "اشوي السلمون، طيّب الأرز والإدامامي، ورتّب الكل فبول مع الأفوكادو والخيار.",
  "name_en": "Salmon bowl with basmati rice, edamame, avocado & cucumber",
  "name_tr": "Somon • Basmati pirinci • Edamame • Avokado & salatalık",
  "estimate": true,
  "ingredients": [
   {
    "key": "smoked_salmon",
    "ar": "سلمون مدخّن",
    "g": 150,
    "kcal": 175.5,
    "p": 27.5,
    "c": 0.0,
    "f": 6.5
   },
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 180,
    "kcal": 234.0,
    "p": 4.9,
    "c": 50.8,
    "f": 0.5
   },
   {
    "key": "edamame",
    "ar": "إدامامي",
    "g": 80,
    "kcal": 96.8,
    "p": 9.5,
    "c": 7.1,
    "f": 4.2
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 60,
    "kcal": 96.0,
    "p": 1.2,
    "c": 5.1,
    "f": 8.8
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 80,
    "kcal": 12.0,
    "p": 0.6,
    "c": 2.9,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 8,
    "kcal": 70.7,
    "p": 0.0,
    "c": 0.0,
    "f": 8.0
   }
  ],
  "kcal": 685,
  "protein": 44,
  "carbs": 66,
  "fat": 28,
  "fiber": 9
 },
 {
  "id": "tr-chicken-quinoa-hummus",
  "name": "دجاج مشوي مع كينوا وحمص وخضر",
  "blurb": "صدر دجاج مشوي مع كينوا وحمص وخضر موسمية.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "عالي البروتين",
   "متوسطي",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 25,
  "img": "assets/img/meal-7.jpg",
  "alt": "دجاج مشوي مع كينوا وحمص وخضر",
  "method": "اشوي الدجاج، طيّب الكينوا، وحط معاهم الحمص والخضر.",
  "name_en": "Grilled chicken with quinoa, hummus & seasonal greens",
  "name_tr": "Izgara tavuk • Kinoa • Humus • Mevsim yeşillikleri",
  "estimate": true,
  "ingredients": [
   {
    "key": "chicken_breast",
    "ar": "صدور دجاج",
    "g": 180,
    "kcal": 297.0,
    "p": 55.8,
    "c": 0.0,
    "f": 6.5
   },
   {
    "key": "quinoa",
    "ar": "كينوا مطبوخة",
    "g": 150,
    "kcal": 180.0,
    "p": 6.6,
    "c": 32.0,
    "f": 2.9
   },
   {
    "key": "hummus_ready",
    "ar": "حمص بالطحينة (جاهز)",
    "g": 60,
    "kcal": 106.2,
    "p": 2.9,
    "c": 12.1,
    "f": 5.2
   },
   {
    "key": "arugula",
    "ar": "جرجير",
    "g": 40,
    "kcal": 10.0,
    "p": 1.0,
    "c": 1.4,
    "f": 0.3
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 80,
    "kcal": 14.4,
    "p": 0.7,
    "c": 3.1,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 8,
    "kcal": 70.7,
    "p": 0.0,
    "c": 0.0,
    "f": 8.0
   }
  ],
  "kcal": 678,
  "protein": 67,
  "carbs": 49,
  "fat": 23,
  "fiber": 8
 },
 {
  "id": "tr-sandwich-labneh-turkey",
  "name": "ساندويتش عجين مخمّر باللبنة والديك الرومي",
  "blurb": "ساندويتش خبز مخمّر باللبنة والديك الرومي والأفوكادو والجرجير.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "سريع",
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 10,
  "img": "assets/img/plate-sandwich-turkey.jpg",
  "alt": "ساندويتش عجين مخمّر باللبنة والديك الرومي",
  "method": "دهن الخبز باللبنة، حط الديك الرومي والأفوكادو والجرجير والطماطم، وسدّو.",
  "name_en": "Sourdough sandwich with labneh, turkey, avocado, rocket & cherry tomatoes",
  "name_tr": "Ekşi maya ekmek • Labne • Hindi • Avokado • Roka & çeri domates",
  "estimate": true,
  "ingredients": [
   {
    "key": "sourdough_bread",
    "ar": "خبز عجين مخمّر",
    "g": 90,
    "kcal": 244.8,
    "p": 9.7,
    "c": 46.7,
    "f": 2.2
   },
   {
    "key": "labneh",
    "ar": "لبنة",
    "g": 40,
    "kcal": 38.8,
    "p": 3.6,
    "c": 1.6,
    "f": 2.0
   },
   {
    "key": "turkey_breast",
    "ar": "صدر ديك رومي",
    "g": 100,
    "kcal": 159.0,
    "p": 29.1,
    "c": 0.0,
    "f": 3.8
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 50,
    "kcal": 80.0,
    "p": 1.0,
    "c": 4.3,
    "f": 7.4
   },
   {
    "key": "arugula",
    "ar": "جرجير",
    "g": 25,
    "kcal": 6.3,
    "p": 0.7,
    "c": 0.9,
    "f": 0.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 60,
    "kcal": 10.8,
    "p": 0.5,
    "c": 2.3,
    "f": 0.1
   }
  ],
  "kcal": 540,
  "protein": 45,
  "carbs": 56,
  "fat": 16,
  "fiber": 6
 },
 {
  "id": "tr-tuna-chickpea-salad",
  "name": "سلطة تونة وحمص بالأفوكادو والذرة",
  "blurb": "تونة وحمص وأفوكادو وذرة وملفوف أحمر على قاعدة خضراء.",
  "slots": [
   "lunch"
  ],
  "tags": [
   "بحري",
   "سريع",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 12,
  "img": "assets/img/plate-tuna-salad.jpg",
  "alt": "سلطة تونة وحمص بالأفوكادو والذرة",
  "method": "خلّط التونة والحمص والذرة والملفوف والأفوكادو مع زيت الزيتون والليمون.",
  "name_en": "Tuna & chickpea salad with avocado, corn, red cabbage & green salad",
  "name_tr": "Ton balığı • Nohut • Avokado • Mısır • Mor lahana & yeşil salata",
  "estimate": true,
  "ingredients": [
   {
    "key": "tuna_water",
    "ar": "تونة في الماء",
    "g": 120,
    "kcal": 153.6,
    "p": 28.3,
    "c": 0.0,
    "f": 3.6
   },
   {
    "key": "chickpeas",
    "ar": "حمص مسلوق",
    "g": 120,
    "kcal": 196.8,
    "p": 10.7,
    "c": 32.9,
    "f": 3.1
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 60,
    "kcal": 96.0,
    "p": 1.2,
    "c": 5.1,
    "f": 8.8
   },
   {
    "key": "corn",
    "ar": "ذرة",
    "g": 60,
    "kcal": 57.6,
    "p": 2.0,
    "c": 12.6,
    "f": 0.9
   },
   {
    "key": "red_cabbage",
    "ar": "ملفوف أحمر",
    "g": 60,
    "kcal": 18.6,
    "p": 0.8,
    "c": 4.4,
    "f": 0.1
   },
   {
    "key": "lettuce",
    "ar": "خس",
    "g": 60,
    "kcal": 8.4,
    "p": 0.5,
    "c": 1.8,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 10,
    "kcal": 2.2,
    "p": 0.0,
    "c": 0.7,
    "f": 0.0
   }
  ],
  "kcal": 622,
  "protein": 44,
  "carbs": 58,
  "fat": 27,
  "fiber": 17
 },
 {
  "id": "tr-hummus-sticks",
  "name": "حمص بزيت الزيتون مع أعواد الخضر",
  "blurb": "حمص بزيت الزيتون مع أعواد جزر وخيار وكرفس.",
  "slots": [
   "snack"
  ],
  "tags": [
   "نباتي",
   "سريع",
   "شرقي",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 5,
  "img": "assets/img/dish-hummus (2).jpg",
  "alt": "حمص بزيت الزيتون مع أعواد الخضر",
  "method": "حط الحمص فطبق، زيد الزيت، وقدّم مع أعواد الخضر.",
  "name_en": "Hummus with olive oil and carrot, cucumber & celery sticks",
  "name_tr": "Zeytinyağlı humus • Havuç, salatalık & kereviz çubukları",
  "estimate": true,
  "ingredients": [
   {
    "key": "hummus_ready",
    "ar": "حمص بالطحينة (جاهز)",
    "g": 80,
    "kcal": 141.6,
    "p": 3.9,
    "c": 16.1,
    "f": 6.9
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 80,
    "kcal": 32.8,
    "p": 0.7,
    "c": 7.7,
    "f": 0.2
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 80,
    "kcal": 12.0,
    "p": 0.6,
    "c": 2.9,
    "f": 0.1
   },
   {
    "key": "celery",
    "ar": "كرفس",
    "g": 60,
    "kcal": 8.4,
    "p": 0.4,
    "c": 1.8,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 5,
    "kcal": 44.2,
    "p": 0.0,
    "c": 0.0,
    "f": 5.0
   }
  ],
  "kcal": 239,
  "protein": 6,
  "carbs": 28,
  "fat": 12,
  "fiber": 6
 },
 {
  "id": "tr-kefir-kiwi-almonds",
  "name": "كفير مع كيوي ولوز",
  "blurb": "كفير بارد مع كيوي ولوز نيء.",
  "slots": [
   "snack"
  ],
  "tags": [
   "سريع",
   "نباتي",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 3,
  "img": "assets/img/plate-kefir-kiwi.jpg",
  "alt": "كفير مع كيوي ولوز",
  "method": "صبّ الكفير فكأس، زيد الكيوي مقطّع واللوز.",
  "name_en": "Plain kefir with kiwi & raw almonds",
  "name_tr": "Sade kefir • Kivi • Çiğ badem",
  "estimate": true,
  "ingredients": [
   {
    "key": "kefir",
    "ar": "كفير",
    "g": 200,
    "kcal": 86.0,
    "p": 7.6,
    "c": 9.6,
    "f": 2.0
   },
   {
    "key": "kiwi",
    "ar": "كيوي",
    "g": 100,
    "kcal": 61.0,
    "p": 1.1,
    "c": 14.7,
    "f": 0.5
   },
   {
    "key": "almonds",
    "ar": "لوز",
    "g": 20,
    "kcal": 115.8,
    "p": 4.2,
    "c": 4.3,
    "f": 10.0
   }
  ],
  "kcal": 263,
  "protein": 13,
  "carbs": 29,
  "fat": 12,
  "fiber": 6
 },
 {
  "id": "tr-yogurt-berries-almond",
  "name": "زبادي يوناني بالتوت واللوز والقرفة",
  "blurb": "زبادي يوناني مع توت ولوز مقطّع وقرفة.",
  "slots": [
   "snack"
  ],
  "tags": [
   "سريع",
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 3,
  "img": "assets/img/meal-10.jpg",
  "alt": "زبادي يوناني بالتوت واللوز والقرفة",
  "method": "حط الزبادي، زيد التوت واللوز والقرفة.",
  "name_en": "Greek yogurt with mixed berries, flaked almonds & cinnamon",
  "name_tr": "Süzme yoğurt • Orman meyveleri • File badem & tarçın",
  "estimate": true,
  "ingredients": [
   {
    "key": "greek_yogurt",
    "ar": "زبادي يوناني",
    "g": 170,
    "kcal": 164.9,
    "p": 15.3,
    "c": 6.8,
    "f": 8.5
   },
   {
    "key": "blueberries",
    "ar": "توت أزرق",
    "g": 60,
    "kcal": 34.2,
    "p": 0.4,
    "c": 8.7,
    "f": 0.2
   },
   {
    "key": "strawberries",
    "ar": "فراولة",
    "g": 60,
    "kcal": 19.2,
    "p": 0.4,
    "c": 4.6,
    "f": 0.2
   },
   {
    "key": "almonds",
    "ar": "لوز",
    "g": 15,
    "kcal": 86.9,
    "p": 3.2,
    "c": 3.2,
    "f": 7.5
   },
   {
    "key": "cinnamon",
    "ar": "قرفة",
    "g": 1,
    "kcal": 2.5,
    "p": 0.0,
    "c": 0.8,
    "f": 0.0
   }
  ],
  "kcal": 308,
  "protein": 19,
  "carbs": 24,
  "fat": 16,
  "fiber": 5
 },
 {
  "id": "tr-rye-crispbread-pb",
  "name": "خبز شيلم مقرمش بزبدة الفول السوداني والموز",
  "blurb": "خبز شيلم مقرمش بزبدة الفول السوداني والموز وبذور الشيا.",
  "slots": [
   "snack"
  ],
  "tags": [
   "سريع",
   "نباتي",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 3,
  "img": "assets/img/plate-crispbread.jpg",
  "alt": "خبز شيلم مقرمش بزبدة الفول السوداني والموز",
  "method": "دهن الخبز المقرمش بزبدة الفول السوداني، زيد الموز ورشّ الشيا.",
  "name_en": "Rye crispbread with peanut butter, banana & chia",
  "name_tr": "Çavdar gevreği • Fıstık ezmesi • Muz & chia",
  "estimate": true,
  "ingredients": [
   {
    "key": "rye_bread",
    "ar": "خبز الشيلم",
    "g": 40,
    "kcal": 103.6,
    "p": 3.4,
    "c": 19.3,
    "f": 1.3
   },
   {
    "key": "peanut_butter",
    "ar": "زبدة الفول السوداني",
    "g": 20,
    "kcal": 119.6,
    "p": 4.4,
    "c": 4.5,
    "f": 10.3
   },
   {
    "key": "banana",
    "ar": "موز",
    "g": 80,
    "kcal": 71.2,
    "p": 0.9,
    "c": 18.2,
    "f": 0.2
   },
   {
    "key": "chia",
    "ar": "بذور الشيا",
    "g": 8,
    "kcal": 38.9,
    "p": 1.3,
    "c": 3.4,
    "f": 2.5
   }
  ],
  "kcal": 333,
  "protein": 10,
  "carbs": 45,
  "fat": 14,
  "fiber": 8
 },
 {
  "id": "tr-chicken-fajita-pasta",
  "name": "دجاج مشوي مع خضر فاهيتا ومعكرونة كاملة وزبادي",
  "blurb": "دجاج مشوي مع خضر مقلية ومعكرونة كاملة وزبادي.",
  "slots": [
   "dinner"
  ],
  "tags": [
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 30,
  "img": "assets/img/plate-chicken-fajita.jpg",
  "alt": "دجاج مشوي مع خضر فاهيتا ومعكرونة كاملة وزبادي",
  "method": "اشوي الدجاج، سوتّي الفلفل والبصل، طيّب المعكرونة، وقدّم مع الزبادي.",
  "name_en": "Grilled chicken with fajita vegetable sauté, wholewheat pasta & yogurt",
  "name_tr": "Izgara tavuk • Fajita sebze sote • Tam buğday makarna • Yoğurt",
  "estimate": true,
  "ingredients": [
   {
    "key": "chicken_breast",
    "ar": "صدور دجاج",
    "g": 180,
    "kcal": 297.0,
    "p": 55.8,
    "c": 0.0,
    "f": 6.5
   },
   {
    "key": "green_pepper",
    "ar": "فلفل أخضر",
    "g": 100,
    "kcal": 20.0,
    "p": 0.9,
    "c": 4.6,
    "f": 0.2
   },
   {
    "key": "onion",
    "ar": "بصل",
    "g": 80,
    "kcal": 32.0,
    "p": 0.9,
    "c": 7.4,
    "f": 0.1
   },
   {
    "key": "pasta_dry",
    "ar": "معكرونة جافة",
    "g": 70,
    "kcal": 259.7,
    "p": 9.1,
    "c": 52.3,
    "f": 1.1
   },
   {
    "key": "yogurt",
    "ar": "زبادي",
    "g": 80,
    "kcal": 48.8,
    "p": 2.8,
    "c": 3.8,
    "f": 2.6
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "paprika",
    "ar": "تحميرة (بابريكا)",
    "g": 2,
    "kcal": 5.6,
    "p": 0.3,
    "c": 1.1,
    "f": 0.3
   }
  ],
  "kcal": 752,
  "protein": 70,
  "carbs": 69,
  "fat": 21,
  "fiber": 6
 },
 {
  "id": "tr-beef-sweet-potato",
  "name": "لحم مفروم مع بطاطا حلوة مشوية وأفوكادو",
  "blurb": "لحم مفروم مع بطاطا حلوة مشوية وأفوكادو وجرجير وطماطم.",
  "slots": [
   "dinner"
  ],
  "tags": [
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 35,
  "img": "assets/img/plate-beef-sweet-potato.jpg",
  "alt": "لحم مفروم مع بطاطا حلوة مشوية وأفوكادو",
  "method": "اشوي البطاطا الحلوة، شوّح اللحم المفروم، ورتّب مع الأفوكادو والجرجير والطماطم.",
  "name_en": "Ground beef with oven-baked sweet potato, avocado, rocket & cherry tomatoes",
  "name_tr": "Dana kıyma • Fırın tatlı patates • Avokado • Roka & çeri domates",
  "estimate": true,
  "ingredients": [
   {
    "key": "ground_beef",
    "ar": "لحم مفروم",
    "g": 150,
    "kcal": 348.0,
    "p": 36.9,
    "c": 0.0,
    "f": 21.0
   },
   {
    "key": "sweet_potato",
    "ar": "بطاطا حلوة",
    "g": 250,
    "kcal": 225.0,
    "p": 5.0,
    "c": 51.8,
    "f": 0.3
   },
   {
    "key": "avocado",
    "ar": "أفوكادو",
    "g": 60,
    "kcal": 96.0,
    "p": 1.2,
    "c": 5.1,
    "f": 8.8
   },
   {
    "key": "arugula",
    "ar": "جرجير",
    "g": 30,
    "kcal": 7.5,
    "p": 0.8,
    "c": 1.1,
    "f": 0.2
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 80,
    "kcal": 14.4,
    "p": 0.7,
    "c": 3.1,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 8,
    "kcal": 70.7,
    "p": 0.0,
    "c": 0.0,
    "f": 8.0
   }
  ],
  "kcal": 762,
  "protein": 45,
  "carbs": 61,
  "fat": 38,
  "fiber": 14
 },
 {
  "id": "tr-chicken-thigh-rice",
  "name": "فخذ دجاج مشوي مع أرز بسمتي وبازلاء وخضر",
  "blurb": "فخذ دجاج مشوي فالفرن مع أرز بسمتي وبازلاء وخضر مشوية.",
  "slots": [
   "dinner"
  ],
  "tags": [
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 45,
  "img": "assets/img/meal-7.jpg",
  "alt": "فخذ دجاج مشوي مع أرز بسمتي وبازلاء وخضر",
  "method": "اشوي فخذ الدجاج 35 دقيقة، طيّب الأرز والبازلاء، واشوي الخضر مع الزيت.",
  "name_en": "Oven-baked chicken thigh with basmati rice, peas & roasted vegetables",
  "name_tr": "Fırın tavuk but • Basmati pirinci • Bezelye • Fırın sebzeler",
  "estimate": true,
  "ingredients": [
   {
    "key": "chicken_thigh",
    "ar": "أفخاذ دجاج",
    "g": 200,
    "kcal": 358.0,
    "p": 49.6,
    "c": 0.0,
    "f": 16.4
   },
   {
    "key": "rice_white",
    "ar": "أرز أبيض مطبوخ",
    "g": 180,
    "kcal": 234.0,
    "p": 4.9,
    "c": 50.8,
    "f": 0.5
   },
   {
    "key": "peas",
    "ar": "بازلاء",
    "g": 100,
    "kcal": 84.0,
    "p": 5.4,
    "c": 15.6,
    "f": 0.2
   },
   {
    "key": "carrot",
    "ar": "جزر",
    "g": 80,
    "kcal": 32.8,
    "p": 0.7,
    "c": 7.7,
    "f": 0.2
   },
   {
    "key": "zucchini",
    "ar": "كوسة",
    "g": 80,
    "kcal": 13.6,
    "p": 1.0,
    "c": 2.5,
    "f": 0.2
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   }
  ],
  "kcal": 811,
  "protein": 62,
  "carbs": 76,
  "fat": 28,
  "fiber": 9
 },
 {
  "id": "tr-sea-bass-winter-salad",
  "name": "قاروص مشوي مع سلطة شتوية وخبز مخمّر",
  "blurb": "سمك قاروص مشوي مع سلطة شتوية وخبز مخمّر.",
  "slots": [
   "dinner"
  ],
  "tags": [
   "بحري",
   "عالي البروتين",
   "حصص تقديرية"
  ],
  "servings": 1,
  "time": 25,
  "img": "assets/img/meal-2.jpg",
  "alt": "قاروص مشوي مع سلطة شتوية وخبز مخمّر",
  "method": "اشوي السمك بالليمون والزيت، حضّر سلطة من الخس والطماطم والخيار، وقدّم مع الخبز.",
  "name_en": "Grilled sea bass with winter salad & sourdough bread",
  "name_tr": "Izgara levrek • Kış salatası • Ekşi maya ekmek",
  "estimate": true,
  "ingredients": [
   {
    "key": "white_fish",
    "ar": "حوت أبيض",
    "g": 200,
    "kcal": 210.0,
    "p": 45.6,
    "c": 0.0,
    "f": 1.8
   },
   {
    "key": "lettuce",
    "ar": "خس",
    "g": 80,
    "kcal": 11.2,
    "p": 0.7,
    "c": 2.4,
    "f": 0.1
   },
   {
    "key": "tomato",
    "ar": "طماطم",
    "g": 80,
    "kcal": 14.4,
    "p": 0.7,
    "c": 3.1,
    "f": 0.2
   },
   {
    "key": "cucumber",
    "ar": "خيار",
    "g": 80,
    "kcal": 12.0,
    "p": 0.6,
    "c": 2.9,
    "f": 0.1
   },
   {
    "key": "olive_oil",
    "ar": "زيت زيتون",
    "g": 10,
    "kcal": 88.4,
    "p": 0.0,
    "c": 0.0,
    "f": 10.0
   },
   {
    "key": "lemon_juice",
    "ar": "عصير ليمون",
    "g": 10,
    "kcal": 2.2,
    "p": 0.0,
    "c": 0.7,
    "f": 0.0
   },
   {
    "key": "sourdough_bread",
    "ar": "خبز عجين مخمّر",
    "g": 60,
    "kcal": 163.2,
    "p": 6.5,
    "c": 31.1,
    "f": 1.4
   }
  ],
  "kcal": 501,
  "protein": 54,
  "carbs": 40,
  "fat": 14,
  "fiber": 4
 }
];
