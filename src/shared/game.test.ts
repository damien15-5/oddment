import { describe, it, expect } from 'vitest';
import { drawerForDay, drawers, previousDay } from './catalog';
import { lock, state } from './game';
import { memoryStore as mock } from './memory-store';
describe('daily drawers',()=>{
 it('rotates deterministically in UTC through 60 distinct drawers',()=>{expect(drawers).toHaveLength(60);expect(drawerForDay('2026-12-01')).toEqual(drawerForDay('2026-12-01'));expect(new Set(Array.from({length:60},(_,i)=>drawerForDay(new Date(Date.UTC(2026,11,1+i)).toISOString().slice(0,10)).id)).size).toBe(60)});
 it('accepts only the first valid guess and counts it once',async()=>{const s=mock(),d='2026-12-01',p=drawerForDay(d);const [a,b]=await Promise.all([lock(s,d,'ada',p.oddmentId,''),lock(s,d,'ada',p.objects.find(o=>o.id!==p.oddmentId)!.id,'')]);expect([a.accepted,b.accepted].filter(Boolean)).toHaveLength(1);const final=await state(s,d,'ada');expect(final.guess?.objectId).toBe(p.oddmentId);expect(final.guess?.correct).toBe(true);expect(final.tally.reduce((x,y)=>x+y,0)).toBe(1);await expect(lock(s,d,'other','bogus','')).rejects.toThrow('Invalid object')});
 it('increments for consecutive correct days and resets on a miss or gap',async()=>{const s=mock(),d='2026-12-01',tomorrow='2026-12-02',later='2026-12-04';await lock(s,d,'ada',drawerForDay(d).oddmentId,'');expect((await state(s,tomorrow,'ada')).streak).toBe(1);await lock(s,tomorrow,'ada',drawerForDay(tomorrow).oddmentId,'');expect((await state(s,tomorrow,'ada')).streak).toBe(2);expect((await state(s,later,'ada')).streak).toBe(0);const wrong=drawerForDay('2026-12-03').objects.find(o=>o.id!=='odd')!;await lock(s,'2026-12-03','ada',wrong.id,'');expect((await state(s,'2026-12-03','ada')).streak).toBe(0);expect(previousDay(tomorrow)).toBe(d)});
});

describe('transaction and public plates',()=>{
 it('stores exactly one matching tally for concurrent and repeated locks',async()=>{
  const s=mock(), day='2026-12-01', drawer=drawerForDay(day);
  const attempts=await Promise.all(Array.from({length:20},(_,i)=>lock(s,day,'race',drawer.objects[i%6]!.id,'')));
  expect(attempts.filter(a=>a.accepted)).toHaveLength(1);
  const result=await state(s,day,'race');
  expect(result.tally.reduce((a,b)=>a+b,0)).toBe(1);
  expect(result.tally[drawer.objects.findIndex(o=>o.id===result.guess?.objectId)]).toBe(1);
  expect((await lock(s,day,'race',drawer.oddmentId,'')).accepted).toBe(false);
  expect((await state(s,day,'race')).tally).toEqual(result.tally);
 });
 it('does not put the full rule phrases in play captions',()=>{
  for(const drawer of drawers) for(const object of drawer.objects) {
   for(const phrase of drawer.rule.match(/(?:an? |no |two |three |flat |solid |open |unbroken |stitched |hanging |loop |pointed |rounded )[^;,.]+/gi)??[]) {
    expect(`${object.name} ${object.caption}`.toLowerCase()).not.toContain(phrase.toLowerCase());
   }
  }
 });
 it('rejects invalid dates and identifiers',async()=>{
  const s=mock();
  await expect(lock(s,'2026-02-30','ada','odd','')).rejects.toThrow('Invalid day');
  await expect(lock(s,'2026-12-01','ada','missing','')).rejects.toThrow('Invalid object');
 });
});

describe('catalogue editorial integrity', () => {
 it('anchors the cycle on 1 December and wraps in both directions', () => {
  expect(drawerForDay('2026-12-01').id).toBe('drawer-01');
  expect(drawerForDay('2026-12-02').id).toBe('drawer-02');
  expect(drawerForDay('2026-11-30').id).toBe('drawer-60');
  expect(drawerForDay('2027-01-30').id).toBe('drawer-01');
 });
 it('has unique ids, titles, and object-name sets', () => {
  expect(new Set(drawers.map(d => d.id)).size).toBe(60);
  expect(new Set(drawers.map(d => d.title.toLocaleLowerCase())).size).toBe(60);
  expect(new Set(drawers.map(d => d.objects.map(o => o.name.toLocaleLowerCase()).sort().join('|'))).size).toBe(60);
 });
 it('keeps distinctive rule language out of play-facing copy', () => {
  const generic = new Set('a an and are at be by can each five for from has have in is it its no of on one or that the them their there these they through to visible with without'.split(' '));
  const words = (s: string) => (s.toLocaleLowerCase().match(/[a-z]+/g) ?? []).filter(w => w.length > 2 && !generic.has(w));
  for (const drawer of drawers) {
   const play = new Set(words([drawer.title, ...drawer.reasonChips, ...drawer.objects.flatMap(o => [o.name, o.caption])].join(' ')));
   const leaked = words(drawer.rule).filter(word => play.has(word));
   expect(leaked, `${drawer.id} leaks ${leaked.join(', ')}`).toEqual([]);
  }
 });
});
