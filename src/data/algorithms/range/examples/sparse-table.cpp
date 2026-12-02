#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <vector>

using i64 = long long;

enum class Mode { Min, Max, Gcd };

class SparseTable {
    Mode mode;
    int n;
    std::vector<int> log2_floor;
    std::vector<std::vector<i64>> table;

    i64 merge(i64 a, i64 b) const {
        if (mode == Mode::Min) return std::min(a, b);
        if (mode == Mode::Max) return std::max(a, b);
        return std::gcd(a, b);
    }
public:
    SparseTable(const std::vector<i64>& values, Mode operation)
        : mode(operation), n(static_cast<int>(values.size())), log2_floor(n + 1) {
        if (n == 0) throw std::invalid_argument("empty array");
        table.push_back(values);
        if (mode == Mode::Gcd)
            for (auto& value : table[0]) value = std::abs(value);
        for (int i = 2; i <= n; ++i) log2_floor[i] = 1 + log2_floor[i / 2];
        for (int level = 1; level <= log2_floor[n]; ++level) {
            int half = 1 << (level - 1);
            table.emplace_back(n - 2 * half + 1);
            for (int i = 0; i + 2 * half <= n; ++i)
                table[level][i] = merge(table[level - 1][i], table[level - 1][i + half]);
        }
    }

    i64 query(int left, int right) const {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        int k = log2_floor[right - left + 1];
        return merge(table[k][left], table[k][right - (1 << k) + 1]);
    }
};

int main() {
    SparseTable table({6, 8, 3, 9, 2}, Mode::Min);
    std::cout << table.query(1, 3) << '\n';  // 3
}
