import { drawerForDay, previousDay, validDay } from './catalog';
export type Transaction = { multi():Promise<void>; set(key:string,value:string):Promise<unknown>; incrBy(key:string,value:number):Promise<unknown>; exec():Promise<unknown[]>; unwatch():Promise<unknown> };
export type Store = { get(key:string):Promise<string|null|undefined>; watch(...keys:string[]):Promise<Transaction> };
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
 const key=guessKey(day,user);
 const tx=await store.watch(key);
 if (await store.get(key)) {
  await tx.unwatch();
  return { accepted:false, ...(await state(store,day,user)) };
 }
 const guess:Guess={objectId,correct:objectId===drawer.oddmentId,reason};
 await tx.multi();
 await tx.set(key,JSON.stringify(guess));
 await tx.incrBy(`oddment:v1:${day}:tally:${objectId}`,1);
 const result=await tx.exec();
 const accepted=result.length===2;

 return { accepted, ...(await state(store,day,user)) };
}
