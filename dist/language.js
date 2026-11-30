const SwaadfolioLanguage = (() => {
  const key = 'swaadfolio.v1.language';
  let current = 'hi-Latn';
  try {
    const saved = localStorage.getItem(key);
    if (Object.hasOwn(SwaadfolioUI, saved)) current = saved;
  } catch { /* The cookbook works without storage. */ }

  const originals = new WeakMap();
  const languageIndex = {'hi-Latn': 0, fr: 1, es: 2};
  const fractions = {'¼': .25, '½': .5, '¾': .75};

  function translate(source) {
    if (current === 'en') return source;
    const trimmed = source.trim();
    const label = SwaadfolioLabels[trimmed]?.[languageIndex[current]];
    if (label) return source.replace(trimmed, label);

    const step = trimmed.match(/^Step (\d+) of (\d+)$/);
    if (step) {
      if (current === 'hi-Latn') return 'Step ' + step[1] + ' / ' + step[2];
      if (current === 'fr') return 'Étape ' + step[1] + ' sur ' + step[2];
      return 'Paso ' + step[1] + ' de ' + step[2];
    }
    const servings = trimmed.match(/^Serves (\d+)$/);
    if (servings) {
      if (current === 'hi-Latn') return servings[1] + ' logon ke liye';
      return servings[1] + (current === 'fr' ? ' portions' : ' porciones');
    }
    if (current === 'hi-Latn') {
      const portions = trimmed.match(/^Smart portions are coming to more recipes\. This recipe serves (\d+)\.$/);
      if (portions) return 'Yeh recipe ' + portions[1] + ' logon ke liye hai. Matra badalne ka option abhi Besan Chilla mein hai.';
      const found = trimmed.match(/^(\d+ recipes?) found$/);
      if (found) return found[1] + ' mili';
    }
    return source;
  }

  function picker(id, label) {
    const choices = [
      ['hi-Latn', 'Hinglish'],
      ['en', 'English'],
      ['es', 'Español · interfaz'],
      ['fr', 'Français · interface'],
    ];
    return '<label class="language-control" for="' + id + '"><span>' + label +
      '</span><span class="language-select"><select id="' + id + '" data-language-select>' +
      choices.map(([value, name]) => '<option lang="' + value + '" value="' + value + '">' + name + '</option>').join('') +
      '</select></span></label>';
  }

  function apply() {
    const sitePicker = document.querySelector('[data-site-language]');
    if (sitePicker && !sitePicker.firstElementChild) {
      sitePicker.innerHTML = picker('language', 'Bhasha / Language');
    }
    document.documentElement.lang = current;
    for (const control of document.querySelectorAll('[data-language-select]')) {
      control.value = current;
    }
    const notice = document.getElementById('language-notice');
    if (notice) notice.textContent = SwaadfolioUI[current].notice;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,textarea,[data-no-translate],.ingredient-copy,.steps,.note')) continue;
      if (node.parentElement.closest('option') && !node.parentElement.hasAttribute('data-course-option')) continue;
      const previous = originals.get(node);
      const source = previous && node.nodeValue === previous.applied ? previous.source : node.nodeValue;
      const applied = translate(source);
      if (node.nodeValue !== applied) node.nodeValue = applied;
      originals.set(node, {source, applied});
    }
    document.querySelectorAll('[data-note-label]').forEach(el => {
      el.textContent = translate('Kitchen note');
      el.lang = current;
    });
    document.querySelectorAll('[data-language-label]').forEach(el => {
      const label = translate(el.dataset.languageLabel);
      el.setAttribute('aria-label', label + (el.dataset.recipeName ? ' · ' + el.dataset.recipeName : ''));
      if (el.hasAttribute('title')) el.title = label;
    });
    const search = document.getElementById('search');
    if (search) search.placeholder = translate('Search dishes or ingredients');
  }

  function set(value) {
    if (!Object.hasOwn(SwaadfolioUI, value)) return;
    current = value;
    try { localStorage.setItem(key, value); } catch {}
  }

  function listen(render = () => {}) {
    document.addEventListener('change', event => {
      if (!event.target.matches('[data-language-select]')) return;
      const {id, value} = event.target;
      set(value);
      render();
      apply();
      document.getElementById(id)?.focus({preventScroll: true});
    });
  }

  function recipe(source, servings = source.servings) {
    const pack = current === 'hi-Latn' ? SwaadfolioHinglish[source.id] : null;
    let ingredients = pack?.ingredients ?? source.ingredients;
    let steps = pack?.steps ?? source.steps;
    if (source.id === 'besan-chilla' && servings !== source.servings) {
      const scale = amount => Number((amount * servings / source.servings).toFixed(3));
      ingredients = ingredients.map(line => line.replace(/^[\d¼½¾]+(?= )/, amount => scale(fractions[amount] ?? Number(amount))));
      steps = steps.map(step => step.replace(/¾(?= cup (?:water|paani)\b)/, scale(.75)));
    }
    return {
      description: pack?.description ?? source.description,
      ingredients,
      steps,
      tip: pack?.tip ?? source.tip,
      lang: pack ? 'hi-Latn' : 'en',
    };
  }

  return {get current() { return current; }, apply, listen, picker, recipe, set, translate};
})();

if (document.body?.dataset.page === 'credits') {
  const updateTitle = () => {
    document.title = SwaadfolioLanguage.translate('Photo credits') + ' · Swaadfolio';
  };
  SwaadfolioLanguage.listen(updateTitle);
  updateTitle();
  SwaadfolioLanguage.apply();
}
