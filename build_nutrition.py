#!/usr/bin/env python3
"""NutriPlan: build data/meals.json from data/ingredients.json + data/recipes.json.

Every gram amount in recipes.json is multiplied by the USDA FoodData Central
per-100 g values stored in ingredients.json. No nutrition number is typed by hand.
"""
import json, os

BASE = os.path.dirname(os.path.abspath(__file__))
ING = os.path.join(BASE, 'data', 'ingredients.json')
REC = os.path.join(BASE, 'data', 'recipes.json')
OUT = os.path.join(BASE, 'data', 'meals.json')


def r1(x):
    return round(x + 0.0, 1)


def build():
    ing = json.load(open(ING, encoding='utf-8'))
    recs = json.load(open(REC, encoding='utf-8'))
    meals = []
    for rec in recs:
        servings = rec.get('servings', 1) or 1
        rows = []
        tot = {'kcal': 0.0, 'p': 0.0, 'c': 0.0, 'f': 0.0, 'fib': 0.0}
        for key, grams in rec['ing']:
            if key not in ing:
                raise SystemExit('unknown ingredient key: %s (recipe %s)' % (key, rec['id']))
        for key, grams in rec['ing']:
            p100 = ing[key]['per100']
            k = p100['kcal'] * grams / 100.0
            p = p100['protein'] * grams / 100.0
            c = p100['carbs'] * grams / 100.0
            f = p100['fat'] * grams / 100.0
            fib = p100.get('fiber', 0) * grams / 100.0
            rows.append({'key': key, 'ar': ing[key]['ar'], 'g': grams,
                         'kcal': r1(k), 'p': r1(p), 'c': r1(c), 'f': r1(f)})
            tot['kcal'] += k; tot['p'] += p; tot['c'] += c; tot['f'] += f; tot['fib'] += fib
        meal = {
            'id': rec['id'],
            'name': rec['name'],
            'blurb': rec.get('blurb', ''),
            'slots': rec.get('slots', []),
            'tags': rec.get('tags', []),
            'servings': servings,
            'time': rec.get('time', 0),
            'img': rec.get('img', ''),
            'alt': rec.get('alt', rec['name']),
            'method': rec.get('method', ''),
        }
        for extra in ('name_en', 'name_tr'):
            if extra in rec:
                meal[extra] = rec[extra]
        if rec.get('estimate'):
            meal['estimate'] = True
        meal['ingredients'] = rows
        meal['kcal'] = round(tot['kcal'] / servings)
        meal['protein'] = round(tot['p'] / servings)
        meal['carbs'] = round(tot['c'] / servings)
        meal['fat'] = round(tot['f'] / servings)
        meal['fiber'] = round(tot['fib'] / servings)
        meals.append(meal)
    with open(OUT, 'w', encoding='utf-8') as fh:
        json.dump(meals, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    print('wrote %s meals to %s' % (len(meals), OUT))


if __name__ == '__main__':
    build()
