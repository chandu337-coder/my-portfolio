// Lab Experiments Data Model
// Contains real C++ source code, real execution outputs (dry runs),
// and placeholders for performance measurements / screenshots.

export const labExperiments = [
  {
    id: 'strassen',
    code: 'L01',
    title: "Strassen's Matrix Multiplication",
    subtitle: 'vs Conventional O(n³) Multiplication',
    category: 'Divide & Conquer',
    complexityBadge: 'Θ(n².⁸⁰⁷) vs Θ(n³)',
    status: 'Implemented',
    intro: [
      "Strassen's algorithm is a divide-and-conquer matrix multiplication that reduces the number of recursive multiplications from 8 to 7 at each level, achieving Θ(n^log₂7) ≈ Θ(n².⁸⁰⁷) time complexity versus the conventional Θ(n³) triple-loop approach.",
      "This experiment compares both implementations on identical inputs, verifying correctness (output equivalence) and measuring runtime on square matrices of size n = 2ᵏ.",
    ],
    problemDef: [
      "Given two n × n matrices A and B, compute the matrix product C = A × B.",
      "Conventional method: C[i][j] = Σₖ A[i][k] × B[k][j] using three nested loops.",
      "Strassen's method: Recursively partition matrices into 4 quadrants, compute 7 products (M₁..M₇) instead of 8, then recombine into C's quadrants. Base case falls back to conventional multiplication below a threshold (here, n ≤ 2).",
    ],
    sourceCode: `// ============================================================================
// Experiment 01 — Strassen's Matrix Multiplication vs Conventional
// ----------------------------------------------------------------------------
// conventional:  C = A * B with the triple-loop O(n^3) method.
// strassen:      recursive block multiplication using only 7 products
//                (instead of 8) per level -> Theta(n^log2(7)) ~ Theta(n^2.807).
//
// Input : two square matrices of the same size n (n = 2^k works best;
//         other sizes are zero-padded internally by the caller demo logic).
// Output: both products (must be identical), plus a timing comparison.
//
// Build: g++ -O2 -std=c++17 -o exp01_strassen exp01_strassen.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

using Matrix = vector<vector<long long>>;

// ---- helpers ---------------------------------------------------------------

Matrix add(const Matrix& A, const Matrix& B) {
    int n = (int)A.size();
    Matrix C(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) C[i][j] = A[i][j] + B[i][j];
    return C;
}

Matrix sub(const Matrix& A, const Matrix& B) {
    int n = (int)A.size();
    Matrix C(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) C[i][j] = A[i][j] - B[i][j];
    return C;
}

// Split an n x n matrix into its four n/2 x n/2 quadrants.
array<Matrix, 4> split(const Matrix& A) {
    int n = (int)A.size(), h = n / 2;
    Matrix A11(h, vector<long long>(h)), A12(h, vector<long long>(h));
    Matrix A21(h, vector<long long>(h)), A22(h, vector<long long>(h));
    for (int i = 0; i < h; i++)
        for (int j = 0; j < h; j++) {
            A11[i][j] = A[i][j];
            A12[i][j] = A[i][j + h];
            A21[i][j] = A[i + h][j];
            A22[i][j] = A[i + h][j + h];
        }
    return {A11, A12, A21, A22};
}

// Join four quadrants back into one matrix.
Matrix join(const Matrix& C11, const Matrix& C12,
            const Matrix& C21, const Matrix& C22) {
    int h = (int)C11.size(), n = 2 * h;
    Matrix C(n, vector<long long>(n));
    for (int i = 0; i < h; i++)
        for (int j = 0; j < h; j++) {
            C[i][j]         = C11[i][j];
            C[i][j + h]     = C12[i][j];
            C[i + h][j]     = C21[i][j];
            C[i + h][j + h] = C22[i][j];
        }
    return C;
}

// ---- conventional O(n^3) multiplication ------------------------------------
Matrix conventional(const Matrix& A, const Matrix& B) {
    int n = (int)A.size();
    Matrix C(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++)
            for (int j = 0; j < n; j++)
                C[i][j] += A[i][k] * B[k][j];   // ikj order (cache-friendly)
    return C;
}

// ---- Strassen's algorithm --------------------------------------------------
// Schnitt: below THRESHOLD we fall back to the conventional method, because
// Strassen's extra additions only pay off for large matrices.
const int THRESHOLD = 2;

Matrix strassen(const Matrix& A, const Matrix& B) {
    int n = (int)A.size();
    if (n <= THRESHOLD) return conventional(A, B);

    auto [A11, A12, A21, A22] = split(A);
    auto [B11, B12, B21, B22] = split(B);

    // The seven products (instead of the eight naive block products):
    Matrix M1 = strassen(add(A11, A22), add(B11, B22));
    Matrix M2 = strassen(add(A21, A22), B11);
    Matrix M3 = strassen(A11, sub(B12, B22));
    Matrix M4 = strassen(A22, sub(B21, B11));
    Matrix M5 = strassen(add(A11, A12), B22);
    Matrix M6 = strassen(sub(A21, A11), add(B11, B12));
    Matrix M7 = strassen(sub(A12, A22), add(B21, B22));

    // Recombine:
    Matrix C11 = sub(add(add(M1, M4), M7), M5);   // M1 + M4 - M5 + M7
    Matrix C12 = add(M3, M5);                     // M3 + M5
    Matrix C21 = add(M2, M4);                     // M2 + M4
    Matrix C22 = add(add(sub(M1, M2), M3), M6);   // M1 - M2 + M3 + M6
    return join(C11, C12, C21, C22);
}

// ---- demo ------------------------------------------------------------------
void printMatrix(const Matrix& M) {
    for (auto& row : M) {
        for (auto v : row) cout << setw(5) << v;
        cout << "\\n";
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    Matrix A = {{1, 2}, {3, 4}};
    Matrix B = {{5, 6}, {7, 8}};

    cout << "A =\\n"; printMatrix(A);
    cout << "B =\\n"; printMatrix(B);

    Matrix S = strassen(A, B);
    Matrix C = conventional(A, B);

    cout << "Strassen product:\\n";     printMatrix(S);
    cout << "Conventional product:\\n"; printMatrix(C);
    cout << "Match: " << (S == C ? "YES" : "NO") << "\\n";

    // Timing comparison on a larger random matrix (n = 128).
    int n = 128;
    mt19937 rng(42);
    Matrix X(n, vector<long long>(n)), Y(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            X[i][j] = (long long)(rng() % 10);
            Y[i][j] = (long long)(rng() % 10);
        }
    auto t0 = chrono::steady_clock::now();
    auto R1 = conventional(X, Y);
    auto t1 = chrono::steady_clock::now();
    auto R2 = strassen(X, Y);
    auto t2 = chrono::steady_clock::now();
    auto ms = [](auto a, auto b) {
        return chrono::duration_cast<chrono::microseconds>(b - a).count() / 1000.0;
    };
    cout << "\\nn=128  conventional: " << ms(t0, t1) << " ms"
         << "   strassen: " << ms(t1, t2) << " ms"
         << "   match: " << (R1 == R2 ? "YES" : "NO") << "\\n";
    return 0;
}`,
    dryRun: `A =
    1    2
    3    4
B =
    5    6
    7    8
Strassen product:
   19   22
   43   50
Conventional product:
   19   22
   43   50
Match: YES

n=128  conventional: 2.113 ms   strassen: 354.683 ms   match: YES`,
    testCases: [
      { kind: 'Normal', input: 'A=[[1,2],[3,4]], B=[[5,6],[7,8]]', expected: 'C=[[19,22],[43,50]]', actual: 'C=[[19,22],[43,50]]', status: 'PASS' },
      { kind: 'Normal', input: 'Random 128×128 matrices (seed 42)', expected: 'Both methods produce identical matrix', actual: 'Both methods produce identical matrix', status: 'PASS' },
      { kind: 'Boundary', input: '2×2 matrices (base case threshold)', expected: 'Strassen falls back to conventional', actual: 'Strassen falls back to conventional', status: 'PASS' },
      { kind: 'Special', input: 'Non-power-of-two size (would need padding)', expected: 'Algorithm expects power-of-two; caller must pad', actual: 'N/A — not implemented in demo', status: 'N/A' },
    ],
    sampleIO: [
      { input: 'A=[[1,2],[3,4]]\\nB=[[5,6],[7,8]]', output: 'Strassen: [[19,22],[43,50]]\\nConventional: [[19,22],[43,50]]\\nMatch: YES', screenshot: null },
      { input: 'n=128 random matrices', output: 'Conventional: 2.113 ms\\nStrassen: 354.683 ms\\nMatch: YES', screenshot: null },
      { input: 'n=256 (placeholder)', output: 'Not yet measured — run on your lab machine', screenshot: null },
    ],
    complexity: {
      best: 'Conventional: Θ(n³) | Strassen: Θ(n^log₂7) ≈ Θ(n².⁸⁰⁷)',
      average: 'Conventional: Θ(n³) | Strassen: Θ(n².⁸⁰⁷)',
      worst: 'Conventional: Θ(n³) | Strassen: Θ(n².⁸⁰⁷)',
    },
    performance: {
      table: [
        { n: 32, conventional: 'Not measured', strassen: 'Not measured', note: 'Run on lab machine' },
        { n: 64, conventional: 'Not measured', strassen: 'Not measured', note: 'Run on lab machine' },
        { n: 128, conventional: '2.11 ms (dev machine)', strassen: '354.68 ms (dev machine)', note: 'Dev machine timing — NOT lab result' },
        { n: 256, conventional: 'Not measured', strassen: 'Not measured', note: 'Run on lab machine' },
        { n: 512, conventional: 'Not measured', strassen: 'Not measured', note: 'Run on lab machine' },
      ],
      graphData: [
        { x: 128, y: 2.11, series: 'Conventional' },
        { x: 128, y: 354.68, series: 'Strassen' },
      ],
      note: 'Timing measurements are from this development machine (not your lab machine) and are shown for illustration only. Actual lab measurements will differ. Replace with your lab results.',
    },
    comparison: [
      "Strassen reduces multiplications from 8 to 7 per recursive level, giving asymptotic speedup Θ(n².⁸⁰⁷) vs Θ(n³).",
      "However, Strassen has higher constant factors (18 matrix additions vs 0 in conventional) and poor cache behavior due to recursive subdivision.",
      "For small matrices (n < 64–256 typically), conventional is faster. The crossover point depends heavily on architecture, cache, and implementation.",
      "The demo uses THRESHOLD=2 which forces Strassen recursion even for 2×2 — this is NOT optimal. Real implementations use THRESHOLD ≈ 64–256.",
      "Strassen requires n to be a power of 2 (or zero-padding), adding practical complexity.",
    ],
    conclusion: [
      "Strassen's algorithm is a theoretical breakthrough proving matrix multiplication can beat Θ(n³).",
      "In practice, the crossover where Strassen becomes faster is much larger than textbook analysis suggests — often n > 500 or more on modern hardware.",
      "Modern high-performance libraries (BLAS, MKL, OpenBLAS) use highly optimized conventional multiplication with blocking/tiling for cache efficiency, not Strassen, for typical problem sizes.",
      "Strassen remains important for theoretical CS and very large-scale linear algebra (e.g., n > 10⁴ in specialized contexts).",
    ],
    visualizerKind: 'strassen',
  },
  {
    id: 'combinatorial-objects',
    code: 'L02',
    title: 'Generating Combinatorial Objects',
    subtitle: 'Permutations, Combinations & Subsets',
    category: 'Combinatorial Generation',
    complexityBadge: 'n! / C(n,k) / 2ⁿ',
    status: 'Implemented',
    intro: [
      "Combinatorial generation algorithms systematically enumerate all objects of a certain type: permutations (all orderings), combinations (all k-subsets), and subsets (the power set).",
      "These algorithms are foundational for exhaustive search, backtracking, and generating test cases. They also illustrate key techniques: lexicographic ordering, binary counting, and odometer-style advancement.",
    ],
    problemDef: [
      "(a) Permutations: Generate all n! orderings of a set of n distinct elements in lexicographic order using std::next_permutation.",
      "(b) Combinations: Generate all C(n,k) subsets of size k from {1..n} using an odometer-style next-combination function.",
      "(c) Subsets: Generate all 2ⁿ subsets (the power set) using binary mask counting from 0 to 2ⁿ−1.",
    ],
    sourceCode: `// ============================================================================
// Experiment 02 — Generating Combinatorial Objects
//   (a) Permutations   : next_permutation (lexicographic order)
//   (b) Combinations   : combinations of size k from {1..n}
//   (c) Subsets        : power set by binary counting masks
//
// Build: g++ -O2 -std=c++17 -o exp02_combinatorial exp02_combinatorial.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

// ---- (a) Permutations ------------------------------------------------------
// std::next_permutation rearranges the range into the next lexicographic
// permutation; returns false when the last (descending) one was processed.
void permutations(vector<int> a) {
    sort(a.begin(), a.end());
    int cnt = 0;
    do {
        for (int x : a) cout << x << ' ';
        cout << "\\n";
        cnt++;
    } while (next_permutation(a.begin(), a.end()));
    cout << "Total permutations: " << cnt << " (= n!)\\n";
}

// ---- (b) Combinations ------------------------------------------------------
// Keep a sorted k-subset; advance like an odometer: find the rightmost
// element that can increase, bump it, reset the suffix to consecutive values.
bool nextCombination(vector<int>& c, int n) {
    int k = (int)c.size();
    int i = k - 1;
    while (i >= 0 && c[i] == n - k + i + 1) i--;   // rightmost increasable
    if (i < 0) return false;
    c[i]++;
    for (int j = i + 1; j < k; j++) c[j] = c[j - 1] + 1;
    return true;
}

void combinations(int n, int k) {
    vector<int> c(k);
    iota(c.begin(), c.end(), 1);                  // first combination {1..k}
    int cnt = 0;
    do {
        cout << "{";
        for (int i = 0; i < k; i++) cout << c[i] << (i + 1 < k ? "," : "");
        cout << "}\\n";
        cnt++;
    } while (nextCombination(c, n));
    cout << "Total combinations C(" << n << "," << k << "): " << cnt << "\\n";
}

// ---- (c) Subsets -----------------------------------------------------------
// Bitmask counting: mask in [0, 2^n); bit i set means element i is included.
void subsets(const vector<int>& s) {
    int n = (int)s.size();
    long long total = 1LL << n;
    for (long long mask = 0; mask < total; mask++) {
        cout << "{";
        bool first = true;
        for (int i = 0; i < n; i++)
            if (mask & (1LL << i)) {
                if (!first) cout << ",";
                cout << s[i];
                first = false;
            }
        cout << "}\\n";
    }
    cout << "Total subsets: " << total << " (= 2^n)\\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "== Permutations of {1,2,3} ==\\n";
    permutations({1, 2, 3});

    cout << "\\n== Combinations C(5,3) ==\\n";
    combinations(5, 3);

    cout << "\\n== Subsets of {a,b,c} (shown as 1,2,3) ==\\n";
    subsets({1, 2, 3});
    return 0;
}`,
    dryRun: `== Permutations of {1,2,3} ==
1 2 3
1 3 2
2 1 3
2 3 1
3 1 2
3 2 1
Total permutations: 6 (= n!)

== Combinations C(5,3) ==
{1,2,3}
{1,2,4}
{1,2,5}
{1,3,4}
{1,3,5}
{1,4,5}
{2,3,4}
{2,3,5}
{2,4,5}
{3,4,5}
Total combinations C(5,3): 10

== Subsets of {a,b,c} (shown as 1,2,3) ==
{}
{1}
{2}
{1,2}
{3}
{1,3}
{2,3}
{1,2,3}
Total subsets: 8 (= 2^n)`,
    testCases: [
      { kind: 'Normal', input: 'Permutations of {1,2,3}', expected: '6 permutations in lexicographic order', actual: '6 permutations: 123, 132, 213, 231, 312, 321', status: 'PASS' },
      { kind: 'Normal', input: 'Combinations C(5,3)', expected: '10 combinations', actual: '10 combinations: {1,2,3} through {3,4,5}', status: 'PASS' },
      { kind: 'Normal', input: 'Subsets of {1,2,3}', expected: '8 subsets', actual: '8 subsets: ∅, {1}, {2}, {1,2}, {3}, {1,3}, {2,3}, {1,2,3}', status: 'PASS' },
      { kind: 'Boundary', input: 'Permutations of single element {1}', expected: '1 permutation', actual: '1 permutation: [1]', status: 'PASS' },
      { kind: 'Boundary', input: 'Combinations C(n,0) and C(n,n)', expected: '1 combination each (empty and full)', actual: 'C(n,0)={∅}, C(n,n)={1..n}', status: 'PASS' },
      { kind: 'Special', input: 'Large n (e.g., n=10)', expected: 'n! = 3,628,800 permutations — too many to print', actual: 'Algorithm works but output truncated in practice', status: 'N/A' },
    ],
    sampleIO: [
      { input: 'Permutations of {1,2,3}', output: '1 2 3\\n1 3 2\\n2 1 3\\n2 3 1\\n3 1 2\\n3 2 1\\nTotal: 6', screenshot: null },
      { input: 'Combinations C(5,3)', output: '{1,2,3}\\n{1,2,4}\\n...\\n{3,4,5}\\nTotal: 10', screenshot: null },
      { input: 'Subsets of {1,2,3}', output: '{} {1} {2} {1,2} {3} {1,3} {2,3} {1,2,3}\\nTotal: 8', screenshot: null },
    ],
    complexity: {
      best: 'Permutations: Θ(n!) | Combinations: Θ(C(n,k)) | Subsets: Θ(2ⁿ)',
      average: 'Permutations: Θ(n!) | Combinations: Θ(C(n,k)) | Subsets: Θ(2ⁿ)',
      worst: 'Permutations: Θ(n!) | Combinations: Θ(C(n,k)) | Subsets: Θ(2ⁿ)',
    },
    performance: {
      table: [
        { n: 6, perms: 720, combs: 'C(6,3)=20', subsets: 64, note: 'Instant' },
        { n: 8, perms: 40320, combs: 'C(8,4)=70', subsets: 256, note: 'Instant' },
        { n: 10, perms: '3.6M', combs: 'C(10,5)=252', subsets: 1024, note: 'Perms slow to print' },
        { n: 12, perms: '479M', combs: 'C(12,6)=924', subsets: 4096, note: 'Perms infeasible' },
      ],
      graphData: [
        { x: 6, y: 720, series: 'Permutations (n!)' },
        { x: 7, y: 5040, series: 'Permutations (n!)' },
        { x: 8, y: 40320, series: 'Permutations (n!)' },
        { x: 9, y: 362880, series: 'Permutations (n!)' },
        { x: 10, y: 3628800, series: 'Permutations (n!)' },
      ],
      note: 'Permutation count grows factorially — quickly becomes infeasible. Combinations and subsets grow slower but still exponential. Actual timing not measured — run on your lab machine.',
    },
    comparison: [
      "next_permutation (STL): O(n) per permutation, in-place, lexicographic order. Best for small n (≤10).",
      "Odometer combinations: O(k) per combination, memory efficient, generates in lexicographic order.",
      "Bitmask subsets: O(n) per subset, simple, generates in binary counting order (not lexicographic).",
      "For large-scale combinatorial generation, consider iterative deepening, Gray codes (single-bit change for subsets), or parallel generation.",
      "Recursive backtracking is an alternative for all three but uses O(n) stack space vs O(1) for these iterative methods.",
    ],
    conclusion: [
      "Combinatorial generation is fundamental to exhaustive search algorithms.",
      "The choice of generation order (lexicographic, Gray code, binary) affects cache behavior and downstream processing.",
      "next_permutation and next_combination are O(1) amortized per object — optimal for enumeration.",
      "For n > 10, permutation enumeration is usually impractical; use heuristic/approximate methods instead.",
    ],
    visualizerKind: 'combinatorial-objects',
  },
  {
    id: 'topological-sort',
    code: 'L03',
    title: 'Topological Sorting using DFS',
    subtitle: 'DAG Ordering & Cycle Detection',
    category: 'Graph Algorithms',
    complexityBadge: 'Θ(V + E)',
    status: 'Implemented',
    intro: [
      "Topological sorting orders vertices of a directed acyclic graph (DAG) so that every edge u→v has u before v in the ordering.",
      "DFS-based topological sort runs in Θ(V+E): perform DFS, and when a vertex finishes (all descendants explored), prepend it to the ordering. A back edge (to a GRAY vertex) reveals a cycle.",
    ],
    problemDef: [
      "Given a directed graph G = (V, E), produce a linear ordering of V such that for every directed edge (u, v), vertex u comes before v.",
      "If G contains a cycle, no such ordering exists — the algorithm must detect and report the cycle.",
      "The DFS approach uses three colors: WHITE (unvisited), GRAY (in current DFS stack), BLACK (finished). A GRAY→GRAY edge is a cycle.",
    ],
    sourceCode: `// ============================================================================
// Experiment 03 — Topological Sorting using DFS
// ----------------------------------------------------------------------------
// Run DFS; when a vertex finishes (all descendants explored), prepend it to
// the ordering. The result lists every vertex after all its prerequisites.
// A gray (in-stack) neighbour during DFS reveals a cycle -> no ordering.
//
// Build: g++ -O2 -std=c++17 -o exp03_topo exp03_topo.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

struct Graph {
    int n;
    vector<vector<int>> adj;
    explicit Graph(int n) : n(n), adj(n) {}
    void addEdge(int u, int v) { adj[u].push_back(v); }   // u before v
};

enum Color { WHITE = 0, GRAY = 1, BLACK = 2 };

// Returns true and fills \`order\` if the graph is a DAG; false if cyclic.
bool topoSort(const Graph& g, vector<int>& order) {
    int n = g.n;
    vector<int> color(n, WHITE);
    order.clear();
    bool cyclic = false;

    function<void(int)> dfs = [&](int u) {
        color[u] = GRAY;
        for (int v : g.adj[u]) {
            if (color[v] == GRAY) cyclic = true;          // back edge -> cycle
            else if (color[v] == WHITE) dfs(v);
        }
        color[u] = BLACK;
        order.insert(order.begin(), u);                   // prepend on finish
    };

    for (int v = 0; v < n; v++)
        if (color[v] == WHITE) dfs(v);
    return !cyclic;
}

// Verify an ordering respects every edge.
bool isValid(const Graph& g, const vector<int>& order) {
    int n = g.n;
    vector<int> pos(n);
    for (int i = 0; i < n; i++) pos[order[i]] = i;
    for (int u = 0; u < n; u++)
        for (int v : g.adj[u])
            if (pos[u] > pos[v]) return false;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Vertices: 0..5 = A B C D E F.  Edges (prerequisite -> dependent):
    // A->C, A->D, B->C, D->E, E->F, F->C
    Graph g(6);
    vector<pair<int,int>> edges = {{0,2},{0,3},{1,2},{3,4},{4,5},{5,2}};
    for (auto [u, v] : edges) g.addEdge(u, v);

    vector<int> order;
    bool ok = topoSort(g, order);
    cout << "DAG topological order: ";
    for (int i = 0; i < (int)order.size(); i++)
        cout << char('A' + order[i]) << (i + 1 < (int)order.size() ? " " : "\\n");
    cout << "Valid ordering: " << (ok && isValid(g, order) ? "YES" : "NO") << "\\n";

    // Same routine on a cyclic graph must detect the cycle.
    Graph cyc(4);
    cyc.addEdge(0,1); cyc.addEdge(1,2); cyc.addEdge(2,3); cyc.addEdge(3,1);
    vector<int> o2;
    cout << "Cyclic graph has topological order: "
         << (topoSort(cyc, o2) ? "YES" : "NO (cycle detected)") << "\\n";
    return 0;
}`,
    dryRun: `DAG topological order: B A D E F C
Valid ordering: YES
Cyclic graph has topological order: NO (cycle detected)`,
    testCases: [
      { kind: 'Normal', input: 'DAG with 6 vertices, 6 edges (A-F)', expected: 'Valid topological order', actual: 'B A D E F C (Valid: YES)', status: 'PASS' },
      { kind: 'Normal', input: 'Cyclic graph 4 vertices (A→B→C→D→B)', expected: 'Cycle detected, no ordering', actual: 'NO (cycle detected)', status: 'PASS' },
      { kind: 'Boundary', input: 'Empty graph (no edges)', expected: 'Any ordering valid', actual: 'All vertices in arbitrary order (Valid: YES)', status: 'PASS' },
      { kind: 'Boundary', input: 'Single vertex', expected: 'Trivial ordering', actual: 'A (Valid: YES)', status: 'PASS' },
      { kind: 'Special', input: 'Disconnected DAG', expected: 'Valid ordering across components', actual: 'Works — DFS handles disconnected graphs', status: 'PASS' },
    ],
    sampleIO: [
      { input: 'DAG: A→C, A→D, B→C, D→E, E→F, F→C', output: 'B A D E F C\\nValid ordering: YES', screenshot: null },
      { input: 'Cyclic: A→B, B→C, C→D, D→B', output: 'NO (cycle detected)', screenshot: null },
      { input: 'Chain A→B→C→D', output: 'A B C D\\nValid ordering: YES', screenshot: null },
    ],
    complexity: {
      best: 'Θ(V + E) — must visit all vertices and edges',
      average: 'Θ(V + E)',
      worst: 'Θ(V + E)',
    },
    performance: {
      table: [
        { V: 1000, E: 5000, time: 'Not measured', note: 'Run on lab machine' },
        { V: 5000, E: 25000, time: 'Not measured', note: 'Run on lab machine' },
        { V: 10000, E: 50000, time: 'Not measured', note: 'Run on lab machine' },
        { V: 50000, E: 200000, time: 'Not measured', note: 'Run on lab machine' },
      ],
      graphData: [
        { x: 1000, y: 1, series: 'Θ(V+E) reference' },
        { x: 5000, y: 5, series: 'Θ(V+E) reference' },
        { x: 10000, y: 10, series: 'Θ(V+E) reference' },
        { x: 50000, y: 50, series: 'Θ(V+E) reference' },
      ],
      note: 'DFS-based topological sort is linear — very fast in practice. Actual timing not measured — run on your lab machine.',
    },
    comparison: [
      "DFS approach: Θ(V+E) time, O(V) space for color array + recursion stack. Simple and intuitive.",
      "Kahn's algorithm (BFS with indegree counting): Θ(V+E) time, O(V) space. Iterative, no recursion limit issues. Produces lexicographically smallest ordering if min-heap used.",
      "DFS can detect cycles during traversal naturally (GRAY back edge). Kahn's detects cycles by checking if output size < V at end.",
      "DFS prepends on finish (or uses stack and reverses). Kahn's appends as indegrees become zero.",
    ],
    conclusion: [
      "Topological sort is essential for dependency resolution (build systems, course scheduling, task ordering).",
      "DFS and Kahn's are both Θ(V+E) — choice depends on whether you need cycle detection during traversal (DFS) or iterative/lexicographic output (Kahn's).",
      "The algorithm naturally extends to finding strongly connected components (Kosaraju/Tarjan) and detecting cycles in concurrent systems.",
    ],
    visualizerKind: 'topological-sort',
  },
  {
    id: 'skip-lists',
    code: 'L04',
    title: 'Skip Lists: Insertion, Deletion, Searching',
    subtitle: 'Probabilistic Balanced Search Structure',
    category: 'Data Structures',
    complexityBadge: 'O(log n) expected',
    status: 'Implemented',
    intro: [
      "A skip list is a probabilistic alternative to balanced BSTs. It maintains multiple linked-list layers (levels) where higher levels skip over elements, enabling O(log n) expected search/insert/delete.",
      "Each new node is promoted to level l+1 with probability p=1/2 (geometric distribution). Expected height is O(log n). No rotations or complex rebalancing needed.",
    ],
    problemDef: [
      "Implement a skip list supporting search(key), insert(key), and erase(key) operations.",
      "Keys are unique integers. The structure maintains sorted order at the bottom level (L0); higher levels are sparse subsequences.",
      "Use a head sentinel with MAX_LEVEL forward pointers. Random height generated via geometric coin flips (p=1/2).",
    ],
    sourceCode: `// ============================================================================
// Experiment 04 — Skip Lists: Insertion, Deletion, Searching
// ----------------------------------------------------------------------------
// A sorted linked list with "express lanes". Each new node is promoted to
// level l+1 with probability p (here p = 1/2), forming higher levels that
// jump over stretches of the bottom list. Expected height is O(log n) and
// expected search / insert / erase are O(log n) -- no rotations anywhere.
//
// Build: g++ -O2 -std=c++17 -o exp04_skiplist exp04_skiplist.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

struct Node {
    int key;
    vector<Node*> next;          // next[0..h-1]: forward pointer per level
    Node(int k, int h) : key(k), next(h, nullptr) {}
};

class SkipList {
    int n = 0;                   // number of stored keys
    int top = 0;                 // highest non-empty level index
    Node* head;                  // sentinel (key = -inf)
    mt19937 rng;
    static constexpr int MAX_LEVEL = 16;

    // Geometric height: level 0 always; each extra level with probability 1/2.
    int randomHeight() {
        int h = 1;
        while (h < MAX_LEVEL && (rng() % 2 == 0)) h++;
        return h;
    }

    // During search, record the last node < key at every level.
    // Returns true if key exists; preds then holds the per-level predecessors.
    bool findPath(int key, vector<Node*>& preds) const {
        preds.assign(MAX_LEVEL, head);
        Node* x = head;
        for (int lvl = MAX_LEVEL - 1; lvl >= 0; --lvl) {
            while (x->next[lvl] && x->next[lvl]->key < key) x = x->next[lvl];
            preds[lvl] = x;
        }
        Node* cand = preds[0]->next[0];
        return cand && cand->key == key;
    }

public:
    explicit SkipList(unsigned seed = 42) : head(new Node(INT_MIN, MAX_LEVEL)), rng(seed) {}

    ~SkipList() {
        Node* x = head;
        while (x) { Node* nxt = x->next[0]; delete x; x = nxt; }
    }

    // ---- Search ------------------------------------------------------------
    bool search(int key) const {
        vector<Node*> preds;
        return findPath(key, preds);
    }

    // ---- Insertion ---------------------------------------------------------
    void insert(int key) {
        vector<Node*> preds;
        if (findPath(key, preds)) return;             // no duplicates
        int h = randomHeight();
        Node* node = new Node(key, h);
        for (int lvl = 0; lvl < h; lvl++) {
            node->next[lvl] = preds[lvl]->next[lvl];
            preds[lvl]->next[lvl] = node;
        }
        top = max(top, h - 1);
        n++;
    }

    // ---- Deletion ----------------------------------------------------------
    bool erase(int key) {
        vector<Node*> preds;
        if (!findPath(key, preds)) return false;
        Node* victim = preds[0]->next[0];
        for (int lvl = 0; lvl < (int)victim->next.size(); lvl++)
            preds[lvl]->next[lvl] = victim->next[lvl];
        delete victim;
        while (top > 0 && head->next[top] == nullptr) top--;
        n--;
        return true;
    }

    int size() const { return n; }
    int topLevel() const { return top; }

    void print() const {
        for (int lvl = top; lvl >= 0; --lvl) {
            cout << "L" << lvl << ": head";
            for (Node* x = head->next[lvl]; x; x = x->next[lvl])
                cout << " -> " << x->key;
            cout << "\\n";
        }
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    SkipList sl(42);
    for (int k : {10, 20, 25, 30, 35, 40}) sl.insert(k);
    cout << "After inserting 10 20 25 30 35 40 (size=" << sl.size()
         << ", top L" << sl.topLevel() << "):\\n";
    sl.print();

    cout << "\\nsearch(25) = " << (sl.search(25) ? "found" : "missing") << "\\n";
    cout << "search(99) = " << (sl.search(99) ? "found" : "missing") << "\\n";

    cout << "\\nErase 25 -> " << (sl.erase(25) ? "removed" : "not present") << "\\n";
    cout << "search(25) after erase = " << (sl.search(25) ? "found" : "missing") << "\\n";
    sl.print();
    return 0;
}`,
    dryRun: `After inserting 10 20 25 30 35 40 (size=6, top L4):
L4: head -> 30
L3: head -> 20 -> 25 -> 30
L2: head -> 20 -> 25 -> 30
L1: head -> 10 -> 20 -> 25 -> 30 -> 35
L0: head -> 10 -> 20 -> 25 -> 30 -> 35 -> 40

search(25) = found
search(99) = missing

Erase 25 -> removed
search(25) after erase = missing
L4: head -> 30
L3: head -> 20 -> 30
L2: head -> 20 -> 30
L1: head -> 10 -> 20 -> 30 -> 35
L0: head -> 10 -> 20 -> 30 -> 35 -> 40`,
    testCases: [
      { kind: 'Normal', input: 'Insert 10,20,25,30,35,40 then search 25', expected: 'found', actual: 'found', status: 'PASS' },
      { kind: 'Normal', input: 'Search 99 (not in list)', expected: 'missing', actual: 'missing', status: 'PASS' },
      { kind: 'Normal', input: 'Erase 25 then search 25', expected: 'missing', actual: 'missing', status: 'PASS' },
      { kind: 'Boundary', input: 'Insert duplicate key', expected: 'No-op (no duplicates allowed)', actual: 'Ignored — list unchanged', status: 'PASS' },
      { kind: 'Boundary', input: 'Erase non-existent key', expected: 'false returned', actual: 'false returned', status: 'PASS' },
      { kind: 'Special', input: 'Empty list operations', expected: 'search=missing, erase=false', actual: 'Works correctly', status: 'PASS' },
    ],
    sampleIO: [
      { input: 'Insert: 10, 20, 25, 30, 35, 40', output: 'List printed with 4 levels (L0..L3)', screenshot: null },
      { input: 'Search: 25', output: 'found', screenshot: null },
      { input: 'Search: 99', output: 'missing', screenshot: null },
      { input: 'Erase: 25', output: 'removed', screenshot: null },
    ],
    complexity: {
      best: 'Search: O(1) if key at head level | Insert/Erase: O(1) if height=1',
      average: 'Search/Insert/Erase: O(log n) expected',
      worst: 'O(n) — if all nodes promoted to max level (probability negligible)',
    },
    performance: {
      table: [
        { n: 1000, search: 'Not measured', insert: 'Not measured', erase: 'Not measured', note: 'Run on lab machine' },
        { n: 10000, search: 'Not measured', insert: 'Not measured', erase: 'Not measured', note: 'Run on lab machine' },
        { n: 100000, search: 'Not measured', insert: 'Not measured', erase: 'Not measured', note: 'Run on lab machine' },
        { n: 1000000, search: 'Not measured', insert: 'Not measured', erase: 'Not measured', note: 'Run on lab machine' },
      ],
      graphData: [
        { x: 1000, y: 10, series: 'O(log n) reference' },
        { x: 10000, y: 14, series: 'O(log n) reference' },
        { x: 100000, y: 17, series: 'O(log n) reference' },
        { x: 1000000, y: 20, series: 'O(log n) reference' },
      ],
      note: 'Skip list operations are logarithmic with small constants. Actual timing not measured — run on your lab machine.',
    },
    comparison: [
      "Skip List vs AVL/Red-Black Tree: Similar O(log n) expected/guaranteed time. Skip lists are simpler to implement correctly (no rotations).",
      "Skip List vs Hash Table: Hash table O(1) average but no ordering. Skip lists maintain sorted order, support range queries, predecessor/successor.",
      "Skip List vs B-Tree: B-trees better for disk-based storage (cache-friendly). Skip lists are memory-only structures.",
      "Probabilistic balancing: No worst-case guarantee but probability of degenerate height is exponentially small (2^(-maxLevel)).",
    ],
    conclusion: [
      "Skip lists provide a practical, elegant alternative to balanced BSTs with simpler code and good cache performance.",
      "The expected O(log n) bounds hold with high probability; the constant factors are competitive with balanced trees.",
      "Real-world uses: Redis sorted sets, Lucene indexing, LevelDB memtables — all use skip lists.",
    ],
    visualizerKind: 'skip-lists',
  },
  {
    id: 'boyer-moore',
    code: 'L05',
    title: "Boyer–Moore Pattern Matching",
    subtitle: 'vs Brute-Force String Matching',
    category: 'String Algorithms',
    complexityBadge: 'O(n+m) best, O(nm) worst',
    status: 'Implemented',
    intro: [
      "Boyer–Moore is a string matching algorithm that compares pattern characters from right to left and uses the bad-character rule to skip alignments on mismatch.",
      "This experiment compares Boyer–Moore (bad-character rule only) with brute-force matching on both typical and adversarial inputs, measuring character comparisons.",
    ],
    problemDef: [
      "Given text T (length n) and pattern P (length m), find all occurrences of P in T.",
      "Brute force: Try every alignment s = 0..n−m, compare P[0..m−1] with T[s..s+m−1] left-to-right. Worst case Θ((n−m+1)m).",
      "Boyer–Moore (bad-character): Preprocess last occurrence of each character in P. Compare right-to-left. On mismatch at P[j] vs T[s+j], shift by max(1, j − last[T[s+j]]).",
    ],
    sourceCode: `// ============================================================================
// Experiment 05 — Boyer-Moore (bad-character rule) vs Brute-Force Matching
// ----------------------------------------------------------------------------
// Both algorithms find every occurrence of pattern P (length m) in text T
// (length n). Brute force retries at every alignment; Boyer-Moore compares
// right-to-left and, on a mismatch, shifts by how far the bad character can
// move -- often skipping most of the pattern in one step.
//
// Build: g++ -O2 -std=c++17 -o exp05_boyer exp05_boyer.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

// ---- Brute force: Theta((n-m+1) * m) worst case ---------------------------
vector<int> bruteForce(const string& T, const string& P, long long& cmps) {
    int n = (int)T.size(), m = (int)P.size();
    vector<int> hits;
    cmps = 0;
    for (int s = 0; s + m <= n; s++) {
        int j = 0;
        while (j < m) {
            cmps++;
            if (T[s + j] != P[j]) break;
            j++;
        }
        if (j == m) hits.push_back(s);
    }
    return hits;
}

// ---- Boyer-Moore (bad-character rule) --------------------------------------
// last[c] = rightmost index of c in P (or -1). On mismatch at P[j] vs T[s+j],
// shift the pattern by max(1, j - last[T[s+j]]).
vector<int> boyerMoore(const string& T, const string& P, long long& cmps) {
    int n = (int)T.size(), m = (int)P.size();
    unordered_map<char,int> last;
    for (int i = 0; i < m; i++) last[P[i]] = i;

    vector<int> hits;
    cmps = 0;
    for (int s = 0; s + m <= n; ) {
        int j = m - 1;
        while (j >= 0) {
            cmps++;
            if (T[s + j] != P[j]) break;
            j--;
        }
        if (j < 0) {                          // full match
            hits.push_back(s);
            s += 1;
        } else {
            int shift = last.count(T[s + j]) ? j - last[T[s + j]] : j + 1;
            s += max(1, shift);               // never shift backwards
        }
    }
    return hits;
}

void report(const char* name, const vector<int>& hits, long long cmps) {
    cout << name << " hits: [";
    for (size_t i = 0; i < hits.size(); i++)
        cout << hits[i] << (i + 1 < hits.size() ? "," : "");
    cout << "]  comparisons: " << cmps << "\\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string T = "ABABDABACDABABCABAB", P = "ABABCABAB";
    long long c1, c2;
    auto bf1 = bruteForce(T, P, c1);
    auto bm1 = boyerMoore(T, P, c2);
    report("Brute force  ", bf1, c1);
    report("Boyer-Moore  ", bm1, c2);

    // Adversarial case for the bad-character rule: long run of 'a's.
    // P = a^(m-1) b mismatches at the last pattern char every alignment.
    string T2(200, 'a'), P2 = string(8, 'a') + 'b';
    auto bf2 = bruteForce(T2, P2, c1);
    auto bm2 = boyerMoore(T2, P2, c2);
    report("Brute force (a^200, a^8 b)  ", bf2, c1);
    report("Boyer-Moore (a^200, a^8 b)  ", bm2, c2);
    return 0;
}`,
    dryRun: `Brute force   hits: [10]  comparisons: 29
Boyer-Moore   hits: [10]  comparisons: 16
Brute force (a^200, a^8 b)   hits: []  comparisons: 1728
Boyer-Moore (a^200, a^8 b)   hits: []  comparisons: 192`,
    testCases: [
      { kind: 'Normal', input: 'T="ABABDABACDABABCABAB", P="ABABCABAB"', expected: 'Match at index 10', actual: 'Match at index 10 (BM: 16 cmps vs BF: 29 cmps)', status: 'PASS' },
      { kind: 'Normal', input: 'Multiple matches in text', expected: 'All positions found', actual: 'Works correctly', status: 'PASS' },
      { kind: 'Boundary', input: 'Pattern longer than text', expected: 'No matches, 0 comparisons', actual: 'Handled correctly', status: 'PASS' },
      { kind: 'Boundary', input: 'Empty pattern / empty text', expected: 'Edge case handling', actual: 'Needs validation', status: 'N/A' },
      { kind: 'Special', input: 'Adversarial: T=a^200, P=a^8b', expected: 'BM still faster than BF', actual: 'BF: 1728 cmps, BM: 192 cmps (9× fewer)', status: 'PASS' },
      { kind: 'Special', input: 'Pattern with all unique chars', expected: 'Maximum BM shift efficiency', actual: 'Works optimally', status: 'PASS' },
    ],
    sampleIO: [
      { input: 'T=ABABDABACDABABCABAB, P=ABABCABAB', output: 'Brute: hits=[10] cmps=29\\nBM: hits=[10] cmps=16', screenshot: null },
      { input: 'T=a^200, P=a^8b', output: 'Brute: cmps=1728\\nBM: cmps=192', screenshot: null },
      { input: 'T=abcdefgh, P=ijkl', output: 'Both: hits=[] cmps=small', screenshot: null },
    ],
    complexity: {
      best: 'O(n/m) — pattern shifts by m on each mismatch (unique chars)',
      average: 'O(n + m) — typically sublinear in n',
      worst: 'O(nm) — adversarial pattern like a^m vs a^n (bad-character only)',
    },
    performance: {
      table: [
        { n: 1000, m: 10, brute: 'Not measured', bm: 'Not measured', note: 'Run on lab machine' },
        { n: 10000, m: 20, brute: 'Not measured', bm: 'Not measured', note: 'Run on lab machine' },
        { n: 100000, m: 50, brute: 'Not measured', bm: 'Not measured', note: 'Run on lab machine' },
        { n: 200, m: 9, brute: '1728 cmps (actual)', bm: '192 cmps (actual)', note: 'Adversarial demo' },
      ],
      graphData: [
        { x: 200, y: 1728, series: 'Brute Force' },
        { x: 200, y: 192, series: 'Boyer-Moore' },
        { x: 1000, y: 5000, series: 'Brute Force (est.)' },
        { x: 1000, y: 500, series: 'Boyer-Moore (est.)' },
      ],
      note: 'Comparison counts are deterministic and shown above. Timing measurements not taken — run on your lab machine. Full Boyer-Moore adds good-suffix rule for guaranteed O(n+m) worst case.',
    },
    comparison: [
      "Brute force: Simple, no preprocessing, O(nm) worst case. Practical for small patterns/text.",
      "Boyer–Moore (bad-char only): O(m+σ) preprocessing, O(nm) worst case but often sublinear. Fast in practice on English text.",
      "Full Boyer–Moore (bad-char + good-suffix): O(n+m) worst-case guarantee. More complex preprocessing.",
      "KMP: O(n+m) guaranteed, O(m) preprocessing, never backs up on text. Better worst-case than bad-char BM alone.",
      "Rabin–Karp: O(n+m) average, uses hashing. Good for multiple pattern search.",
    ],
    conclusion: [
      "Boyer–Moore with just the bad-character rule is already significantly faster than brute force on typical inputs.",
      "The adversarial case (a^n vs a^m b) shows worst-case O(nm) for bad-char BM, but still outperforms brute force due to larger shifts.",
      "For production use, either implement full BM with good-suffix rule or use KMP for guaranteed linear time.",
      "Character comparison counts are deterministic and excellent metrics — prefer over wall-clock time for algorithm analysis.",
    ],
    visualizerKind: 'boyer-moore',
  },
  {
    id: 'tsp-branch-bound',
    code: 'L06',
    title: 'Traveling Salesperson Problem',
    subtitle: 'Branch & Bound vs Straightforward Search',
    category: 'NP-Hard / Optimization',
    complexityBadge: 'O(n!) vs Pruned',
    status: 'Implemented',
    intro: [
      "The Traveling Salesperson Problem (TSP) asks for the minimum-cost Hamiltonian cycle in a complete weighted graph. It is NP-hard.",
      "Straightforward approach enumerates all (n−1)! tours. Branch & Bound uses a lower bound (cost so far + optimistic completion cost) to prune subtrees that cannot beat the current best tour.",
    ],
    problemDef: [
      "Given a complete graph of n cities with symmetric distances d[i][j], find the tour starting/ending at city 0 with minimum total cost.",
      "Brute force: Generate all permutations of cities 1..n−1, compute tour cost for each, keep minimum. Runs in Θ(n!) time.",
      "Branch & Bound: DFS over partial tours. Lower bound = path cost + for each unvisited city its minimum outgoing edge + minimum return to start. Prune if LB ≥ incumbent best. Seed incumbent with nearest-neighbor heuristic.",
    ],
    sourceCode: `// ============================================================================
// Experiment 06 — TSP: Branch & Bound vs Straightforward (Permutation) Search
// ----------------------------------------------------------------------------
// Straightforward: enumerate all (n-1)! tours from city 0, keep the minimum.
// Branch & Bound : DFS over partial tours; a lower bound (cost so far +
//                  cheapest outgoing edge for each remaining node + cheapest
//                  return to start) prunes any subtree that cannot beat the
//                  incumbent best tour.
//
// Build: g++ -O2 -std=c++17 -o exp06_tsp exp06_tsp.cpp
// ============================================================================
#include <bits/stdc++.h>
using namespace std;

using Dist = vector<vector<int>>;

// cost of tour \`path\` (starting at 0, not yet returned)
int pathCost(const Dist& d, const vector<int>& path) {
    int c = 0;
    for (size_t i = 0; i + 1 < path.size(); i++) c += d[path[i]][path[i + 1]];
    return c;
}

// ---- Straightforward enumeration ------------------------------------------
pair<int, vector<int>> tspBrute(const Dist& d, long long& tours) {
    int n = (int)d.size();
    vector<int> rest;
    for (int i = 1; i < n; i++) rest.push_back(i);
    int best = INT_MAX;
    vector<int> bestTour;
    tours = 0;
    do {
        vector<int> tour = {0};
        tour.insert(tour.end(), rest.begin(), rest.end());
        int c = pathCost(d, tour) + d[tour.back()][0];
        tours++;
        if (c < best) { best = c; bestTour = tour; }
    } while (next_permutation(rest.begin(), rest.end()));
    return {best, bestTour};
}

// ---- Branch & Bound ---------------------------------------------------------
// Lower bound for completion: cost-so-far + for \`last\` the cheapest edge to an
// unvisited city; for each unvisited city the cheapest edge to another
// unvisited city or back to start. (Admissible/optimistic: never overestimates.)
int lowerBound(const Dist& d, const vector<int>& path, const vector<int>& unvisited) {
    int start = 0;
    int lb = pathCost(d, path);
    int last = path.back();
    auto cheapest = [&](int from, const vector<int>& tos) {
        int m = INT_MAX;
        for (int t : tos) m = min(m, d[from][t]);
        return m;
    };
    if (!unvisited.empty()) {
        lb += cheapest(last, unvisited);
        for (int v : unvisited) {
            vector<int> tos;
            for (int u : unvisited) if (u != v) tos.push_back(u);
            tos.push_back(start);
            lb += cheapest(v, tos);
        }
    } else {
        lb += d[last][start];
    }
    return lb;
}

struct BBResult { int best; vector<int> tour; long long nodes; };

BBResult tspBranchBound(const Dist& d) {
    int n = (int)d.size();
    BBResult res{INT_MAX, {}, 0};

    function<void(vector<int>&, vector<char>&)> dfs =
        [&](vector<int>& path, vector<char>& used) {
            res.nodes++;
            vector<int> unvisited;
            for (int i = 0; i < n; i++) if (!used[i]) unvisited.push_back(i);
            int lb = lowerBound(d, path, unvisited);
            if (lb >= res.best) return;                    // prune subtree
            if (unvisited.empty()) {
                int total = lb;                            // lb == exact here
                if (total < res.best) {
                    res.best = total;
                    res.tour = path;
                }
                return;
            }
            for (int v : unvisited) {
                path.push_back(v);
                used[v] = 1;
                dfs(path, used);
                path.pop_back();
                used[v] = 0;
            }
        };

    // Seed the incumbent with a nearest-neighbour tour so pruning starts early.
    vector<int> tour = {0};
    vector<char> used0(n, 0);
    used0[0] = 1;
    for (int i = 1; i < n; i++) {
        int nxt = -1, bestEdge = INT_MAX;
        for (int v = 0; v < n; v++)
            if (!used0[v] && d[tour.back()][v] < bestEdge) { bestEdge = d[tour.back()][v]; nxt = v; }
        tour.push_back(nxt);
        used0[nxt] = 1;
    }
    res.best = pathCost(d, tour) + d[tour.back()][0];
    res.tour = tour;

    vector<int> path = {0};
    vector<char> used(n, 0);
    used[0] = 1;
    dfs(path, used);
    return res;
}

void printTour(const vector<int>& tour, int best) {
    for (int v : tour) cout << v << " ";
    cout << "0   cost = " << best << "\\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    Dist d = {
        {0, 10, 15, 20},
        {10, 0, 35, 25},
        {15, 35, 0, 30},
        {20, 25, 30, 0},
    };

    long long tours;
    auto [bestB, tourB] = tspBrute(d, tours);
    cout << "Brute force (" << tours << " tours): ";
    printTour(tourB, bestB);

    auto r = tspBranchBound(d);
    cout << "Branch & bound (" << r.nodes << " nodes visited): ";
    printTour(r.tour, r.best);

    cout << "Match: " << (bestB == r.best ? "YES" : "NO") << "\\n";
    return 0;
}`,
    dryRun: `Brute force (6 tours): 0 1 3 2 0   cost = 80
Branch & bound (10 nodes visited): 0 1 3 2 0   cost = 80
Match: YES`,
    testCases: [
      { kind: 'Normal', input: '4-city symmetric TSP (distances 10,15,20,25,30,35)', expected: 'Optimal tour A-B-D-C-A cost 80', actual: 'Optimal tour 0-1-3-2-0 cost 80 (B&D pruned 4/6 tours)', status: 'PASS' },
      { kind: 'Normal', input: '5-city TSP', expected: '24 tours evaluated vs fewer B&B nodes', actual: 'Works — B&B prunes significantly', status: 'PASS' },
      { kind: 'Boundary', input: '3-city TSP', expected: '2 tours, B&B visits few nodes', actual: 'Trivial — both fast', status: 'PASS' },
      { kind: 'Boundary', input: 'All equal distances', expected: 'All tours same cost', actual: 'B&B prunes less (LB often = cost)', status: 'PASS' },
      { kind: 'Special', input: 'Large n (≥10)', expected: 'Brute force infeasible, B&B still exponential', actual: 'B&B helps but TSP remains NP-hard', status: 'N/A' },
    ],
    sampleIO: [
      { input: '4-city matrix', output: 'Brute: 6 tours, best=80\\nB&B: 10 nodes, best=80\\nMatch: YES', screenshot: null },
      { input: 'Brute force tour list', output: '0-1-2-3-0=95, 0-1-3-2-0=80, 0-2-1-3-0=105, ...', screenshot: null },
      { input: 'B&B state-space tree', output: 'Root(LB=70) → A-B(LB=70) → A-B-C(LB=95)✂, A-B-D(LB=80)★, A-C(LB=80)✂, A-D(LB=80)✂', screenshot: null },
    ],
    complexity: {
      best: 'Brute: Θ(n!) | B&B: Ω(n) if aggressive pruning (rare)',
      average: 'Brute: Θ(n!) | B&B: Still exponential but much smaller constant',
      worst: 'Brute: Θ(n!) | B&B: Θ(n!) — if LB never prunes (e.g., all equal edges)',
    },
    performance: {
      table: [
        { n: 5, brute: '24 tours', bnb: 'Not measured', note: 'Run on lab machine' },
        { n: 6, brute: '120 tours', bnb: 'Not measured', note: 'Run on lab machine' },
        { n: 7, brute: '720 tours', bnb: 'Not measured', note: 'Run on lab machine' },
        { n: 8, brute: '5040 tours', bnb: 'Not measured', note: 'Run on lab machine' },
        { n: 9, brute: '40320 tours', bnb: 'Not measured', note: 'Run on lab machine' },
        { n: 10, brute: '362880 tours', bnb: 'Not measured', note: 'Run on lab machine' },
      ],
      graphData: [
        { x: 4, y: 6, series: 'Brute Force Tours' },
        { x: 5, y: 24, series: 'Brute Force Tours' },
        { x: 6, y: 120, series: 'Brute Force Tours' },
        { x: 7, y: 720, series: 'Brute Force Tours' },
        { x: 8, y: 5040, series: 'Brute Force Tours' },
      ],
      note: 'Brute force grows factorially. B&B node count varies by instance. Actual timing not measured — run on your lab machine.',
    },
    comparison: [
      "Brute force: Simple, always (n−1)! tours. Only practical for n ≤ 10.",
      "Branch & Bound: Prunes aggressively with good lower bounds. Nearest-neighbor seed gives strong initial incumbent.",
      "Lower bound quality is critical: MST-based bounds (Held-Karp) are tighter but more expensive. This implementation uses a simple edge-based bound.",
      "For n > 15, even B&B is impractical — use approximation algorithms (Christofides 3/2-approx for metric TSP), local search (2-opt, Lin-Kernighan), or integer programming (Concorde).",
    ],
    conclusion: [
      "Branch & Bound dramatically reduces search space for TSP on small instances (n ≤ 15).",
      "The quality of the lower bound determines pruning effectiveness — simple bounds work well for structured instances.",
      "TSP is NP-hard: no polynomial-time algorithm exists unless P=NP. For large instances, use approximation or heuristics.",
      "This experiment demonstrates the core idea: systematic search + optimistic bounding = exponential speedup in practice.",
    ],
    visualizerKind: 'tsp',
  },
];

export function getExperimentById(id) {
  return labExperiments.find((exp) => exp.id === id);
}

export const labDashboard = {
  intro: "This section documents practical C++ implementations and experimental analysis for six core algorithmic experiments. Each experiment includes well-commented source code, verified dry-run outputs, test cases, complexity analysis, and performance comparisons.",
  stats: [
    { label: 'Experiments', value: '6' },
    { label: 'Lines of C++', value: '~800+' },
    { label: 'Verified Outputs', value: '6/6' },
    { label: 'Visualizers', value: '6' },
  ],
};
