import { describe, expect, it } from 'vitest';
import oldTopics from '../data/dsaUnion.json';
import learnYardTopics from '../data/dsaLearnYard.json';
import { DSA_PROBLEMS, DSA_TOPICS, dsaProblemForSavedId } from '../data/dsaCatalog';
import { DSA_ROADMAP, DSA_ROADMAP_PROBLEMS } from '../data/dsaRoadmap';
import { alive, db, toggleDsaProgress } from './db';

describe('DSA catalog and roadmap', () => {
  it('keeps one visible entry per problem and resolves every older progress ID', () => {
    const ids = DSA_PROBLEMS.map(({ id }) => id);
    const slugs = DSA_PROBLEMS.flatMap(({ lc }) => lc || []);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(DSA_TOPICS.flatMap(({ problems }) => problems).map(({ id }) => id).sort()).toEqual([...ids].sort());

    for (const { problems } of [...oldTopics, ...learnYardTopics]) {
      for (const { id } of problems) expect(dsaProblemForSavedId(id), id).toBeDefined();
    }

    expect(dsaProblemForSavedId('trapping-rain-water-problem')).toBe(dsaProblemForSavedId('trapping-rainwater'));
    const titles = DSA_PROBLEMS.map(({ title }) => title);
    expect(titles).toContain('Trapping Rainwater');
    expect(titles).toContain('Trapping Rain Water II');
  });

  it('uses distinct, directly linked catalog questions throughout the roadmap', () => {
    const ids = DSA_ROADMAP_PROBLEMS.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(DSA_ROADMAP.every(({ patterns }) => patterns.every(({ learn, problems }) =>
      Boolean(learn) && problems.length >= 3 && problems.every(({ lc, url }) => lc || url)))).toBe(true);
  });
});

describe('DSA duplicate progress', () => {
  it('recognizes a saved duplicate and syncs clearing the whole group', async () => {
    const id = 'trapping-rainwater';
    const duplicate = 'trapping-rain-water-problem';
    const keys = [`arc:dsa:${id}`, `arc:dsa:${duplicate}`];
    const outboxKeys = keys.map((key) => `arcProgress|${key}`);
    await db.arcProgress.put({ id: keys[1], track: 'dsa', itemId: duplicate, updatedAt: 1 });

    try {
      const before = alive(await db.arcProgress.where('track').equals('dsa').toArray());
      expect(before.map((row) => dsaProblemForSavedId(row.itemId)?.id)).toEqual([id]);

      await toggleDsaProgress(id, [duplicate]);
      const cleared = await db.arcProgress.bulkGet(keys);
      expect(cleared.map((row) => row?.deleted)).toEqual([1, 1]);
      const queued = await db.outbox.bulkGet(outboxKeys);
      expect(queued.map((row) => row?.id)).toEqual(keys);

      await toggleDsaProgress(id, [duplicate]);
      const active = alive((await db.arcProgress.bulkGet(keys)).flatMap((row) => row ?? []));
      expect(active.map((row) => row.itemId)).toEqual([id]);
    } finally {
      await db.arcProgress.bulkDelete(keys);
      await db.outbox.bulkDelete(outboxKeys);
    }
  });
});
