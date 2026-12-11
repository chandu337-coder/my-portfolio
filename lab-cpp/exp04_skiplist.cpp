// ============================================================================
// Experiment 04 — Skip Lists: Insertion, Deletion, Searching
// ----------------------------------------------------------------------------
// A sorted linked list with "express lanes". Each new node is promoted to
// level l+1 with probability p (here p = 1/2), forming higher levels that
// jump over stretches of the bottom list. Expected height is O(log n) and
// expected search / insert / erase are O(log n) — no rotations anywhere.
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
            cout << "\n";
        }
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    SkipList sl(42);
    for (int k : {10, 20, 25, 30, 35, 40}) sl.insert(k);
    cout << "After inserting 10 20 25 30 35 40 (size=" << sl.size()
         << ", top L" << sl.topLevel() << "):\n";
    sl.print();

    cout << "\nsearch(25) = " << (sl.search(25) ? "found" : "missing") << "\n";
    cout << "search(99) = " << (sl.search(99) ? "found" : "missing") << "\n";

    cout << "\nErase 25 -> " << (sl.erase(25) ? "removed" : "not present") << "\n";
    cout << "search(25) after erase = " << (sl.search(25) ? "found" : "missing") << "\n";
    sl.print();
    return 0;
}
