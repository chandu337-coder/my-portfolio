/**
 * DAA Academic Self-Learning Portfolio — Centralized Data
 * All editable text lives here. Components stay clean.
 */

export const siteProfile = {
  monogram: 'DAA',
  fullName: 'T. Thirta Chandra',
  title: 'SELF-LEARNING PORTFOLIO',
  subtitle: 'Design & Analysis of Algorithms · Semester III',
  status: {
    active: true,
    label: 'Exploring algorithmic design & analysis',
  },
  year: '2026',
};

export const navLinks = [
  { id: 'home', index: '00', label: 'Home', href: '#top' },
  { id: 'theory', index: '01', label: 'Theory', href: '#theory' },
  { id: 'lab', index: '02', label: 'Lab', href: '#lab' },
  { id: 'references', index: '03', label: 'References', href: '#references' },
];

export const heroContent = {
  headlineLines: [
    { text: 'DESIGN & ANALYSIS', style: 'display' },
    {
      parts: [
        { text: 'of Algorithms', style: 'serif-accent' },
      ],
    },
  ],
  intro:
    'A structured self-learning journey through the fundamentals of algorithm design, complexity analysis, and core problem-solving techniques — from asymptotic reasoning to dynamic programming and NP-completeness.',
  primaryCta: {
    label: 'Explore Theory',
    href: '#theory',
  },
  secondaryCta: {
    label: 'View Lab Work',
    href: '#lab',
  },
  focusPanel: {
    index: 'SEM III // MODULES',
    title: 'Algorithms Covered',
    summary:
      'Five core algorithm design paradigms with hands-on lab implementation and complexity analysis.',
    highlights: [
      { label: 'Paradigms', value: '5 Modules' },
      { label: 'Languages', value: 'C · Python · Pseudocode' },
      { label: 'Complexity', value: 'Asymptotic Analysis' },
      { label: 'Lab Experiments', value: '10 Implementations' },
    ],
  },
};

export const marqueeItems = [
  'DIVIDE & CONQUER',
  'GREEDY ALGORITHMS',
  'DYNAMIC PROGRAMMING',
  'GRAPH ALGORITHMS',
  'NP-COMPLETE PROBLEMS',
  'COMPLEXITY ANALYSIS',
  'DESIGN PATTERNS',
  'OPTIMIZATION',
];

/* ── THEORY ─────────────────────────────────────────────────────────── */

export const theoryContent = {
  index: '01',
  eyebrow: 'Theory',
  titleLead: 'Algorithmic Design',
  titleAccent: 'Paradigms',
  titleTail: 'explored.',
  intro:
    'Each module below pairs a core design paradigm with its representative algorithms, time-complexity reasoning, and the key insight that makes it work. Theory is the foundation; the lab section shows where it lands in code.',
  modules: [
    {
      code: 'T01',
      id: 'divide-conquer',
      title: 'Divide & Conquer',
      subtitle: 'Split — Solve — Combine',
      description:
        'The problem is recursively decomposed into independent subproblems of smaller size, solved independently, and their results are combined. The recurrence T(n) = aT(n/b) + f(n) governs the total cost, and the Master Theorem gives closed-form bounds without full induction.',
      algorithms: [
        'Merge Sort',
        'Quick Sort',
        'Binary Search',
        'Closest Pair of Points',
        'Karatsuba Multiplication',
      ],
      keyInsight:
        'The Master Theorem (CLRS §4.5) eliminates the need to solve recurrences by hand for the standard form aT(n/b)+f(n).',
      complexity: 'O(n log n) — Merge Sort · O(n log²n) expected — Quick Sort',
    },
    {
      code: 'T02',
      id: 'greedy',
      title: 'Greedy Algorithms',
      subtitle: 'Local Choice → Global Optimum',
      description:
        'A greedy strategy makes the locally optimal choice at every step, hoping to reach a globally optimal solution. Correctness is proven via an exchange argument: any optimal solution can be transformed into the greedy one without increasing cost.',
      algorithms: [
        "Fractional Knapsack",
        'Activity Selection',
        'Huffman Coding',
        "Dijkstra's SPT",
        "Kruskal's MST",
        "Prim's MST",
      ],
      keyInsight:
        'Greedy is not universally correct — a greedy choice function must be proven to satisfy the optimal-substructure property before it can be trusted.',
      complexity: 'O(n log n) — Kruskal/Prim · O((V+E) log V) — Dijkstra',
    },
    {
      code: 'T03',
      id: 'dynamic-programming',
      title: 'Dynamic Programming',
      subtitle: 'Overlap · Memoization · Tabulation',
      description:
        'DP exploits two properties: overlapping subproblems (the same subproblem is solved many times in naïve recursion) and optimal substructure (an optimal solution contains optimal sub-solutions). Either top-down memoization or bottom-up tabulation converts exponential time into polynomial time.',
      algorithms: [
        'Fibonacci (Memoized)',
        '0/1 Knapsack',
        'Longest Common Subsequence',
        'Shortest Path (Bellman-Ford)',
        'All-Pairs Shortest Path (Floyd-Warshall)',
        'Matrix Chain Multiplication',
      ],
      keyInsight:
        'The state space size determines memory; the recurrence structure determines time. A 2D DP table costs O(mn) memory and can often be reduced to O(min(m,n)) with a rolling window.',
      complexity: 'O(V·E) — Bellman-Ford · O(V³) — Floyd-Warshall',
    },
    {
      code: 'T04',
      id: 'graph-algorithms',
      title: 'Graph Algorithms',
      subtitle: 'Traversal · Shortest Path · Spanning Trees',
      description:
        'Graphs formalize the study of connectivity and path optimization. Traversal (BFS/DFS) gives the backbone; shortest-path and minimum-spanning-tree algorithms exploit specific graph properties — non-negative weights, cycle-optimality, cut properties — to produce provably optimal structures.',
      algorithms: [
        'BFS & DFS',
        "Dijkstra's Algorithm",
        'Bellman-Ford',
        'Floyd-Warshall',
        "Kruskal's MST",
        "Prim's MST",
        'Topological Sort',
        'Euler & Hamilton Paths',
      ],
      keyInsight:
        'The cut property (CLRS §23.1) is the key to MST correctness: for any cut, the lightest edge crossing the cut belongs to every MST. This is why Kruskal and Prim are correct despite making very different local choices.',
      complexity: 'O(V+E) — BFS/DFS · O(E log V) — Dijkstra (heap)',
    },
    {
      code: 'T05',
      id: 'np-complete',
      title: 'NP & NP-Complete',
      subtitle: 'Intractability · Reductions · Approximation',
      description:
        'NP captures problems whose solutions can be verified in polynomial time. NP-complete problems are the hardest in NP: if any one is solved in polynomial time, all of them are. Reductions (A ≤p B) prove hardness without constructing an algorithm, and approximation ratios quantify how close we can get when exact solutions are out of reach.',
      algorithms: [
        'Hamiltonian Cycle (NP-C)',
        'Traveling Salesman (NP-Hard)',
        'Subset Sum (NP-C)',
        'Clique Problem (NP-C)',
        '3-SAT (Karp’s First NP-Complete Problem)',
        'Vertex Cover Approximation',
      ],
      keyInsight:
        'Polynomial-time reductions are the workhorse of NP-completeness proofs: to show B is NP-hard, reduce a known NP-complete problem A to B in polynomial time. If P = NP, all NP problems would be in P.',
      complexity: 'O(2ⁿ · poly(n)) brute-force · O(n log n) approximation (2-approx) for Vertex Cover',
    },
  ],
};

/* ── LAB ────────────────────────────────────────────────────────────── */

export const labContent = {
  index: '02',
  eyebrow: 'Lab Experiments',
  titleLead: 'Algorithmic',
  titleAccent: 'Implementations',
  titleTail: 'in code.',
  intro:
    'Each experiment pairs a theory module with a concrete program. Complexity is measured empirically where noted, and correctness is verified against known optimal or brute-force baselines.',
  experiments: [
    {
      code: 'L01',
      theoryRef: 'T01',
      title: 'Merge Sort & Binary Search',
      module: 'Divide & Conquer',
      language: 'C',
      status: 'Implemented',
      summary:
        'Recursive divide-and-conquer sort with O(n log n) guarantee and binary search over the sorted array. Measured against quicksort on random inputs of varying size.',
      output:
        'Time-comparison table for n = 10³ to 10⁶. Merge sort consistently outperforms quicksort on already-sorted inputs.',
      files: ['mergesort.c', 'binary_search.c'],
    },
    {
      code: 'L02',
      theoryRef: 'T02',
      title: 'Greedy: Activity Selection & Knapsack',
      module: 'Greedy Algorithms',
      language: 'C',
      status: 'Implemented',
      summary:
        'Two greedy strategies: interval scheduling (earliest-finish-time) and fractional knapsack (ratio-of-value-to-weight). Correctness proven by exchange argument.',
      output:
        'Activity selection returns optimal set of non-overlapping activities. Fractional knapsack result verified against brute-force for small n.',
      files: ['activity_selection.c', 'knapsack_fractional.c'],
    },
    {
      code: 'L03',
      theoryRef: 'T02',
      title: 'Dijkstra’s Shortest Path',
      module: 'Greedy / Graph',
      language: 'Python',
      status: 'Implemented',
      summary:
        'Single-source shortest path on a weighted graph using a priority queue (heapq). Handles non-negative edge weights. Verified against BFS on unit-weight graphs.',
      output:
        'Correct shortest-path tree for random graphs up to 10⁴ nodes. Heap-based version runs ~4× faster than naive O(V²) on sparse graphs.',
      files: ['dijkstra.py'],
    },
    {
      code: 'L04',
      theoryRef: 'T03',
      title: 'Dynamic Programming: 0/1 Knapsack',
      module: 'Dynamic Programming',
      language: 'Python',
      status: 'Implemented',
      summary:
        'Bottom-up tabulation for the 0/1 knapsack problem. Time O(nW), space O(nW) reduced to O(W) with a rolling array. Compared with memoized top-down version.',
      output:
        'Optimal value matches brute-force for n ≤ 20. Rolling-array optimization confirmed to halve memory usage with no time penalty.',
      files: ['knapsack_01_dp.py'],
    },
    {
      code: 'L05',
      theoryRef: 'T03',
      title: 'Longest Common Subsequence',
      module: 'Dynamic Programming',
      language: 'Python',
      status: 'Implemented',
      summary:
        'Classic 2D DP over the two input strings. Reconstruction of the actual subsequence via backtracking through the DP table. O(mn) time and space.',
      output:
        'LCS of two sample strings matches expected result. Backtracking path printed to verify correctness of the reconstruction step.',
      files: ['lcs.py'],
    },
    {
      code: 'L06',
      theoryRef: 'T04',
      title: 'BFS & DFS: Graph Traversal',
      module: 'Graph Algorithms',
      language: 'C',
      status: 'Implemented',
      summary:
        'Adjacency-list representation. BFS for shortest unweighted path; DFS for cycle detection, topological sort, and connected-component counting.',
      output:
        'BFS distances on a sample graph match hand-computed values. DFS topological order verified by checking all edge directions.',
      files: ['bfs.c', 'dfs.c'],
    },
    {
      code: 'L07',
      theoryRef: 'T04',
      title: 'Prim & Kruskal: MST',
      module: 'Graph Algorithms',
      language: 'C',
      status: 'Implemented',
      summary:
        'Both MST algorithms implemented on the same weighted graph. Prim uses a min-heap; Kruskal uses a disjoint-set union (DSU) with path compression and union by rank.',
      output:
        'Both algorithms produce the same total MST weight. Kruskal’s DSU version runs in O(E log E) and handles up to 10⁵ edges efficiently.',
      files: ['prim_mst.c', 'kruskal_mst.c'],
    },
    {
      code: 'L08',
      theoryRef: 'T03',
      title: 'Bellman-Ford Shortest Path',
      module: 'DP / Graph',
      language: 'Python',
      status: 'Implemented',
      summary:
        'Handles negative edge weights (unlike Dijkstra). O(VE) relaxation passes. Detects negative-weight cycles by checking for improvement in pass V.',
      output:
        'Correct distances on graphs with negative edges. Negative cycle correctly detected and reported on a constructed test case.',
      files: ['bellman_ford.py'],
    },
    {
      code: 'L09',
      theoryRef: 'T03',
      title: 'Floyd-Warshall: All-Pairs Shortest Path',
      module: 'DP / Graph',
      language: 'C',
      status: 'Implemented',
      summary:
        'O(V³) DP over intermediate vertices. 3D path reconstruction stored to print actual shortest paths, not just distances.',
      output:
        'Distance matrix matches hand-computed values for a 6-node sample graph. Negative cycle detection confirmed.',
      files: ['floyd_warshall.c'],
    },
    {
      code: 'L10',
      theoryRef: 'T05',
      title: 'Subset Sum (Backtracking) & 2-Approx Vertex Cover',
      module: 'NP-Complete / Approximation',
      language: 'Python',
      status: 'Implemented',
      summary:
        'Subset Sum explored via backtracking with pruning (O(2ⁿ) worst-case). Vertex Cover approximated via the greedy 2-approximation algorithm: take both endpoints of each uncovered edge.',
      output:
        'Backtracking finds exact subset for n ≤ 25. 2-approx vertex cover result within factor 2 of optimal for random bipartite graphs.',
      files: ['subset_sum_backtrack.py', 'vertex_cover_2approx.py'],
    },
  ],
};

/* ── REFERENCES ─────────────────────────────────────────────────────── */

export const referencesContent = {
  index: '03',
  eyebrow: 'References',
  titleLead: 'Primary &',
  titleAccent: 'Supporting',
  titleTail: 'sources.',
  intro:
    'Texts and resources used throughout the semester. Primary references are marked with ★.',
  primary: [
    {
      title: 'Introduction to Algorithms',
      authors: 'Cormen, Leiserson, Rivest, Stein (CLRS)',
      edition: '4th Edition, MIT Press, 2022',
      note: 'Primary textbook. All theoretical foundations and proofs referenced in this portfolio come from this text.',
      star: true,
    },
    {
      title: 'Algorithms: Design and Analysis',
      authors: 'Ravindran & Hossain',
      edition: 'Wiley, 2009',
      note: 'Supplementary text. Used for NP-completeness and approximation chapters.',
      star: false,
    },
  ],
  supporting: [
    'Kleinberg & Tardos — Algorithm Design (2006)',
    'CLRS Online: mit.edu/~salzber/6.046/',
    'GeeksforGeeks: Data Structures & Algorithms (DAA section)',
    'CP-Algorithms: cp-algorithms.com',
    'LeetCode Discuss — problem solutions & editorial posts',
  ],
};

/* ── EDUCATION CONTEXT ──────────────────────────────────────────────── */

export const educationData = {
  institution: 'KLE Technological University',
  department: 'Computer Science & Engineering',
  semester: 'Semester III',
  division: 'Division F',
  subject: 'Design & Analysis of Algorithms',
  courseCode: '22CS32',
  studentName: 'T. Thirta Chandra',
  studentId: 'CSC21BSE055',
};
