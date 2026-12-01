import { Hono } from 'hono';
import { context, redis } from '@devvit/web/server';
import { utcToday } from '../../shared/catalog';
import { lock, state } from '../../shared/game';
export const api = new Hono();
api.get('/state', async c => { if (!context.userId) return c.json({error:'Sign in to play.'},401); return c.json(await state(redis,utcToday(),context.userId)); });
api.post('/lock', async c => { if (!context.userId) return c.json({error:'Sign in to play.'},401); try { const body=await c.req.json(); return c.json(await lock(redis,utcToday(),context.userId,body.objectId,body.reason || '')); } catch { return c.json({error:'Invalid selection.'},400); } });
