import legacyTopics from './dsaUnion.json';
import learnYardTopics from './dsaLearnYard.json';
import duplicateIds from './dsaDuplicates.json';

export const DSA_DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;
export type DsaDifficulty = (typeof DSA_DIFFICULTIES)[number];
type DsaSource = 'striver' | 'babbar' | 'learnyard' | 'leetcode';

interface CatalogEntry {
  id: string;
  title: string;
  difficulty: DsaDifficulty;
  lc: string;
  url?: string;
  sources: DsaSource[];
}

export interface DsaProblem extends CatalogEntry {
  topic: string;
  aliases: string[];
  duplicateIds: string[];
}

interface CatalogTopic {
  id: string;
  title: string;
  problems: CatalogEntry[];
}

const topicTitles = {
  basics: 'Foundations',
  arrays: 'Arrays',
  hashing: 'Hash Maps & Sets',
  'prefix-sums': 'Prefix Sums & Sweep Line',
  'two-pointer-sliding': 'Two Pointers & Sliding Window',
  sorting: 'Sorting & Selection',
  'binary-search': 'Binary Search',
  matrices: 'Matrices',
  strings: 'Strings & Pattern Matching',
  'stacks-queues': 'Stacks & Queues',
  'linked-list': 'Linked Lists',
  trees: 'Binary Trees',
  bst: 'Binary Search Trees',
  heaps: 'Heaps & Priority Queues',
  intervals: 'Intervals & Scheduling',
  greedy: 'Greedy Algorithms',
  recursion: 'Recursion & Backtracking',
  tries: 'Tries',
  graphs: 'Graphs',
  dp: 'Dynamic Programming',
  'bit-manipulation': 'Bit Manipulation',
  'combinatorics-geometry': 'Math & Geometry',
  'data-structure-design': 'Data Structure Design',
  'advanced-dp': 'Advanced Dynamic Programming',
  'game-theory': 'Game Theory',
  'advanced-algorithms': 'Advanced Algorithms',
};

type TopicId = keyof typeof topicTitles;

const binarySearchIds = new Set([
  'search-x-in-sorted-array', 'lower-bound', 'upper-bound',
  'search-insert-position', 'floor-and-ceil-in-sorted-array', 'first-and-last-occurrence',
  'count-occurrences-in-a-sorted-array', 'search-in-rotated-sorted-array-i', 'search-in-rotated-sorted-array-ii',
  'find-minimum-in-rotated-sorted-array', 'find-out-how-many-times-the-array-is-rotated', 'single-element-in-a-sorted-array',
  'find-peak-element', 'find-square-root-of-a-number', 'find-nth-root-of-a-number',
  'koko-eating-bananas', 'minimum-days-to-make-m-bouquets', 'find-the-smallest-divisor',
  'capacity-to-ship-packages-within-d-days', 'kth-missing-positive-number', 'aggressive-cows',
  'book-allocation-problem', 'split-array-largest-sum', 'painter-s-partition',
  'minimize-max-distance-to-gas-station', 'median-of-2-sorted-arrays', 'kth-element-of-2-sorted-arrays',
  'find-row-with-maximum-1-s', 'search-in-a-2d-matrix', 'search-in-2d-matrix-ii',
  'find-peak-element-ii', 'matrix-median',
]);

const bstIds = new Set([
  'introduction-to-bst', 'search-in-a-binary-search-tree', 'find-min-max-in-bst',
  'floor-and-ceil-in-a-bst', 'floor-in-a-binary-search-tree', 'insert-a-given-node-in-bst',
  'delete-a-node-in-bst', 'kth-smallest-and-largest-element-in-bst', 'check-if-a-tree-is-a-bst-or-not',
  'lca-in-bst', 'construct-a-bst-from-a-preorder-traversal', 'inorder-successor-predecessor-in-bst',
  'merge-2-bst-s', 'two-sum-in-bst-check-if-there-exists-a-pair-with-sum-k', 'correct-bst-with-two-nodes-swapped',
  'largest-bst-in-binary-tree', 'fina-a-value-in-a-bst', 'find-min-and-max-value-in-a-bst',
  'find-inorder-successor-and-inorder-predecessor-in-a-bst', 'populate-inorder-successor-of-all-nodes', 'find-lca-of-2-nodes-in-a-bst',
  'construct-bst-from-preorder-traversal', 'convert-binary-tree-into-bst', 'convert-a-normal-bst-into-a-balanced-bst',
  'merge-two-bst-v-v-v-imp', 'find-kth-smallest-element-in-a-bst', 'count-pairs-from-2-bst-whose-sum-is-equal-to-given-value-x',
  'find-the-median-of-bst-in-o-n-time-and-o-1-space', 'count-bst-ndoes-that-lie-in-a-given-range', 'replace-every-element-with-the-least-greater-element-on-its-right',
  'check-preorder-is-valid-or-not', 'check-whether-bst-contains-dead-end', 'largest-bst-in-a-binary-tree-v-v-v-v-v-imp',
  'flatten-bst-to-sorted-list',
]);

const matrixIds = new Set([
  'set-matrix-zeroes', 'rotate-matrix-by-90-degrees', 'print-the-matrix-in-spiral-manner',
  'print-elements-in-sorted-order-using-row-column-wise-sorted-matrix', 'find-a-specific-pair-in-matrix', 'kth-smallest-element-in-a-row-cpumn-wise-sorted-matrix',
  'common-elements-in-all-rows-of-a-given-matrix', 'count-of-number-of-given-string-in-2d-character-array', 'search-a-word-in-a-2d-grid-of-characters',
  'distance-of-nearest-cell-having-1-in-a-binary-matrix', 'maximum-rectangle-area-with-all-1-s-dp-55', 'count-square-submatrices-with-all-ones-dp-56',
  'maximum-size-square-sub-matrix-with-all-1s', 'largest-rectangular-sub-matrix-whose-sum-is-0', 'largest-area-rectangular-sub-matrix-with-equal-number-of-1-s-and-0-s-imp',
  'maximum-sum-rectangle-in-a-2d-matrix',
]);

const intervalKeys = new Set([
  'given-n-appointments-find-the-conflicting-appointments', 'merge-intervals', 'n-meetings-in-one-room',
  'minimum-number-of-platforms-required-for-a-railway', 'insert-interval', 'non-overlapping-intervals',
  'maximum-trains-for-which-stoppage-can-be-provided', 'car-pooling', 'minimum-interval-to-include-each-query',
  'meeting-rooms-iii', 'my-calendar-iii',
]);

const designSlugs = new Set([
  'lru-cache', 'lfu-cache', 'time-based-key-value-store', 'insert-delete-getrandom-o1', 'design-twitter',
]);

// These entries fill gaps in the interview roadmap and link to the original practice problems.
const interviewAdditions: [TopicId, string, string, DsaDifficulty][] = [
  ['two-pointer-sliding', 'two-sum-ii-input-array-is-sorted', 'Two Sum II', 'Medium'],
  ['linked-list', 'reorder-list', 'Reorder List', 'Medium'],
  ['graphs', 'reconstruct-itinerary', 'Reconstruct Itinerary', 'Hard'],
  ['combinatorics-geometry', 'happy-number', 'Happy Number', 'Easy'],
  ['combinatorics-geometry', 'detect-squares', 'Detect Squares', 'Medium'],
  ['data-structure-design', 'insert-delete-getrandom-o1', 'Insert Delete GetRandom O(1)', 'Medium'],
  ['intervals', 'my-calendar-iii', 'My Calendar III', 'Hard'],
  ['graphs', '01-matrix', '01 Matrix', 'Medium'],
  ['strings', 'palindromic-substrings', 'Palindromic Substrings', 'Medium'],
];

const corrections: Record<string, Partial<Pick<CatalogEntry, 'title' | 'lc' | 'url' | 'difficulty'>>> = {
  'find-missing-number': { title: 'Missing Number', lc: 'missing-number', difficulty: 'Easy' },
  'given-a-sequence-of-words-print-all-anagrams-together': { title: 'Group Anagrams', lc: 'group-anagrams', difficulty: 'Medium' },
  'check-if-two-strings-are-anagram-of-each-other': { title: 'Valid Anagram', difficulty: 'Easy' },
  'count-subarrays-with-given-sum': { title: 'Subarray Sum Equals K' },
  'k-th-largest-element-in-an-array': { title: 'Kth Largest Element in an Array', lc: 'kth-largest-element-in-an-array', difficulty: 'Medium' },
  'lru-cache': { lc: 'lru-cache' },
  'count-the-number-of-set-bits': { title: 'Number of 1 Bits', lc: 'number-of-1-bits', difficulty: 'Easy' },
  'longest-common-subsequence': { title: 'Longest Common Subsequence', lc: 'longest-common-subsequence', difficulty: 'Medium' },
  'longest-increasing-subsequence-dp-43': { title: 'Longest Increasing Subsequence', lc: 'longest-increasing-subsequence', difficulty: 'Medium' },
  'coin-change-2-dp-22': { title: 'Coin Change II', difficulty: 'Medium' },
  'kmp-algorithm-or-lps-array': { title: 'Find the Index of the First Occurrence in a String', lc: 'find-the-index-of-the-first-occurrence-in-a-string', difficulty: 'Easy' },
  'count-palindromic-subsequences': { lc: '' },
  'distance-of-nearest-cell-having-1-in-a-binary-matrix': {
    title: 'Distance of Nearest Cell Having 1',
    lc: '',
    url: 'https://www.geeksforgeeks.org/problems/distance-of-nearest-cell-having-1-1587115620/1',
    difficulty: 'Medium',
  },
};

const sources = [
  ...(legacyTopics as CatalogTopic[]).flatMap(({ id, problems }) => problems.map((problem) => ({ ...problem, topic: id }))),
  ...(learnYardTopics as CatalogTopic[]).flatMap(({ id, problems }) =>
    problems.map((problem) => ({ ...problem, topic: id === 'arrays' ? 'matrices' : id }))),
  ...interviewAdditions.map(([topic, lc, title, difficulty]): CatalogEntry & { topic: string } => ({
    id: `interview-${lc}`, lc, title, difficulty, topic, sources: ['leetcode'],
  })),
];

const rawById = new Map(sources.map((problem) => [problem.id, problem]));
const duplicatesById: Record<string, string[]> = duplicateIds;
const keptById = new Map(Object.entries(duplicatesById).flatMap(([keptId, duplicates]) =>
  duplicates.map((id) => [id, keptId] as const)));

function topicFor(problem: CatalogEntry & { topic: string }): string {
  if (intervalKeys.has(problem.lc || problem.id)) return 'intervals';
  if (bstIds.has(problem.id)) return 'bst';
  if (binarySearchIds.has(problem.id)) return 'binary-search';
  if (matrixIds.has(problem.id)) return 'matrices';
  if (designSlugs.has(problem.lc)) return 'data-structure-design';
  if (problem.lc === 'group-anagrams') return 'hashing';
  if (problem.lc === 'product-of-array-except-self' || problem.lc === 'subarray-sum-equals-k') return 'prefix-sums';
  if (problem.lc === 'sliding-window-maximum' || problem.lc === 'minimum-window-substring') return 'two-pointer-sliding';
  if (problem.lc === 'word-break') return 'dp';
  return problem.topic;
}

export const DSA_PROBLEMS: DsaProblem[] = sources.filter((entry) => !keptById.has(entry.id)).map((entry) => {
  const oldIds = duplicatesById[entry.id] ?? [];
  const copies = oldIds.flatMap((id) => rawById.get(id) ?? []);
  const linked = entry.lc || entry.url ? entry : copies.find((copy) => copy.lc || copy.url) ?? entry;
  const problem = { ...entry, ...linked, ...corrections[entry.id], id: entry.id, topic: entry.topic };
  const verifiedSources = [entry, ...copies].flatMap((copy) =>
    copy.sources.filter((source) => source !== 'learnyard' || copy.id.startsWith('learnyard-')));
  return {
    ...problem,
    topic: topicFor(problem),
    sources: [...new Set(verifiedSources)],
    aliases: [...new Set([entry.title, ...copies.map((copy) => copy.title)])].filter((title) => title !== problem.title),
    duplicateIds: oldIds,
  };
});

export const DSA_TOPICS = Object.entries(topicTitles).map(([id, title]) => ({
  id,
  title,
  problems: DSA_PROBLEMS.filter((problem) => problem.topic === id),
})).filter((topic) => topic.problems.length > 0);

const dsaById = new Map(DSA_PROBLEMS.map((problem) => [problem.id, problem]));
export const DSA_BY_SLUG = new Map(DSA_PROBLEMS.filter((problem) => problem.lc).map((problem) => [problem.lc, problem]));

export function dsaProblemForSavedId(id: string) {
  return dsaById.get(keptById.get(id) ?? id);
}
