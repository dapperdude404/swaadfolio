# Language coverage

Swaadfolio opens in Hinglish for new visitors. Use **Bhasha / Language** at the top of the cookbook or **Recipe ki bhasha** beside the method and in Beginner cooking mode. The same choice applies throughout the cookbook and is remembered in the current browser or Android app.

| Pack | Coverage |
| --- | --- |
| Hinglish (`hi-Latn`) | All 100 curated recipes, including ingredient amounts, descriptions, methods and kitchen notes. Also covers navigation, search, Beginner cooking mode, portions and the personal recipe editor. |
| English (`en`) | Original recipes and interface. Ingredient photos and Hinglish ingredient aliases are retained. |
| Spanish (`es`) | Starter interface pack for navigation, filters and cooking controls. Recipe text and forms are in English. |
| French (`fr`) | Starter interface pack for navigation, filters and cooking controls. Recipe text and forms are in English. |

Existing language preferences are respected. Personal recipe text stays as its author wrote it. English is used for a curated recipe until its Hinglish content is available.

## Extending the Hinglish pack

- Add the description, ingredients, steps and kitchen note by stable recipe ID in `dist/locales/hinglish.js`. Preserve ingredient order for the photo checklist, along with amounts, cook times and techniques.
- Add interface labels to `dist/locales/ui.js`; entries are ordered Hinglish, French, Spanish.
- Check the Besan Chilla quantities in both the ingredients and method after changing servings.
- Run the catalogue and language tests, then verify a language switch in the recipe and Beginner cooking mode.
