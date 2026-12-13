'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const {defaults,parseState}=require('../server/state');
const window={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../public/data.js'),'utf8'),{window});
const recipes=JSON.parse(JSON.stringify(window.RECIPES));
test('new weekly catalogue contains 35 unique scheduled meals and all 18 tutorials',()=>{
 const updated=recipes.filter(r=>r.id.startsWith('v2-'));
 assert.equal(recipes.length,56);assert.equal(new Set(recipes.map(r=>r.id)).size,56);
 for(const day of ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']){
  assert.deepEqual(updated.filter(r=>r.day===day).map(r=>r.time),['6:00 AM','8:15 AM','1:00 PM','4:30 PM','7:00 PM']);
 }
 assert.equal(new Set(updated.flatMap(r=>r.videos.map(v=>v.url))).size,18);
 assert(updated.every(r=>r.kcal>0&&r.ingredients.length&&r.steps.length));
});
test('server preserves new and historical meal identifiers together',()=>{
 const s=defaults();s.meals['2026-12-14']=['monday-breakfast','v2-monday-snack'];
 assert.deepEqual(parseState(s).meals,s.meals);
});
