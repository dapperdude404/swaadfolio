<div align="center">

<img src="dist/assets/mark.svg" alt="Swaadfolio logo" width="76">

# Swaadfolio
### A little more joy, a little more aaram in the kitchen. 🍲

**An Indian recipe book for curious cooks, first-timers and family favourites.**

[Explore the recipe book](https://swaadfolio.leafyhutch64.chatgpt.site) · [See the dishes](#on-the-menu) · [Run it locally](#get-started) · [Contribute](CONTRIBUTING.md)

<sub>Created by Aryan Singh Studio · The website is public—open it and start cooking.</sub>

</div>

---

<img src="dist/assets/paneer-butter-masala.webp" alt="Paneer butter masala served with roti" width="100%">

## Garam khana, khush dil ❤️

Picture the sizzle of jeera in a warm pan, the smell of fresh dhaniya, and a meal you made yourself. Whether you're making your first chilla or returning to a family favourite, Swaadfolio is here to help you feel at home in the kitchen.

Our collection brings together **116 home-style Indian recipes**, with dishes for breakfast, lunch, snacks, drinks and dessert.

### 🔎 Aaj kya banayein?

Search by dish, region, ingredient or Hinglish name. Looking for **pyaaz**, **tamatar** or something for breakfast? Start with what you know and find a recipe that feels right.

### 🌿 Pehchaano apni ingredients

See familiar Hinglish names alongside English, so *onion* feels like **pyaaz** and *turmeric* feels like **haldi**. Selected ingredients include photographs to help you recognise them.

### 👩‍🍳 Chalo, step by step

Switch on **Beginner cooking mode** and take one instruction at a time. Check off ingredients as you prepare them, take your time, and enjoy the little moments along the way.

### 🌍 Apni bhasha mein

The cookbook opens in **Hinglish**, with ingredient lists, methods and kitchen notes for all 116 dishes. Change the language at the top of the page, beside a recipe's method or in Beginner cooking mode. English recipes are available in full. Spanish and French translate the main navigation and cooking controls while keeping recipe text in English. See [language coverage](docs/languages.md).

### 📖 Apni recipes, apni kahani

Save favourites for another day or add your own Indian recipes with a photo—perhaps a dish that reminds you of home. You can edit or delete your personal recipes whenever you like.

### 🍽️ Chhoti ya badi bhookh?

For **Besan Chilla**, choose 1–6 servings to adjust ingredient amounts and the water in the method. These are estimates: taste and adjust the seasoning, and remember that cooking time and pan size may change. Smart portions are available for this recipe only for now.

> **A note about your cookbook:** Personal recipes, photos and bookmarks are stored in the browser or Android app where you made them. Clearing site or app data can erase them.

## On the menu

| Course | Recipes | A taste of Swaadfolio |
| --- | ---: | --- |
| Breakfast | 17 | Rava Dosa · Idli · Aloo Paratha · Methi Thepla |
| Mains | 43 | Paneer Butter Masala · Dalma · Dal Bati · Vegetable Galho |
| Sides | 21 | Aloo Posto · Avial · Kashmiri Haak · Coconut Chutney |
| Snacks | 19 | Khaman Dhokla · Vegetable Momo · Kutchi Dabeli · Steamed Patra |
| Drinks | 2 | Sol Kadhi · Panakam |
| Desserts | 14 | Paal Payasam · Chhena Poda · Ukadiche Modak · Elaichi Phirni |

Egg, fish and chicken recipes are labelled. Use **Vegetarian only** to browse the curated vegetarian recipes.

All 116 curated dishes have images. The 14 original photographs have source credits, and the 102 newer images are labelled as AI-generated serving illustrations in [Photo credits](dist/credits.html).

## Get started

Open the public recipe book using the link above. To run your own copy locally:

```bash
git clone https://github.com/dapperdude404/swaadfolio.git
cd swaadfolio
python3 -m http.server 8000 --directory dist
```

On Windows, use `py -m http.server 8000 --directory dist`. Open [localhost:8000](http://localhost:8000). No package installation or build step is required.

## Made for sharing ideas

Swaadfolio begins with Indian regional cooking. The cookbook also has an Android preview. See the [Android build and storage notes](android/README.md).

Want to help? Read the [contribution guide](CONTRIBUTING.md), [report a bug](https://github.com/dapperdude404/swaadfolio/issues/new?template=bug_report.yml), or browse the [discovery notes](DISCOVERY_PACK.md).

## Project checks & credits

Run the catalogue checks with:

```bash
npm ci --ignore-scripts
npm test
```

Food and ingredient photographs and typeface licences are credited in [Photo credits](dist/credits.html). Built with HTML, CSS and JavaScript.

<div align="center">

**Made with care by Aryan Singh Studio**  
*Har recipe, ek nayi kahani.*

</div>


## Android preview

An Android preview is available in [`android/`](android/README.md). It bundles the same web recipe book, including language packs and Beginner cooking mode. Its local data is separate from your browser's data. See the Android README for build instructions, storage limitations and device acceptance checks. This is not a Play Store release.

For the full checks, install development dependencies with `npm ci --ignore-scripts`, then run `npm test`.
