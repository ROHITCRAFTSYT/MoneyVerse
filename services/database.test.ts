import { describe, it, expect, beforeEach } from 'vitest';
import { db, readJson } from './database';
import { UserProfile } from '../types';

const store = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
  key: () => null,
  length: 0,
} as Storage;

beforeEach(() => {
  store.clear();
});

describe('readJson', () => {
  it('returns the fallback for missing, corrupt or wrongly-shaped values', () => {
    expect(readJson('missing', [])).toEqual([]);
    store.set('bad', '{"oops');
    expect(readJson('bad', [])).toEqual([]);
    store.set('obj', '{"a":1}');
    expect(readJson('obj', [])).toEqual([]);
    store.set('arr', '[1,2]');
    expect(readJson('arr', {})).toEqual({});
    store.set('num', '7');
    expect(readJson<object | null>('num', null)).toBeNull();
  });

  it('returns stored values that match the expected shape', () => {
    store.set('arr', '[1,2]');
    expect(readJson('arr', [])).toEqual([1, 2]);
    store.set('user', '{"name":"Ria"}');
    expect(readJson<object | null>('user', null)).toEqual({ name: 'Ria' });
  });
});

describe('db', () => {
  it('survives corrupted transactions instead of throwing', async () => {
    store.set('mv_transactions', 'not json');
    await expect(db.transactions.getAll()).resolves.toEqual([]);
    const tx = { id: 't1' } as never;
    await expect(db.transactions.add(tx)).resolves.toEqual([tx]);
  });

  it('falls back to default quests when storage is corrupt', async () => {
    store.set('mv_quests', '{bad');
    const defaults = [{ id: 'q1' }] as never[];
    await expect(db.quests.get(defaults)).resolves.toBe(defaults);
  });

  it('reset clears only MoneyVerse keys', async () => {
    store.set('mv_goals', '[]');
    store.set('mv_orders', '[]');
    store.set('other_app', 'keep me');
    const user = { name: 'Ria' } as UserProfile;
    await db.user.reset(user);
    expect(store.get('other_app')).toBe('keep me');
    expect(store.has('mv_goals')).toBe(false);
    expect(JSON.parse(store.get('mv_user')!)).toEqual(user);
  });
});
