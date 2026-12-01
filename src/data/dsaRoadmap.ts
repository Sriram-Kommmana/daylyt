import { DSA_BY_SLUG } from './dsaCatalog';

interface Pattern {
  id: string;
  title: string;
  learn: string;
  practice: string[];
}

const stages: { title: string; patterns: Pattern[] }[] = [
  {
    title: 'Arrays and search',
    patterns: [
      {
        id: 'hashing', title: 'Arrays & hashing',
        learn: 'Use sets for membership, maps for counts and indexes, and stable keys to group equivalent values.',
        practice: ['valid-anagram', 'two-sum', 'group-anagrams', 'longest-consecutive-sequence'],
      },
      {
        id: 'prefix-sums', title: 'Prefix sums & difference arrays',
        learn: 'Turn range queries into differences of prefixes. Track previous prefixes for target sums and mark range updates at their boundaries.',
        practice: ['range-sum-query-immutable', 'product-of-array-except-self', 'subarray-sum-equals-k', 'car-pooling'],
      },
      {
        id: 'two-pointers', title: 'Two pointers',
        learn: 'Use order or symmetry to decide which pointer can move. Explain why that move cannot skip a solution.',
        practice: ['valid-palindrome', 'two-sum-ii-input-array-is-sorted', '3sum', 'container-with-most-water', 'trapping-rain-water'],
      },
      {
        id: 'sliding-window', title: 'Sliding window',
        learn: 'Maintain a fixed or variable window and update its counts incrementally. Use a deque when you need the current maximum.',
        practice: ['permutation-in-string', 'longest-substring-without-repeating-characters', 'minimum-window-substring', 'sliding-window-maximum'],
      },
      {
        id: 'sorting', title: 'Sorting & selection',
        learn: 'Implement merge sort and quicksort, explain stability and worst-case costs, and use partitioning to select an element.',
        practice: ['sort-an-array', 'sort-colors', 'kth-largest-element-in-an-array', 'reverse-pairs'],
      },
      {
        id: 'binary-search', title: 'Binary search',
        learn: 'Define the search interval, handle duplicates with lower and upper bounds, and find the first feasible answer with a monotone predicate.',
        practice: ['binary-search', 'find-first-and-last-position-of-element-in-sorted-array', 'search-in-rotated-sorted-array', 'koko-eating-bananas'],
      },
      {
        id: 'matrices', title: 'Matrices',
        learn: 'Track row and column bounds, handle in-place transformations, and use 2D prefixes for rectangle queries.',
        practice: ['spiral-matrix', 'rotate-image', 'set-matrix-zeroes', 'range-sum-query-2d-immutable'],
      },
    ],
  },
  {
    title: 'Data structures and recursion',
    patterns: [
      {
        id: 'stacks', title: 'Stacks, queues & deques',
        learn: 'Match nested delimiters, evaluate postfix expressions, and use a monotonic stack for the next greater element and histogram boundaries.',
        practice: ['valid-parentheses', 'min-stack', 'evaluate-reverse-polish-notation', 'daily-temperatures', 'largest-rectangle-in-histogram'],
      },
      {
        id: 'linked-lists', title: 'Linked lists',
        learn: 'Use dummy nodes, preserve links during reversal, and use slow and fast pointers for cycles and midpoints.',
        practice: ['reverse-linked-list', 'merge-two-sorted-lists', 'linked-list-cycle-ii', 'reorder-list', 'reverse-nodes-in-k-group'],
      },
      {
        id: 'trees', title: 'Binary trees',
        learn: 'Choose DFS or level-order BFS. Define what each recursive call returns and use it for diameter, ancestors, and serialization.',
        practice: ['maximum-depth-of-binary-tree', 'binary-tree-level-order-traversal', 'diameter-of-binary-tree', 'lowest-common-ancestor-of-a-binary-tree', 'serialize-and-deserialize-binary-tree'],
      },
      {
        id: 'bst', title: 'Binary search trees',
        learn: 'Use ancestor bounds to validate ordering, inorder traversal to visit keys in order, and successor replacement when deleting a node.',
        practice: ['validate-binary-search-tree', 'kth-smallest-element-in-a-bst', 'binary-search-tree-iterator', 'delete-node-in-a-bst'],
      },
      {
        id: 'heaps', title: 'Heaps & priority queues',
        learn: 'Maintain a size-k heap, merge sorted streams, and keep two heaps balanced around the running median.',
        practice: ['top-k-frequent-elements', 'k-closest-points-to-origin', 'merge-k-sorted-lists', 'find-median-from-data-stream'],
      },
      {
        id: 'backtracking', title: 'Backtracking',
        learn: 'Define a state and choices, prune invalid branches, and undo choices when you return. Explain how you avoid duplicate outputs.',
        practice: ['subsets', 'permutations', 'combination-sum', 'word-search', 'n-queens'],
      },
      {
        id: 'tries', title: 'Tries & string matching',
        learn: 'Store shared prefixes in a trie and combine it with DFS. Use the KMP prefix table to reuse previous character matches.',
        practice: ['implement-trie-prefix-tree', 'design-add-and-search-words-data-structure', 'word-search-ii', 'find-the-index-of-the-first-occurrence-in-a-string', 'longest-happy-prefix'],
      },
    ],
  },
  {
    title: 'Graphs and optimization',
    patterns: [
      {
        id: 'graph-traversal', title: 'Graph traversal',
        learn: 'Model adjacency, mark visited nodes at the right time, and use BFS for unweighted shortest paths and multi-source searches.',
        practice: ['number-of-islands', 'clone-graph', 'rotting-oranges', '01-matrix', 'word-ladder'],
      },
      {
        id: 'graph-order', title: 'Cycles & dependencies',
        learn: 'Detect directed cycles with DFS state or indegrees, build a topological order, and check bipartite graphs with two-coloring.',
        practice: ['course-schedule', 'course-schedule-ii', 'is-graph-bipartite', 'alien-dictionary'],
      },
      {
        id: 'graph-weights', title: 'Shortest paths, union-find & MSTs',
        learn: 'Use Dijkstra for nonnegative edges, allow repeated relaxation when limits matter, and use path compression and union by size for connectivity and Kruskal.',
        practice: ['network-delay-time', 'cheapest-flights-within-k-stops', 'redundant-connection', 'accounts-merge', 'min-cost-to-connect-all-points'],
      },
      {
        id: 'intervals', title: 'Intervals & scheduling',
        learn: 'Check endpoint rules, merge overlaps, select compatible intervals by end time, and count concurrent events with a sweep or heap.',
        practice: ['merge-intervals', 'insert-interval', 'non-overlapping-intervals', 'meeting-rooms-iii', 'minimum-interval-to-include-each-query'],
      },
      {
        id: 'greedy', title: 'Greedy algorithms',
        learn: 'State the local choice and prove that an optimal solution can use it. Check tie handling and a counterexample to other choices.',
        practice: ['jump-game', 'jump-game-ii', 'gas-station', 'partition-labels', 'task-scheduler'],
      },
      {
        id: 'dp-one', title: '1D dynamic programming',
        learn: 'Write the state, transition, and base cases. Compare memoization, tabulation, and rolling state, and recognize when a greedy solution also works.',
        practice: ['climbing-stairs', 'house-robber', 'decode-ways', 'coin-change', 'longest-increasing-subsequence'],
      },
      {
        id: 'dp-two', title: 'Grid, string & knapsack DP',
        learn: 'Track two indices or a remaining budget. Choose the iteration order for 0/1 and unbounded choices and reason about empty prefixes.',
        practice: ['unique-paths', 'longest-common-subsequence', 'edit-distance', 'partition-equal-subset-sum', 'coin-change-ii'],
      },
    ],
  },
  {
    title: 'Bits, math and design',
    patterns: [
      {
        id: 'bits', title: 'Bit manipulation',
        learn: 'Use XOR cancellation, isolate and clear bits, and track fixed-width representations and signed shifts.',
        practice: ['single-number', 'number-of-1-bits', 'counting-bits', 'reverse-bits', 'bitwise-and-of-numbers-range'],
      },
      {
        id: 'math', title: 'Math & geometry',
        learn: 'Practice GCD, prime sieves, binary exponentiation, modular arithmetic, and integer slope comparisons.',
        practice: ['happy-number', 'powx-n', 'count-primes', 'max-points-on-a-line', 'detect-squares'],
      },
      {
        id: 'design', title: 'Data structure design',
        learn: 'Choose representations that support each operation, then explain amortized costs, eviction, ordering, and duplicate handling.',
        practice: ['lru-cache', 'time-based-key-value-store', 'insert-delete-getrandom-o1', 'design-twitter'],
      },
    ],
  },
  {
    title: 'Advanced practice',
    patterns: [
      {
        id: 'graph-advanced', title: 'Advanced graphs',
        learn: 'Use low-link values for bridges, distinguish strongly connected components, and build an Eulerian trail by consuming edges.',
        practice: ['swim-in-rising-water', 'critical-connections-in-a-network', 'reconstruct-itinerary'],
      },
      {
        id: 'range-queries', title: 'Fenwick trees & segment trees',
        learn: 'Support updates and range queries in logarithmic time. Compress sparse coordinates and propagate range updates when needed.',
        practice: ['range-sum-query-mutable', 'count-of-smaller-numbers-after-self', 'my-calendar-iii', 'range-module'],
      },
      {
        id: 'advanced-dp', title: 'Interval, tree, digit & game DP',
        learn: 'Choose the state for an interval, tree subtree, tight digit prefix, or turn. Identify the order in which smaller states must be solved.',
        practice: ['burst-balloons', 'house-robber-iii', 'number-of-digit-one', 'stone-game'],
      },
    ],
  },
];

export const DSA_ROADMAP = stages.map((stage) => ({
  title: stage.title,
  patterns: stage.patterns.map(({ practice, ...pattern }) => ({
    ...pattern,
    problems: practice.map((slug) => {
      const problem = DSA_BY_SLUG.get(slug);
      if (!problem) throw new Error(`Missing DSA roadmap problem: ${slug}`);
      return problem;
    }),
  })),
}));

export const DSA_ROADMAP_PROBLEMS = DSA_ROADMAP.flatMap((stage) => stage.patterns.flatMap((pattern) => pattern.problems));
