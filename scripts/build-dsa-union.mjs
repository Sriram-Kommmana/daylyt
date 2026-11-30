import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  console.log('Fetching Striver A2Z problems...');
  const resStriver = await fetch('https://raw.githubusercontent.com/vaibhav7087/ascend_bot/main/data/tuf_problems.json');
  const striverData = await resStriver.json();

  console.log('Fetching Love Babbar 450 problems...');
  const resBabbar = await fetch('https://raw.githubusercontent.com/AsishRaju/450-DSA/master/450DSA.json');
  const babbarData = await resBabbar.json();

  console.log(`Striver total: ${striverData.problems.length}`);
  console.log(`Babbar total: ${babbarData.Sheet1.length}`);

  // Normalization helper
  function normalizeTitle(t) {
    return t
      .toLowerCase()
      .replace(/\[.*?\]|\(.*?\)/g, '')
      .replace(/[^a-z0-9]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function slugify(t) {
    return t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function extractLeetCodeSlug(url) {
    if (!url) return '';
    const m = url.match(/leetcode\.com\/problems\/([^/?#]+)/i);
    return m ? m[1].toLowerCase() : '';
  }

  // Topic normalizer
  function mapTopic(rawTopic) {
    const t = (rawTopic || '').toLowerCase();
    if (t.includes('basic') && !t.includes('tree') && !t.includes('string')) return 'basics';
    if (t.includes('sort') && !t.includes('search')) return 'sorting';
    if (t.includes('array') || t.includes('matrix')) return 'arrays';
    if (t.includes('binary search') || t.includes('searching')) return 'binary-search';
    if (t.includes('string')) return 'strings';
    if (t.includes('link')) return 'linked-list';
    if (t.includes('recursion') || t.includes('backtrack')) return 'recursion';
    if (t.includes('bit')) return 'bit-manipulation';
    if (t.includes('stack') || t.includes('queue')) return 'stacks-queues';
    if (t.includes('sliding') || t.includes('two pointer')) return 'two-pointer-sliding';
    if (t.includes('heap')) return 'heaps';
    if (t.includes('greedy')) return 'greedy';
    if (t.includes('bst') || t.includes('binary search tree')) return 'bst';
    if (t.includes('tree')) return 'trees';
    if (t.includes('graph')) return 'graphs';
    if (t.includes('dynamic') || t.includes('dp')) return 'dp';
    if (t.includes('trie')) return 'tries';
    return 'arrays';
  }

  const TOPIC_TITLES = {
    'basics': 'Learn the Basics',
    'arrays': 'Arrays & Matrix',
    'strings': 'Strings',
    'binary-search': 'Binary Search',
    'sorting': 'Sorting Techniques',
    'linked-list': 'Linked List',
    'recursion': 'Recursion & Backtracking',
    'stacks-queues': 'Stacks & Queues',
    'two-pointer-sliding': 'Sliding Window & Two Pointers',
    'trees': 'Binary Trees',
    'bst': 'Binary Search Trees',
    'heaps': 'Heaps & Priority Queue',
    'greedy': 'Greedy Algorithms',
    'graphs': 'Graphs',
    'dp': 'Dynamic Programming',
    'tries': 'Tries',
    'bit-manipulation': 'Bit Manipulation',
  };

  // Map to hold unique problems keyed by normalized title or leetcode slug
  const problemMap = new Map(); // key -> Problem

  // 1. Process Striver problems
  for (const p of striverData.problems) {
    const lcSlug = extractLeetCodeSlug(p.leetcode);
    const norm = normalizeTitle(p.name);
    const key = lcSlug ? `lc:${lcSlug}` : `title:${norm}`;
    const topicId = mapTopic(p.category || p.subcategory);

    const diff = p.difficulty === 'Hard' ? 'Hard' : p.difficulty === 'Medium' ? 'Medium' : 'Easy';

    problemMap.set(key, {
      id: slugify(p.name),
      title: p.name.trim(),
      difficulty: diff,
      lc: lcSlug,
      topicId,
      sources: new Set(['striver', 'learnyard']),
      norm,
    });
  }

  // 2. Process Babbar problems
  for (const b of babbarData.Sheet1) {
    const title = (b['Problem: '] || '').trim();
    if (!title) continue;
    const url = (b.URL || '').trim();
    const lcSlug = extractLeetCodeSlug(url);
    const norm = normalizeTitle(title);

    // Try finding existing problem by LC slug or normalized title
    let matchKey = null;
    if (lcSlug && problemMap.has(`lc:${lcSlug}`)) {
      matchKey = `lc:${lcSlug}`;
    } else if (problemMap.has(`title:${norm}`)) {
      matchKey = `title:${norm}`;
    } else {
      // Fuzzy check: check if any problem has almost identical norm
      for (const [k, existing] of problemMap) {
        if (existing.norm === norm || (norm.length > 8 && existing.norm.includes(norm)) || (existing.norm.length > 8 && norm.includes(existing.norm))) {
          matchKey = k;
          break;
        }
      }
    }

    const topicId = mapTopic(b['Topic:']);

    if (matchKey) {
      const item = problemMap.get(matchKey);
      item.sources.add('babbar');
      if (!item.lc && lcSlug) item.lc = lcSlug;
    } else {
      const key = lcSlug ? `lc:${lcSlug}` : `title:${norm}`;
      problemMap.set(key, {
        id: slugify(title) || `p-${problemMap.size}`,
        title,
        difficulty: 'Medium', // default if not specified
        lc: lcSlug,
        topicId,
        sources: new Set(['babbar']),
        norm,
      });
    }
  }

  console.log(`Total UNION problems: ${problemMap.size}`);

  // Group by topic
  const topicsMap = new Map();
  for (const tid of Object.keys(TOPIC_TITLES)) {
    topicsMap.set(tid, { id: tid, title: TOPIC_TITLES[tid], problems: [] });
  }

  // Ensure unique IDs per topic
  const usedIds = new Set();

  for (const item of problemMap.values()) {
    let cleanId = item.id;
    if (usedIds.has(cleanId)) {
      cleanId = `${cleanId}-${Math.floor(Math.random() * 1000)}`;
    }
    usedIds.add(cleanId);

    const topic = topicsMap.get(item.topicId) || topicsMap.get('arrays');
    topic.problems.push({
      id: cleanId,
      title: item.title,
      difficulty: item.difficulty,
      lc: item.lc,
      sources: Array.from(item.sources),
    });
  }

  const resultTopics = Array.from(topicsMap.values()).filter(t => t.problems.length > 0);

  // Generate output file
  const outPath = path.resolve(__dirname, '../src/data/dsaUnion.json');
  fs.writeFileSync(outPath, JSON.stringify(resultTopics, null, 2), 'utf-8');
  console.log(`Saved ${problemMap.size} problems into ${outPath}`);
}

main().catch(console.error);
