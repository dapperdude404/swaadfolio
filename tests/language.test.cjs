const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..','dist');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}},document:{}});
for(const f of ['recipes.js','locales/hinglish.js','locales/ui.js','language.js'])vm.runInContext(read(f),ctx);
const run=s=>vm.runInContext(s,ctx);
test('all curated Hinglish recipes keep every measured ingredient and step quantity',()=>{
 const recipes=run('SwaadfolioRecipes'),pack=run('SwaadfolioHinglish');
 const numbers = text => Array.from(text.match(/[\d⅛¼½¾⅓⅔]+/g) || []);
 assert.equal(Object.keys(pack).length, recipes.length);
 for (const r of recipes) {
  const translated = pack[r.id];
  assert.ok(translated.description && translated.description !== r.description, r.id + ' description');
  assert.ok(translated.tip && translated.tip !== r.tip, r.id + ' kitchen note');
  for (const field of ['ingredients','steps']) {
   assert.equal(translated[field].length, r[field].length, r.id + ' ' + field);
   r[field].forEach((line,i)=>{
    assert.ok(translated[field][i]?.trim(), r.id + ' ' + field + ' ' + i);
    if (field === 'steps') assert.notEqual(translated[field][i], line, r.id + ' step ' + i);
    assert.deepEqual(numbers(translated[field][i]), numbers(line), r.id + ' ' + field + ' ' + i);
   });
  }
 }
});
test('portion changes update Hinglish method water and restore original English',()=>{
 run("SwaadfolioLanguage.set('hi-Latn')");
 assert.match(run("SwaadfolioLanguage.recipe(SwaadfolioRecipes.find(r=>r.id==='besan-chilla'),4).steps[0]"),/1.5 cup paani/);
 run("SwaadfolioLanguage.set('en')");
 assert.match(run("SwaadfolioLanguage.recipe(SwaadfolioRecipes.find(r=>r.id==='besan-chilla'),2).steps[0]"),/¾ cup water/);
});
test('unsupported recipes and interface-only packs fall back honestly to English',()=>{
 for(const lang of ['fr','es']){run(`SwaadfolioLanguage.set('${lang}')`);assert.equal(run('SwaadfolioLanguage.recipe(SwaadfolioRecipes[0],3).lang'),'en');}
 run("SwaadfolioLanguage.set('hi-Latn')");assert.equal(run("SwaadfolioLanguage.recipe({id:'mine-test',steps:['Original'],tip:'Note',servings:1},1).steps[0]"),'Original');
 run("SwaadfolioLanguage.set('unknown')");assert.equal(run('SwaadfolioLanguage.current'),'hi-Latn');
});
