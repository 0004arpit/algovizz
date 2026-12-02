#include <iostream>
#include <stdexcept>
#include <vector>

using i64 = long long;

class Fenwick {
    int n;
    std::vector<i64> bit;
public:
    explicit Fenwick(const std::vector<i64>& values)
        : n(static_cast<int>(values.size())), bit(n + 1) {
        if (!n) throw std::invalid_argument("empty array");
        for (int i = 1; i <= n; ++i) {
            bit[i] += values[i - 1];
            int parent = i + (i & -i);
            if (parent <= n) bit[parent] += bit[i];
        }
    }

    void add(int i, i64 delta) {
        if (i < 1 || i > n) throw std::out_of_range("expected 1-based index");
        for (; i <= n; i += i & -i) bit[i] += delta;
    }

    i64 prefix(int i) const {
        if (i < 0 || i > n) throw std::out_of_range("prefix endpoint");
        i64 total = 0;
        for (; i > 0; i -= i & -i) total += bit[i];
        return total;
    }

    i64 query(int left, int right) const {
        if (left < 1 || right < left || right > n) throw std::out_of_range("interval");
        return prefix(right) - prefix(left - 1);
    }
};

int main() {
    Fenwick bit({2, 1, 4, 3, 5});
    bit.add(3, 2);
    std::cout << bit.prefix(5) << ' ' << bit.query(3, 4) << '\n';  // 17 9
}
