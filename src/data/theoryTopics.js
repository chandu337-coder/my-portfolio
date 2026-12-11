/**
 * Theory Topics — structured content for the 7 topic pages.
 *
 * Each topic follows: Introduction → Description → Examples (≥3) →
 * Algorithm → Time Complexity → Applications.
 * Unprepared subsections use `placeholder: true` with a clearly marked
 * "Not yet prepared" block — no filler, no invented results/references.
 */

export const theoryTopics = [
  {
    id: 'master-theorem',
    code: 'T01',
    title: 'Master Theorem',
    subtitle: 'Solving divide-and-conquer recurrences',
    category: 'Divide & Conquer Analysis',
    complexityBadge: 'Θ(n ^ log_b a)',
    status: 'complete',
    summary:
      'A shortcut for solving recurrences of the form T(n) = aT(n/b) + f(n) — compare f(n) with the leaf-work term n^(log_b a) to read off the asymptotic cost in polynomial time.',
    sections: {
      introduction: [
        'Divide-and-conquer algorithms (Merge Sort, Binary Search, Strassen) are naturally described by a recurrence: solve *a* subproblems of size *n/b*, then combine them at cost *f(n)*. Solving such a recurrence from scratch every time — usually by a recursion tree — is tedious and error-prone.',
        'The Master Theorem (CLRS §4.5) packages the recursion-tree argument into three cases. Given positive constants *a ≥ 1*, *b > 1* and f(n) asymptotically positive, for T(n) = a·T(n/b) + f(n):',
      ],
      description: [
        'Compare f(n) with the **leaf term** g(n) = n^(log_b a), which represents the total cost contributed by the bottom level of the recursion tree (there are a^(log_b n) = n^(log_b a) leaves, each costing Θ(1)).',
        '**Case 1 — leaves dominate:** f(n) = O(n^(log_b a − ε)) for some ε > 0 ⟹ T(n) = Θ(n^(log_b a)).',
        '**Case 2 — balanced:** f(n) = Θ(n^(log_b a) · log^k n) ⟹ T(n) = Θ(n^(log_b a) · log^(k+1) n).',
        '**Case 3 — root dominates:** f(n) = Ω(n^(log_b a + ε)) and the regularity condition af(n/b) ≤ cf(n) for some c < 1 holds ⟹ T(n) = Θ(f(n)).',
        'If f(n) falls strictly between cases, the theorem is **silent** — that recurrence needs another method (substitution or Akra–Bazzi).',
      ],
      examples: [
        {
          title: 'Merge Sort',
          body: 'T(n) = 2T(n/2) + Θ(n). Here a = 2, b = 2, so log_b a = log₂2 = 1 and g(n) = n¹ = n. f(n) = Θ(n) matches Case 2 with k = 0.',
          result: 'T(n) = Θ(n · log n)',
        },
        {
          title: 'Binary Search',
          body: 'T(n) = T(n/2) + Θ(1). Here a = 1, b = 2, log₂1 = 0, g(n) = n⁰ = 1. f(n) = Θ(1) = Θ(n⁰·log⁰n) matches Case 2 with k = 0.',
          result: 'T(n) = Θ(log n)',
        },
        {
          title: 'Strassen’s Algorithm',
          body: 'T(n) = 7T(n/2) + Θ(n²). Here a = 7, b = 2, log₂7 ≈ 2.807. f(n) = Θ(n²) = O(n^(2.807 − ε)) for ε ≈ 0.807, matching Case 1.',
          result: 'T(n) = Θ(n^(log₂7)) ≈ Θ(n^2.807)',
        },
      ],
      algorithm: null,
      algorithmNote:
        'The Master Theorem is an analysis tool rather than a runnable algorithm, so there is no pseudocode block. The decision procedure is: (1) read off a, b, f(n); (2) compute log_b a; (3) compare f(n) against n^(log_b a); (4) apply the matching case; (5) verify Case 3’s regularity condition when it applies.',
      complexity: [
        '**Applying the theorem:** O(1) — a few arithmetic comparisons once a, b, f are known.',
        '**Case 1:** Θ(n^(log_b a)) — work is dominated by the leaves.',
        '**Case 2:** Θ(n^(log_b a) · log^(k+1) n).',
        '**Case 3:** Θ(f(n)) — work is dominated by the root/combine step, provided af(n/b) ≤ cf(n) for c < 1.',
      ],
      applications: [
        'Analysing Merge Sort, Binary Search, and Strassen in lectures and exams without repeating full recursion-tree proofs.',
        'Comparing candidate divide-and-conquer designs by their (a, b, f) signature before implementing them.',
        'Estimating runtimes of recursive algorithms in performance-sensitive systems (sorting libraries, FFT-based signal processing).',
      ],
    },
    interactive: 'master-explorer',
  },

  {
    id: 'strassen',
    code: 'T02',
    title: "Strassen's Matrix Multiplication",
    subtitle: '7 multiplications instead of 8',
    category: 'Divide & Conquer',
    complexityBadge: 'Θ(n^2.807)',
    status: 'complete',
    summary:
      'Split each matrix into quadrants and compute only 7 of the 8 naïve block products, trading extra additions for fewer multiplications — Θ(n^(log₂7)) instead of Θ(n³).',
    sections: {
      introduction: [
        'Multiplying two n×n matrices classically costs Θ(n³): n³ scalar multiplications and additions. In the 1960s the common belief was that n³ was a fundamental lower bound for matrix multiplication.',
        'In 1969 Volker Strassen disproved that belief by exhibiting a scheme with only **7 multiplications** (and 18 additions/subtractions) per recursive level — the first algorithm to beat the cubic barrier.',
      ],
      description: [
        'Partition A and B into n/2 × n/2 quadrants A₁₁, A₁₂, A₂₁, A₂₂ and B₁₁, B₁₂, B₂₁, B₂₂. The naïve block expansion needs 8 block products (A₁₁B₁₁ + A₁₂B₂₁, etc.).',
        'Strassen’s insight: form 7 cleverly *mixed* products M₁…M₇ of sums/differences of quadrants, then recover the 8 block sums by adding/subtracting these. The additions cost Θ(n²) per level — strictly less than one multiplication at scale.',
        'C = AB is then: C₁₁ = M₁ + M₄ − M₅ + M₇,  C₁₂ = M₃ + M₅,  C₂₁ = M₂ + M₄,  C₂₂ = M₁ − M₂ + M₃ + M₆.',
      ],
      examples: [
        {
          title: '2×2 base case',
          body: 'For single numbers a₁₁…b₂₂ the seven products are M₁=(a₁₁+a₂₂)(b₁₁+b₂₂), M₂=(a₂₁+a₂₂)b₁₁, M₃=a₁₁(b₁₂−b₂₂), M₄=a₂₂(b₂₁−b₁₁), M₅=(a₁₁+a₁₂)b₂₂, M₆=(a₂₁−a₁₁)(b₁₁+b₁₂), M₇=(a₁₂−a₂₂)(b₂₁+b₂₂). The result quadrants follow by the formulas above.',
          result: '7 multiplications vs 8',
        },
        {
          title: 'Worked 2×2 numeric example',
          body: 'A = [[1,2],[3,4]], B = [[5,6],[7,8]]. Naïve: C = [[19,22],[43,50]]. Strassen computes the same four entries with 7 scalar multiplications (try it in the interactive explorer below with this input).',
          result: 'C = [[19,22],[43,50]]',
        },
        {
          title: 'Asymptotic payoff',
          body: 'T(n) = 7T(n/2) + Θ(n²). By the Master Theorem (Case 1, since log₂7 ≈ 2.807 > 2): T(n) = Θ(n^(log₂7)) ≈ Θ(n^2.807), asymptotically below Θ(n³).',
          result: 'n^2.807 < n³ for large n',
        },
      ],
      algorithm: [
        'STRASSEN(A, B):',
        '    n ← size of A',
        '    if n ≤ threshold: return NAÏVE-MULTIPLY(A, B)',
        '    partition A into A11, A12, A21, A22',
        '    partition B into B11, B12, B21, B22',
        '    M1 ← STRASSEN(A11+A22, B11+B22)',
        '    M2 ← STRASSEN(A21+A22, B11)',
        '    M3 ← STRASSEN(A11, B12−B22)',
        '    M4 ← STRASSEN(A22, B21−B11)',
        '    M5 ← STRASSEN(A11+A12, B22)',
        '    M6 ← STRASSEN(A21−A11, B11+B12)',
        '    M7 ← STRASSEN(A12−A22, B21+B22)',
        '    C11 ← M1 + M4 − M5 + M7',
        '    C12 ← M3 + M5',
        '    C21 ← M2 + M4',
        '    C22 ← M1 − M2 + M3 + M6',
        '    return combine(C11, C12, C21, C22)',
      ],
      algorithmNote:
        'Pseudocode follows CLRS §28.2. In practice implementations switch to the naïve O(n³) method below a crossover threshold (often n ≈ 64–256), where cache behaviour and constant factors favour the simpler method. That threshold is implementation-specific and is not asserted as a measured result here.',
      complexity: [
        '**Time:** T(n) = 7T(n/2) + Θ(n²) ⟹ Θ(n^(log₂7)) ≈ Θ(n^2.807).',
        '**Extra additions per level:** 18 block additions/subtractions, each Θ(n²).',
        '**Space:** Θ(n²) for the result plus Θ(n²) temporary storage for quadrant sums at each level (Θ(n² log n)-ish peak if implemented naïvely with copies; in-place/blocked variants reduce this).',
        '**Practical note:** the asymptotic win only appears for large n; for small matrices the extra overhead makes Strassen slower than the naïve method.',
      ],
      applications: [
        'Large-scale linear algebra in scientific computing and engineering simulation.',
        'Computer graphics pipelines and 3D transformations on big batches of vectors.',
        'Cryptography and coding theory, where large matrix products arise in key exchange and error-correction schemes (exact library choice is implementation-dependent).',
      ],
    },
    interactive: 'strassen-explorer',
  },

  {
    id: 'combinatorial-objects',
    code: 'T03',
    title: 'Generating Combinatorial Objects',
    subtitle: 'Permutations · Combinations · Subsets',
    category: 'Combinatorial Generation',
    complexityBadge: 'Θ(output size)',
    status: 'complete',
    summary:
      'Systematically enumerating permutations, combinations, and subsets — each generated exactly once — with backtracking, the factorial/lexicographic orderings, and Gray-code minimal-change sequences.',
    sections: [
      {
        heading: 'Permutations',
        introduction: [
          'A permutation of {1, …, n} is an ordering of all n elements; there are n! of them. Generating them all is the basis of brute-force search over orderings (e.g., trying every tour in a small TSP instance).',
        ],
        description: [
          'The classic recursive scheme fixes the first element (choose each remaining element in turn), then recursively permutes the rest — a backtracking tree whose leaves are exactly the n! permutations.',
          'The iterative **lexicographic next-permutation** algorithm generates them in sorted order: find the rightmost ascent, swap with its smallest larger successor, then reverse the suffix. Each step is O(n) worst-case, O(1) amortized.',
        ],
        examples: [
          {
            title: 'Permutations of {1,2,3}',
            body: '123, 132, 213, 231, 312, 321 — 3! = 6 in lexicographic order.',
            result: '6 permutations',
          },
          {
            title: 'Next-permutation step',
            body: 'From 1 3 2: rightmost ascent is at position 1 (1 < 3); smallest element larger than 1 in the suffix is 2; swap → 2 3 1; reverse suffix → 2 1 3. So next(132) = 213.',
            result: '132 → 213',
          },
          {
            title: 'Counting check',
            body: 'For n = 4 there are 4! = 24 permutations; the generator must emit exactly 24 distinct outputs.',
            result: '4! = 24',
          },
        ],
        algorithm: [
          'NEXT-PERMUTATION(P[1..n]):',
          '    i ← largest index with P[i] < P[i+1]',
          '    if none: return "no more permutations"',
          '    j ← largest index with P[j] > P[i]',
          '    swap P[i], P[j]',
          '    reverse P[i+1 .. n]',
          '    return P',
        ],
        algorithmNote:
          'Lexicographic generation. The recursive backtracking version (fix position k, recurse on k+1) is given in the interactive panel below.',
        complexity: [
          '**Count:** n! permutations.',
          '**Time per permutation:** O(n) worst-case for next-permutation; O(n) amortized is not required since reversing the suffix dominates the worst case. Total Θ(n · n!).',
          '**Space:** O(n) beyond the output array.',
        ],
        applications: [
          'Brute-force orderings for small optimisation problems (e.g., exact TSP for tiny n).',
          'Test-data generation and randomised algorithm analysis.',
          'Permutation-based cryptography exercises and scheduling enumeration.',
        ],
      },
      {
        heading: 'Combinations',
        introduction: [
          'A combination C(n, k) chooses k elements from n where order does not matter; there are C(n,k) = n! / (k!(n−k)!) of them. Unlike permutations, {1,3} and {3,1} are the same combination.',
        ],
        description: [
          'Maintain a sorted k-subset and advance it like an odometer: find the rightmost element that can be incremented, bump it, and reset everything after it to consecutive values. This enumerates combinations in lexicographic order, each exactly once.',
          'Equivalently, a backtracking tree decides include/exclude for each element, pruning branches that cannot reach size k.',
        ],
        examples: [
          {
            title: 'C(5,3) combinations',
            body: '{1,2,3}, {1,2,4}, {1,2,5}, {1,3,4}, {1,3,5}, {1,4,5}, {2,3,4}, {2,3,5}, {2,4,5}, {3,4,5}.',
            result: 'C(5,3) = 10',
          },
          {
            title: 'Odometer step',
            body: 'From {1,2,5} (n=5, k=3): rightmost position that can increase is position 2 (value 2 → 3, since 5 is maxed); reset suffix → {1,3,4}.',
            result: '{1,2,5} → {1,3,4}',
          },
          {
            title: 'Counting check',
            body: 'C(6,2) = 15: pairs (1,2),(1,3),…,(5,6). The generator must emit exactly 15.',
            result: 'C(6,2) = 15',
          },
        ],
        algorithm: [
          'NEXT-COMBINATION(C, n, k):',
          '    i ← largest index with C[i] < n − k + i',
          '    if none: return "no more combinations"',
          '    C[i] ← C[i] + 1',
          '    for j = i+1 .. k: C[j] ← C[j−1] + 1',
          '    return C',
        ],
        algorithmNote:
          'Lexicographic combination generation (1-indexed values). Each combination differs minimally from its predecessor.',
        complexity: [
          '**Count:** C(n,k) combinations.',
          '**Time per combination:** O(k) worst-case (suffix reset), O(1) amortized for the increment scan.',
          '**Space:** O(k) beyond output.',
        ],
        applications: [
          'Choosing teams/committees and feature subsets in machine learning (exhaustive search for small n).',
          'Combination locks and combinatorial game enumerations.',
          'Statistically, generating all samples of size k for exact tests on small populations.',
        ],
      },
      {
        heading: 'Subsets',
        introduction: [
          'The subsets (power set) of an n-element set has 2ⁿ members — every element independently in or out. Subset generation underlies brute-force subset-sum, set cover, and feature-selection searches.',
        ],
        description: [
          'Two standard orders: (1) **binary counting** — treat a mask of n bits as a number 0…2ⁿ−1 and read off the subsets; (2) the **iterative doubling** method — start with {∅}, then for each element x append x to every existing subset. Both visit each subset exactly once.',
          'The **binary reflected Gray code** orders subsets so consecutive ones differ by exactly one element (minimal change) — useful when incremental updates are cheap.',
        ],
        examples: [
          {
            title: 'Subsets of {a,b,c}',
            body: '∅, {a}, {b}, {a,b}, {c}, {a,c}, {b,c}, {a,b,c} in binary-counting order (masks 000…111).',
            result: '2³ = 8 subsets',
          },
          {
            title: 'Iterative doubling',
            body: 'Start {∅}. Add a: {∅,{a}}. Add b: {∅,{a},{b},{a,b}}. Add c: append c to each → 8 subsets, no duplicates.',
            result: 'Doubling: 1→2→4→8',
          },
          {
            title: 'Gray code order (n=3)',
            body: '000, 001, 011, 010, 110, 111, 101, 100 — consecutive masks differ in exactly one bit.',
            result: '1 bit flips per step',
          },
        ],
        algorithm: [
          'SUBSETS(S[1..n]) — iterative doubling:',
          '    result ← [ ∅ ]',
          '    for x in S:',
          '        result ← result ∪ { T ∪ {x} : T ∈ result }',
          '    return result',
        ],
        algorithmNote:
          'Binary-counting equivalent: for mask = 0 .. 2ⁿ−1, output { S[i] : bit i of mask is 1 }.',
        complexity: [
          '**Count:** 2ⁿ subsets.',
          '**Time:** Θ(n · 2ⁿ) if each subset is materialised (each output has average size n/2); Θ(2ⁿ) for mask increments alone.',
          '**Space:** O(n) streaming, or Θ(n · 2ⁿ) if all subsets are stored.',
        ],
        applications: [
          'Brute-force subset-sum and knapsack on small instances.',
          'Feature-subset selection in machine learning.',
          'Enumerating antichains and clause sets in combinatorics and logic exercises.',
        ],
      },
    ],
    interactive: 'combinatorial-explorer',
  },

  {
    id: 'topological-sort',
    code: 'T04',
    title: 'Topological Sorting using DFS',
    subtitle: 'Linear ordering of a DAG',
    category: 'Graph Algorithms',
    complexityBadge: 'Θ(V + E)',
    status: 'complete',
    summary:
      'DFS finishing times give a topological order for free: run DFS, record vertices in decreasing postorder (or prepend each vertex when it finishes), and every edge points forward in the result.',
    sections: {
      introduction: [
        'Many tasks have precedence constraints: compile before linking, take CS201 before CS301, lay foundations before walls. A topological order of a directed acyclic graph (DAG) is a linear ordering of the vertices such that every edge u→v has u before v.',
        'DFS computes this order as a by-product: the order in which vertices *finish* (postorder), reversed, is a topological order.',
      ],
      description: [
        'Run a full DFS over all components. Maintain a stack/list; **when a vertex finishes** (all its descendants explored), insert it at the front of the list (equivalently, collect finish order and reverse at the end).',
        'Why it works: for edge u→v, v must finish before u — either v is a descendant of u (finishes first by definition) or DFS explored v earlier from another root (also finishes before u starts or while u is still open... formally, in a DAG u and v cannot be in ancestor relation the other way). Hence in decreasing finish-time order u precedes v.',
        'If a back edge is found during DFS (a gray neighbour), the graph has a cycle and no topological order exists.',
      ],
      examples: [
        {
          title: 'Course prerequisites',
          body: 'Edges: CS201→CS301, CS201→CS331, MATH201→CS301. One valid DFS order: [CS201, CS331, MATH201, CS301]… check: CS201 before CS301 ✓, CS201 before CS331 ✓, MATH201 before CS301 ✓.',
          result: 'Valid linear extension',
        },
        {
          title: 'Build dependencies',
          body: 'Objects: lib.o→app.o, main.o→app.o, util.o→lib.o. Topological order [util.o, main.o, lib.o, app.o] respects util→lib→app and main→app.',
          result: 'util, main, lib, app',
        },
        {
          title: 'Cycle detection',
          body: 'Edges A→B, B→C, C→A. DFS from A reaches C, sees gray neighbour A — a back edge — so no topological order exists; the algorithm must report the cycle instead of emitting an order.',
          result: 'Cycle → no ordering',
        },
      ],
      algorithm: [
        'TOPOLOGICAL-SORT(G):',
        '    order ← empty list',
        '    for each vertex v in G:',
        '        if color[v] = WHITE: DFS-VISIT(v)',
        '    return order',
        '',
        'DFS-VISIT(u):',
        '    color[u] ← GRAY',
        '    for each edge (u, v):',
        '        if color[v] = GRAY: report cycle',
        '        if color[v] = WHITE: DFS-VISIT(v)',
        '    color[u] ← BLACK',
        '    prepend u to order        // u finishes now',
      ],
      algorithmNote:
        'CLRS §22.4. Appending u to a list and reversing at the end is equivalent to prepending.',
      complexity: [
        '**Time:** Θ(V + E) — one DFS over the adjacency lists.',
        '**Space:** Θ(V) for colour/finish bookkeeping plus recursion depth Θ(V) worst-case.',
        '**Ancillary cost:** Cycle detection is free — a gray neighbour during DFS signals a back edge.',
      ],
      applications: [
        'Build systems (Make, Ninja): compile targets in dependency order.',
        'Course/prerequisite planning and curriculum scheduling.',
        'Task scheduling, spreadsheet recalculation order, and package-manager installs.',
      ],
    },
    interactive: 'topo-explorer',
  },

  {
    id: 'skip-lists',
    code: 'T05',
    title: 'Skip Lists',
    subtitle: 'Probabilistic balanced search',
    category: 'Data Structures',
    complexityBadge: 'O(log n) expected',
    status: 'complete',
    summary:
      'A linked list augmented with express lanes: each element randomly joins higher levels with probability 1/2, giving expected O(log n) search/insert/delete without rebalancing rotations.',
    sections: {
      introduction: [
        'A sorted linked list supports insertion/deletion in O(1) once positioned, but search is Θ(n). Balanced trees fix search to O(log n) but pay with rotations and pointer surgery on every update.',
        'Skip lists (Pugh, 1990) achieve *expected* O(log n) operations with a purely local, probabilistic structure — no rotations, and simple concurrent updates. They are the textbook example of a randomised data structure.',
      ],
      description: [
        'Layer 0 is the plain sorted list. Each element is promoted to level 1 with probability p (typically ½), to level 2 with probability p², and so on — forming express lanes that skip over stretches of layer 0.',
        'Search drops down levels: at the top level, move right while the next node is < key; when stuck, drop one level and continue. With geometrically distributed lane lengths, the expected number of steps per level is O(1) and the expected height is O(log_{1/p} n).',
      ],
      examples: [
        {
          title: 'Searching for 25',
          body: 'Levels (top→bottom): L2: 10→40; L1: 10→20→40; L0: 10→20→25→30→40. Start at head (L2): 10 < 25 → advance to 40? No, 40 > 25, so drop to L1 at 10; advance to 20; 40 too far, drop to L0; advance 20→25 — found in ~4 hops instead of scanning 10,20,… from the start.',
          result: 'Found in O(log n) expected hops',
        },
        {
          title: 'Height distribution',
          body: 'With p = ½, half the nodes reach level 1, a quarter reach level 2, etc. For n = 1024 the expected top level is about log₂(1024) = 10.',
          result: 'E[height] ≈ log₂ n',
        },
        {
          title: 'Insertion of 35',
          body: 'Search records the predecessor at each level; flip coins to choose the new node height h (geometric, E[h]=1 at p=½ beyond level 0); splice the node into levels 0…h−1. No other nodes move.',
          result: 'Local splice, no rebalancing',
        },
      ],
      algorithm: [
        'SEARCH(L, key):',
        '    x ← head',
        '    for level = top down to 0:',
        '        while x.next[level].key < key:',
        '            x ← x.next[level]',
        '    return x.next[0]          // candidate',
        '',
        'INSERT(L, key):',
        '    preds ← search-path predecessors per level',
        '    h ← random height (geometric, p = 1/2)',
        '    node.key ← key',
        '    for level = 0 .. h−1:',
        '        node.next[level] ← preds[level].next[level]',
        '        preds[level].next[level] ← node',
      ],
      algorithmNote:
        'Search follows the CLRS-style level-drop pattern. Delete is symmetric: splice out at the node’s levels and drop empty top levels.',
      complexity: [
        '**Expected search/insert/delete:** O(log n) for p = ½ (expected steps per level < 2).',
        '**Worst-case:** O(n) — possible with exponentially small probability; correctness never depends on the coin flips.',
        '**Space:** Θ(n) expected total pointers (n·(1 + p + p² + …) = 2n at p = ½).',
      ],
      applications: [
        'Ordered maps/sets in concurrent systems (lock-free skip lists are a standard concurrent structure).',
        'In-memory index structures where simple local updates beat tree rotations.',
        'Teaching randomised analysis: expected rather than worst-case guarantees.',
      ],
    },
    interactive: 'skiplist-explorer',
  },

  {
    id: 'boyer-moore',
    code: 'T06',
    title: 'Boyer–Moore Pattern Matching',
    subtitle: 'Skipping with the bad-character rule',
    category: 'String Algorithms',
    complexityBadge: 'O(n/m) best case',
    status: 'complete',
    summary:
      'Align the pattern with the text and compare right-to-left; on a mismatch, shift the pattern using the bad-character rule (and optionally the good-suffix rule) — potentially jumping the whole pattern length per step.',
    sections: {
      introduction: [
        'Given text T of length n and pattern P of length m, find all occurrences of P in T. The naïve method retries at every alignment; KMP guarantees O(n) by never backing up. Boyer–Moore (1977) takes the opposite route: it may be quadratic in the worst case, but in practice it skips aggressively and is implemented in `grep`-family searchers.',
      ],
      description: [
        'Align P under T at shift s and compare **right-to-left**. On a match of the whole pattern, report s and shift by 1 (or use the good-suffix rule).',
        '**Bad-character rule:** if T[s+j] ≠ P[j], look up the rightmost occurrence of T[s+j] in P (precomputed shift table). Shift so that occurrence aligns under the mismatching text character — or by 1 if it doesn’t occur / would move backwards.',
        '**Good-suffix rule (the full Boyer–Moore):** if a suffix of P matched before mismatching, shift by the length of the next re-occurrence of that suffix (or its prefix). Textbooks vary in how much of this they include; see the note below.',
      ],
      examples: [
        {
          title: 'Simple search',
          body: 'T = "ABABDABACDABABCABAB", P = "ABABCABAB" — Boyer–Moore with bad-character shifts finds the occurrence at index 10. The interactive explorer below steps through a shorter trace.',
          result: 'Match at index 10',
        },
        {
          title: 'Big skip',
          body: 'P = "GCAAT", T begins "…TGC…" — the mismatching character T is absent from P except at its last position (index 4, already passed during right-to-left compare), so the pattern shifts by the full m = 5 positions in one step.',
          result: 'Shift = m in one step',
        },
        {
          title: 'Worst case caution',
          body: 'T = aⁿ, P = a^(m−1)b: every alignment matches m−1 characters then mismatches, shifting by 1 — Θ(nm). This is why production implementations often add the good-suffix rule or fall back to KMP-like guarantees.',
          result: 'Θ(nm) worst case',
        },
      ],
      algorithm: [
        'BOYER-MOORE(T, P):',
        '    m ← |P|;  n ← |T|',
        '    last[c] ← rightmost index of c in P (or −1)',
        '    s ← 0',
        '    while s ≤ n − m:',
        '        j ← m − 1',
        '        while j ≥ 0 and P[j] = T[s+j]: j ← j − 1',
        '        if j < 0: report match at s; s ← s + 1',
        '        else: s ← s + max(1, j − last[T[s+j]])',
      ],
      algorithmNote:
        'This is the bad-character-rule version (often taught as “Boyer–Moore”). The complete algorithm adds the good-suffix rule for a stronger shift; the bad-character shift alone already gives the classic Θ(n/m) best case on random text. Which variant your course expects is a syllabus choice — flagged here rather than silently assumed.',
      complexity: [
        '**Preprocessing:** O(m + Σ) for the last-occurrence table (Σ = alphabet size).',
        '**Best case:** O(n/m) comparisons — a full-pattern skip per step when mismatching characters are absent from P.',
        '**Worst case:** O(nm) with the bad-character rule alone (e.g., T = aⁿ, P = a^{m−1}b); the full good-suffix version improves this to O(n + m) in many presentations — course-dependent, see note above.',
        '**Space:** O(Σ + m).',
      ],
      applications: [
        'Text search underpinning `grep`-style tools and editor find operations.',
        'Whole-pattern scanning in compilers (lexical matching) and bioinformatics substring search.',
        'Any “find needle in haystack” workload where average-case skipping dominates worst-case guarantees.',
      ],
    },
    interactive: 'boyer-explorer',
  },

  {
    id: 'tsp-branch-bound',
    code: 'T07',
    title: 'Traveling Salesperson Problem — Branch & Bound',
    subtitle: 'Pruning the permutation tree with lower bounds',
    category: 'Optimization / NP-Hard',
    complexityBadge: 'Exponential (pruned)',
    status: 'complete',
    summary:
      'Fix the start city and grow partial tours level by level; a lower bound on any completion of the partial tour prunes branches that cannot beat the best tour found so far — exactness without enumerating all (n−1)! tours.',
    sections: {
      introduction: [
        'The TSP asks for the shortest tour visiting every city exactly once and returning home. There are (n−1)! distinct tours (start fixed), so brute force dies quickly: 10 cities ≈ 362,880 tours, 15 cities ≈ 87 billion.',
        'Branch and bound keeps the exact answer but avoids enumerating hopeless branches: grow partial tours in a search tree, and **bound** each partial tour with an optimistic cost estimate. If the bound already meets or exceeds the best complete tour, prune the whole subtree.',
      ],
      description: [
        '**Branch:** choose an ordering of the unvisited cities (children of a node = “go to city X next”). Depth = tour prefix length.',
        '**Bound:** a lower bound LB(partial tour) ≤ cost of the best completion. Simple bounds: (a) cost-so-far + cheapest outgoing edge from each unvisited city + cheapest return edge to start, summed appropriately; (b) the assignment/MST bound used in stronger implementations.',
        '**Prune:** if LB ≥ best-found tour cost, discard the subtree. The bound must never overestimate — pruning with an overestimate could discard the optimum.',
      ],
      examples: [
        {
          title: '4-city complete enumeration',
          body: 'Cities A(start), B, C, D with symmetric distances. Fixing A, there are 3! = 6 tours; the interactive explorer below walks the branch-and-bound tree and shows which partial paths get pruned once a good incumbent tour is known.',
          result: '6 tours, most pruned',
        },
        {
          title: 'Bound computation',
          body: 'Partial tour A→B (cost w(A,B)). Unvisited {C, D}. Bound adds: cheapest edge out of B to {C,D}, cheapest edge out of C to remaining∪{A}, cheapest return into A — a valid underestimate of any completion.',
          result: 'LB ≤ true completion cost',
        },
        {
          title: 'Why exactness survives',
          body: 'A branch is cut only when LB ≥ incumbent, i.e., when *no* completion can beat the current best. Every surviving leaf is a real tour, so the final minimum is the true optimum.',
          result: 'Exact optimum, fewer nodes',
        },
      ],
      algorithm: [
        'TSP-BB(root = start city):',
        '    best ← cost of greedy tour (e.g., nearest neighbour)',
        '    expand partial tours in best-first (lowest LB) order:',
        '        node = (prefix path, unvisited set, cost-so-far)',
        '        if LB(node) ≥ best: prune node; continue',
        '        if unvisited empty:',
        '            best ← min(best, cost-so-far + return edge)',
        '        else:',
        '            for each city c in unvisited:',
        '                push child (prefix + c, unvisited \\ {c})',
        '    return best',
      ],
      algorithmNote:
        'Best-first (priority-queue by LB) search reaches good incumbents fast; DFS with the same bound is simpler and uses O(n) stack. The bound quality decides the pruning power — MST/assignment bounds prune far more than the elementary bound sketched here. Bound details are course/implementation choices and are flagged as such.',
      complexity: [
        '**Worst case:** O(n!) — the bound can degrade to near-enumeration on adversarial instances; no polynomial exact algorithm is expected (TSP is NP-hard).',
        '**Typical case:** dramatically fewer nodes than (n−1)! when the bound is tight and a good incumbent is found early — instance-dependent, not a guaranteed ratio.',
        '**Space:** O(n) per path (DFS) or O(number of frontier nodes) for best-first.',
      ],
      applications: [
        'Route planning and logistics for small-to-medium exact instances.',
        'Drilling/machining path optimisation (minimise head travel between holes).',
        'Benchmark problem for exact optimisation methods: branch-and-bound is the template for ILP/CP solvers.',
      ],
    },
    interactive: 'tsp-explorer',
  },
];

/* ── Dashboard (home section) meta ──────────────────────────────────── */

export const theoryDashboard = {
  intro:
    'Seven topics, one per study page. Open any card for the full treatment — introduction, description, worked examples, pseudocode, complexity analysis, and applications. Topics still being written show a clearly marked “in preparation” note instead of filler.',
  stats: [
    { label: 'Topics', value: '7' },
    { label: 'Pseudocode blocks', value: '7' },
    { label: 'Interactive explorers', value: '6' },
    { label: 'Structure', value: 'Intro → Algo → Complexity' },
  ],
};

export function getTopicById(id) {
  return theoryTopics.find((t) => t.id === id) ?? null;
}
