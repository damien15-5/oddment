import type { Store, Transaction } from './game';

// WATCH snapshots versions; EXEC checks and applies the queue without yielding.
export function memoryStore(): Store {
 const values=new Map<string,string>();
 const versions=new Map<string,number>();
 return {
  async get(key) { return values.get(key) ?? null; },
  async watch(...keys) {
   const watched=keys.map(key=>[key,versions.get(key) ?? 0] as const);
   const queue: Array<() => unknown> = [];
   const tx:Transaction={
    async multi() {},
    async set(key,value) { queue.push(()=>{values.set(key,value);versions.set(key,(versions.get(key)??0)+1);return 'OK'}); },
    async incrBy(key,value) { queue.push(()=>{const n=Number(values.get(key)??0)+value;values.set(key,String(n));versions.set(key,(versions.get(key)??0)+1);return n}); },
    async exec() { if(watched.some(([key,version])=>(versions.get(key)??0)!==version)) return []; return queue.map(op=>op()); },
    async unwatch() {},
   };
   return tx;
  },
 };
}
