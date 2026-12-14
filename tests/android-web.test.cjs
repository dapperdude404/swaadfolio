const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
function boot(hash='#recipe/besan-chilla',storage={}) {
 const dom=new JSDOM(fs.readFileSync('dist/index.html','utf8'),{url:'https://appassets.androidplatform.net/assets/www/index.html'+hash,runScripts:'outside-only',pretendToBeVisual:true});
 dom.window.scrollTo=()=>{};
 for(const [k,v] of Object.entries(storage)) dom.window.localStorage.setItem(k,v);
 require('node:vm').runInContext([...dom.window.document.querySelectorAll('script[src]')].map(script=>fs.readFileSync('dist/'+script.getAttribute('src'),'utf8')).join('\n;\n'),dom.getInternalVMContext());
 return dom;
}
function change(w,selector,value) {const el=w.document.querySelector(selector);el.value=value;el.dispatchEvent(new w.Event('change',{bubbles:true}));}
test('Kitchen music stays available in recipes and in every interface language', () => {
 const dom = boot();
 const {window} = dom;
 const {document} = window;
 const player = document.querySelector('.kitchen-track audio');
 try {
  assert.equal(player.controls, true);
  assert.equal(player.autoplay, false);
  assert.equal(player.preload, 'none');
  const source = player.querySelector('source');
  assert.equal(source.type, 'audio/mp4');
  assert.ok(fs.statSync('dist/' + source.getAttribute('src')).size > 0);
  for (const [language, label] of [['hi-Latn', 'Rasoi ka sangeet'], ['en', 'Kitchen music'], ['es', 'Música en la cocina'], ['fr', 'Musique en cuisine']]) {
   change(window, '#language', language);
   assert.equal(document.querySelector('.kitchen-track p').textContent, label);
   assert.equal(document.querySelector('.kitchen-track audio'), player);
   assert.equal(player.closest('[hidden]'), null);
   assert.equal(document.getElementById(player.getAttribute('aria-labelledby')).textContent, 'थाली में अपनी दुनिया');
  }
 } finally {
  window.close();
 }
});
test('Android origin: cooking navigation, checklist, six portions and language switching stay consistent',()=>{
 const dom=boot('#recipe/besan-chilla',{'swaadfolio.v1.language':'en'}),w=dom.window,d=w.document;
 d.querySelector('[data-cook-start]').click();
 assert.equal(d.querySelector('[data-cook-prev]').disabled,true);
 d.querySelector('[data-cook-next]').click();
 assert.match(d.querySelector('.cook-panel').textContent,/Step 2 of 4/);
 d.querySelector('[data-ingredient]').click();
 change(w,'[data-portions]','6');
 change(w,'#cooking-language','hi-Latn');
 assert.equal(d.querySelector('#language').value,'hi-Latn');
 assert.equal(d.querySelector('#method-language').value,'hi-Latn');
 assert.match(d.querySelector('.steps').textContent,/2.25 cup paani/);
 assert.match(d.querySelector('.ingredients').textContent,/2.25 cup paani/);
 assert.match(d.querySelector('.cook-panel').textContent,/Step 2 \/ 4/);
 assert.equal(d.querySelector('[data-ingredient]').checked,true);
 d.querySelector('[data-cook-prev]').click();
 assert.match(d.querySelector('.cook-panel').textContent,/2.25 cup paani/);
 for(let i=0;i<3;i++)d.querySelector('[data-cook-next]').click();
 assert.equal(d.querySelector('[data-cook-next]').disabled,true);
 change(w,'#method-language','en');
 assert.equal(d.querySelector('#cooking-language').value,'en');
 assert.match(d.querySelector('.steps').textContent,/2.25 cup water/);
 change(w,'[data-portions]','2');
 assert.match(d.querySelector('.steps').textContent,/¾ cup water/);
 dom.window.close();
});
test('Android origin: saved recipes and language survive a new document; personal recipes are retained',()=>{
 const personal={id:'mine-test',name:'Family recipe',region:'India',country:'IN',course:'Mains',minutes:20,servings:2,description:'Personal dish',ingredients:['1 cup rice'],steps:['Cook rice.']};
 const dom=boot('#recipe/besan-chilla',{'swaadfolio.v1.recipe.mine-test':JSON.stringify(personal)}),w=dom.window;
 w.document.querySelector('#detail [data-save]').click();change(w,'#language','hi-Latn');
 const saved=Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)]));w.close();
 const restored=boot('#recipes',saved),d=restored.window.document;
 assert.equal(d.querySelector('#language').value,'hi-Latn');
 assert.equal(d.querySelector('[data-save="besan-chilla"]').getAttribute('aria-pressed'),'true');
 assert.match(d.querySelector('#grid').textContent,/Family recipe/);
 const search=d.querySelector('#search');search.value='pyaaz';search.dispatchEvent(new restored.window.Event('input'));
 assert.ok(d.querySelectorAll('#grid .card').length>0);
 restored.window.close();
});
test('Dal Tadka opens in Hinglish and the method selector changes the recipe without clearing its checklist',()=>{
 const dom=boot('#recipe/dal-tadka'),w=dom.window,d=w.document;
 assert.equal(d.documentElement.lang,'hi-Latn');
 assert.equal(d.querySelector('#method-language').value,'hi-Latn');
 assert.match(d.querySelector('.ingredients').textContent,/¾ cup toor dal/);
 assert.match(d.querySelector('.steps').textContent,/Patile mein dal, 3 cups paani aur haldi/);
 assert.match(d.querySelector('.note').textContent,/Agar zyada gaadhi lage/);
 d.querySelector('[data-ingredient]').click();
 change(w,'#method-language','en');
 assert.equal(d.querySelector('#language').value,'en');
 assert.match(d.querySelector('.steps').textContent,/Rinse the dal/);
 assert.equal(d.querySelector('[data-ingredient]').checked,true);
 for (const [lang, heading] of [['es','Preparación'],['fr','Préparation']]) {
  change(w,'#method-language',lang);
  assert.equal(d.querySelector('.recipe-section-heading h2').textContent,heading);
  assert.equal(d.querySelector('.steps').lang,'en');
  assert.match(d.querySelector('.steps').textContent,/Rinse the dal/);
 }
 change(w,'#method-language','hi-Latn');
 assert.match(d.querySelector('.steps').textContent,/Patile mein dal/);
 assert.equal(w.localStorage.getItem('swaadfolio.v1.language'),'hi-Latn');
 dom.window.close();
});

test('personal recipe editor keeps draft text and stable course values across language changes',()=>{
 const dom=boot('#add'),w=dom.window,d=w.document;
 const name=d.querySelector('[name=name]'),course=d.querySelector('[name=course]');
 assert.match(d.querySelector('#editor h1').textContent,/Apni recipe jodein/);
 name.value='Aaj ka lunch';
 course.value='Mains';
 assert.equal(course.selectedOptions[0].textContent,'Mukhya khana');
 change(w,'#language','en');
 assert.equal(name.value,'Aaj ka lunch');
 assert.equal(course.value,'Mains');
 assert.equal(course.selectedOptions[0].textContent,'Mains');
 dom.window.close();
});

test('expanded catalogue preserves saved recipes and opens a new dish with translated cooking steps',async()=>{
 const dom=boot('#recipes',{'swaadfolio.v1.saved.besan-chilla':'1'}),w=dom.window,d=w.document;
 try {
  assert.equal(d.querySelectorAll('#grid .card').length,116);
  assert.equal(d.querySelector('[data-save="besan-chilla"]').getAttribute('aria-pressed'),'true');
  for (const id of ['besan-chilla', 'samosa', 'ragda-pattice']) {
   assert.equal(d.querySelector('a[href="#recipe/' + id + '"] .card-photo img')?.getAttribute('src'), 'assets/' + id + '.webp');
  }
  assert.match(d.querySelector('a[href="#recipe/idli"] .meta').textContent,/10 h 25 min/);

  const search=d.querySelector('#search');
  search.value='matar paneer pyaaz';
  search.dispatchEvent(new w.Event('input'));
  const card=d.querySelector('a[href="#recipe/matar-paneer"]');
  assert.equal(card?.querySelector('img')?.getAttribute('src'),'assets/matar-paneer.webp');
  assert.equal(card.querySelector('.placeholder'),null);

  const routeChanged=new Promise(resolve=>w.addEventListener('hashchange',resolve,{once:true}));
  w.location.hash=card.hash;
  await routeChanged;
  assert.match(d.querySelector('.steps').textContent,/8–10 minute/);
  assert.match(d.querySelector('.note').textContent,/Paneer daalne ke baad/);
  assert.ok(d.querySelector('.ingredients img[src="assets/ingredients/onion.jpg"]'));

  d.querySelector('[data-cook-start]').click();
  d.querySelector('[data-cook-next]').click();
  assert.match(d.querySelector('.cook-panel').textContent,/Step 2 \/ 3/);
  change(w,'#cooking-language','en');
  assert.match(d.querySelector('.cook-panel').textContent,/Add tomatoes, coriander powder and chilli/);
  assert.equal(w.localStorage.getItem('swaadfolio.v1.language'),'en');
  assert.equal(d.querySelector('#method-language').value,'en');
 } finally {
  dom.window.close();
 }
});

test('drinks and vegetarian filters work with search and Hinglish diet labels',()=>{
 const dom=boot('#recipes'),w=dom.window,d=w.document;
 try {
  const grid=d.querySelector('#grid');
  assert.equal(grid.querySelector('a[href="#recipe/fish-moilee"] .diet-label').textContent,'Machhli');
  const vegetarian=d.querySelector('#vegetarian-only');
  vegetarian.click();
  assert.equal(grid.querySelectorAll('.card').length,111);
  assert.equal(grid.querySelectorAll('.diet-label').length,0);
  d.querySelector('[data-course="Drinks"]').click();
  assert.deepEqual(Array.from(grid.querySelectorAll('h3'),el=>el.textContent),['Sol Kadhi','Panakam']);
  const search=d.querySelector('#search');
  search.value='kokum';
  search.dispatchEvent(new w.Event('input'));
  assert.equal(grid.querySelector('h3').textContent,'Sol Kadhi');
  assert.equal(grid.querySelectorAll('.card').length,1);
 } finally {
  dom.window.close();
 }
});
