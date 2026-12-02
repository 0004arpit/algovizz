#include <iostream>
#include <stdexcept>
#include <vector>

using i64 = long long;

class VersionedSum {
    struct Node { i64 total; int left, right; };
    int n;
    std::vector<Node> arena;
    std::vector<int> roots;

    int save(Node node) {
        arena.push_back(node);
        return static_cast<int>(arena.size()) - 1;
    }
    int branch(int a, int b) { return save({arena[a].total + arena[b].total, a, b}); }

    int build(int lo, int hi, const std::vector<i64>& values) {
        if (lo == hi) return save({values[lo], -1, -1});
        int mid = lo + (hi - lo) / 2;
        int a = build(lo, mid, values);
        int b = build(mid + 1, hi, values);
        return branch(a, b);
    }

    int copy_path(int root, int lo, int hi, int index, i64 value) {
        if (lo == hi) return save({value, -1, -1});
        int mid = lo + (hi - lo) / 2;
        Node old = arena[root];  // Inserting into the arena may reallocate it.
        if (index <= mid) return branch(copy_path(old.left, lo, mid, index, value), old.right);
        return branch(old.left, copy_path(old.right, mid + 1, hi, index, value));
    }

    i64 sum(int root, int lo, int hi, int left, int right) const {
        if (hi < left || right < lo) return 0;
        if (left <= lo && hi <= right) return arena[root].total;
        int mid = lo + (hi - lo) / 2;
        return sum(arena[root].left, lo, mid, left, right) +
               sum(arena[root].right, mid + 1, hi, left, right);
    }

public:
    explicit VersionedSum(const std::vector<i64>& values) : n(static_cast<int>(values.size())) {
        if (n == 0) throw std::invalid_argument("empty array");
        roots.push_back(build(0, n - 1, values));
    }
    int assign(int version, int index, i64 value) {
        if (index < 0 || index >= n) throw std::out_of_range("index");
        roots.push_back(copy_path(roots.at(version), 0, n - 1, index, value));
        return static_cast<int>(roots.size()) - 1;
    }
    i64 query(int version, int left, int right) const {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        return sum(roots.at(version), 0, n - 1, left, right);
    }
};

int main() {
    VersionedSum tree({2, 1, 4, 3});
    int v1 = tree.assign(0, 2, 7);
    std::cout << tree.query(0, 1, 3) << ' ' << tree.query(v1, 1, 3) << '\n';  // 8 11
}
