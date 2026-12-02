#include <algorithm>
#include <iostream>
#include <iterator>
#include <stdexcept>
#include <vector>

using i64 = long long;

class MergeSortTree {
    int n, size = 1;
    std::vector<std::vector<i64>> tree;

    int count(int node, i64 k) const {
        const auto& sorted = tree[node];
        return static_cast<int>(std::upper_bound(sorted.begin(), sorted.end(), k) - sorted.begin());
    }

public:
    explicit MergeSortTree(const std::vector<i64>& a) : n(static_cast<int>(a.size())) {
        if (!n) throw std::invalid_argument("empty array");
        while (size < n) size *= 2;
        tree.resize(2 * size);
        for (int i = 0; i < n; ++i) tree[size + i].push_back(a[i]);
        for (int p = size - 1; p > 0; --p) {
            const auto& left = tree[2 * p];
            const auto& right = tree[2 * p + 1];
            tree[p].reserve(left.size() + right.size());
            std::merge(left.begin(), left.end(), right.begin(), right.end(), std::back_inserter(tree[p]));
        }
    }

    int count_le(int left, int right, i64 k) const {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        int result = 0;
        for (left += size, right += size + 1; left < right; left /= 2, right /= 2) {
            if (left % 2) result += count(left++, k);
            if (right % 2) result += count(--right, k);
        }
        return result;
    }
};

int main() {
    MergeSortTree tree({6, 2, 2, 8, 3});
    std::cout << tree.count_le(1, 4, 3) << '\n';  // 3
}
