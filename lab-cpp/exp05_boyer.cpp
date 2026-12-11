// ============================================================================
// Experiment 05 — Boyer-Moore (bad-character rule) vs Brute-Force Matching
// ----------------------------------------------------------------------------
// Both algorithms find every occurrence of pattern P (length m) in text T
// (length n). Brute force retries at every alignment; Boyer-Moore compares
// right-to-left and, on a mismatch, shifts by how far the bad character can
// move — often skipping most of the pattern in one step.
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
    cout << "]  comparisons: " << cmps << "\n";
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
}
