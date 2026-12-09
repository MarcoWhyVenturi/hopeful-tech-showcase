import assert from 'node:assert/strict';
import test from 'node:test';
import { initial, select, ready, handIn, openClue, answer } from './engine.mjs';
const run = (s,...moves) => moves.reduce((a,i)=>select(a,i)[0],s);
test('normal route: two maps form a compass, two compasses form binoculars and unlock the clue',()=>{
 const s=run(initial(),6,7,7,12);
 assert.ok(ready(s));const given=handIn(s);assert.equal(given.cells.filter(x=>x==='lens').length,0);
 assert.ok(openClue(given).open);assert.strictEqual(handIn(given),given);
});
test('snow cannot be moved or used as a target',()=>{
 const s=run(initial(),6);
 assert.deepEqual(select(s,1),[s,'blocked']);assert.equal(s.cells[1],'snow');
});
test('clue cannot open early and choices are exclusive',()=>{
 const s=initial();assert.strictEqual(openClue(s),s);assert.strictEqual(handIn(s),s);
 const found=openClue(handIn(run(s,6,7,7,12)));const answered=answer(found,'time');
 assert.equal(answered.answer,'time');assert.strictEqual(answer(answered,'sender'),answered);
});
test('selecting an empty tile moves a piece; invalid indices do not mutate',()=>{
 const s=run(initial(),6);const moved=run(s,8);assert.equal(moved.cells[8],'map');assert.equal(s.cells[8],null);assert.strictEqual(select(moved,-1)[0],moved);
});