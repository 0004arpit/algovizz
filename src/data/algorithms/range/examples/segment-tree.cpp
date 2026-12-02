#include <algorithm>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <vector>

using i64 = long long;

enum class Mode { Sum, Min, Max };

class SegmentTree {
    int n, size = 1;
    Mode mode;
    std::vector<i64> tree;

    i64 identity() const {
        if (mode == Mode::Min) return std::numeric_limits<i64>::max();
        if (mode == Mode::Max) return std::numeric_limits<i64>::lowest();
        return 0;
    }

    i64 merge(i64 a, i64 b) const {
        if (mode == Mode::Min) return std::min(a, b);
        if (mode == Mode::Max) return std::max(a, b);
        return a + b;
    }

public:
    SegmentTree(const std::vector<i64>& values, Mode operation)
        : n(static_cast<int>(values.size())), mode(operation) {
        if (n == 0) throw std::invalid_argument("empty array");
        while (size < n) size *= 2;
        tree.assign(2 * size, identity());
        std::copy(values.begin(), values.end(), tree.begin() + size);
        for (int p = size - 1; p > 0; --p)
            tree[p] = merge(tree[2 * p], tree[2 * p + 1]);
    }

    void assign(int i, i64 value) {
        if (i < 0 || i >= n) throw std::out_of_range("index");
        int p = size + i;
        tree[p] = value;
        while (p > 1) {
            p /= 2;
            tree[p] = merge(tree[2 * p], tree[2 * p + 1]);
        }
    }

    i64 query(int left, int right) const {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        i64 result = identity();
        for (left += size, right += size + 1; left < right; left /= 2, right /= 2) {
            if (left % 2) result = merge(result, tree[left++]);
            if (right % 2) result = merge(result, tree[--right]);
        }
        return result;
    }
};

int main() {
    SegmentTree tree({2, 1, 4, 3, 5}, Mode::Sum);
    std::cout << tree.query(1, 3) << '\n';  // 8
    tree.assign(2, 7);
    std::cout << tree.query(1, 3) << '\n';  // 11
}
