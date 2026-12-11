// ============================================================================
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

// cost of tour `path` (starting at 0, not yet returned)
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
// Lower bound for completion: cost-so-far + for `last` the cheapest edge to an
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
    cout << "0   cost = " << best << "\n";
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

    cout << "Match: " << (bestB == r.best ? "YES" : "NO") << "\n";
    return 0;
}
