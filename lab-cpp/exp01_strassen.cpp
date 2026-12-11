// ============================================================================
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
        cout << "\n";
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    Matrix A = {{1, 2}, {3, 4}};
    Matrix B = {{5, 6}, {7, 8}};

    cout << "A =\n"; printMatrix(A);
    cout << "B =\n"; printMatrix(B);

    Matrix S = strassen(A, B);
    Matrix C = conventional(A, B);

    cout << "Strassen product:\n";     printMatrix(S);
    cout << "Conventional product:\n"; printMatrix(C);
    cout << "Match: " << (S == C ? "YES" : "NO") << "\n";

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
    cout << "\nn=128  conventional: " << ms(t0, t1) << " ms"
         << "   strassen: " << ms(t1, t2) << " ms"
         << "   match: " << (R1 == R2 ? "YES" : "NO") << "\n";
    return 0;
}
