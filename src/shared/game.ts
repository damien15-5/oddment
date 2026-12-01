import { drawerForDay, previousDay, validDay } from './catalog';
export type Store = { get(key:string):Promise<string|null|undefined>; set(key:string,value:string):Promise<unknown>; incrBy(key:string,value:number):Promise<number> };
export type Guess = { objectId:string; correct:boolean; reason:string };
const guessKey = (day:string,user:string) => `oddment:v1:${day}:user:${user}:guess`;
export async function state(store:Store, day:string, user:string) {
 const drawer = drawerForDay(day);
 const raw = await store.get(guessKey(day,user));
 const guess: Guess | null = raw ? JSON.parse(raw) : null;
 const tally = await Promise.all(drawer.objects.map(async o => Number(await store.get(`oddment:v1:${day}:tally:${o.id}`) || 0)));
 let streak=0; let cursor=guess ? day : previousDay(day);
 for (let i=0;i<3660;i++) { const item=await store.get(guessKey(cursor,user)); if (!item || !(JSON.parse(item) as Guess).correct) break; streak++; cursor=previousDay(cursor); }
 const { oddmentId, rule, curatorNote, fairnessNote, ...publicDrawer } = drawer;
 const yesterday = drawerForDay(previousDay(day));
 const archive = guess ? { day:previousDay(day), title:yesterday.title, rule:yesterday.rule, note:yesterday.curatorNote, oddment:yesterday.objects.find(o=>o.id===yesterday.oddmentId)?.name } : null;
 return { day, drawer:publicDrawer, guess, tally, streak, reveal: guess ? { oddmentId, rule, curatorNote } : null, archive };
}
export async function lock(store:Store, day:string, user:string, objectId:string, reason:string) {
 if (!validDay(day)) throw new Error('Invalid day');
 const drawer=drawerForDay(day);
 if (!drawer.objects.some(o=>o.id===objectId)) throw new Error('Invalid object');
 if (reason && !drawer.reasonChips.includes(reason)) throw new Error('Invalid reason');
 const claim=await store.incrBy(`oddment:v1:${day}:user:${user}:claim`,1);
 if (claim===1) {
  const guess:Guess={objectId,correct:objectId===drawer.oddmentId,reason};
  await store.set(guessKey(day,user),JSON.stringify(guess));
  await store.incrBy(`oddment:v1:${day}:tally:${objectId}`,1);
 } else {
  // A concurrent request may arrive between claim and persistence.
  for (let i=0;i<30 && !await store.get(guessKey(day,user));i++) await new Promise(r=>setTimeout(r,10));
 }
 return { accepted:claim===1, ...(await state(store,day,user)) };
}
