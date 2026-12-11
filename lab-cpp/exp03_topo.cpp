// ============================================================================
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

// Returns true and fills `order` if the graph is a DAG; false if cyclic.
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
        cout << char('A' + order[i]) << (i + 1 < (int)order.size() ? " " : "\n");
    cout << "Valid ordering: " << (ok && isValid(g, order) ? "YES" : "NO") << "\n";

    // Same routine on a cyclic graph must detect the cycle.
    Graph cyc(4);
    cyc.addEdge(0,1); cyc.addEdge(1,2); cyc.addEdge(2,3); cyc.addEdge(3,1);
    vector<int> o2;
    cout << "Cyclic graph has topological order: "
         << (topoSort(cyc, o2) ? "YES" : "NO (cycle detected)") << "\n";
    return 0;
}
