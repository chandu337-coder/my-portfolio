// ============================================================================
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
        cout << "\n";
        cnt++;
    } while (next_permutation(a.begin(), a.end()));
    cout << "Total permutations: " << cnt << " (= n!)\n";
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
        cout << "}\n";
        cnt++;
    } while (nextCombination(c, n));
    cout << "Total combinations C(" << n << "," << k << "): " << cnt << "\n";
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
        cout << "}\n";
    }
    cout << "Total subsets: " << total << " (= 2^n)\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "== Permutations of {1,2,3} ==\n";
    permutations({1, 2, 3});

    cout << "\n== Combinations C(5,3) ==\n";
    combinations(5, 3);

    cout << "\n== Subsets of {a,b,c} (shown as 1,2,3) ==\n";
    subsets({1, 2, 3});
    return 0;
}
