#include <iostream>
#include <optional>
#include <stdexcept>
#include <vector>

using i64 = long long;

enum class Op { Sum, Assign, Add };

class LazySum {
    struct Node {
        i64 sum = 0;
        std::optional<i64> set;
        i64 add = 0;
    };
    int n;
    std::vector<Node> tree;

    void pull(int p) { tree[p].sum = tree[2 * p].sum + tree[2 * p + 1].sum; }

    void build(int p, int lo, int hi, const std::vector<i64>& a) {
        if (lo == hi) { tree[p].sum = a[lo]; return; }
        int mid = lo + (hi - lo) / 2;
        build(2 * p, lo, mid, a);
        build(2 * p + 1, mid + 1, hi, a);
        pull(p);
    }

    void apply(int p, i64 length, std::optional<i64> set, i64 add) {
        if (set) {
            tree[p].sum = length * *set;
            tree[p].set = set;
            tree[p].add = 0;
        }
        tree[p].sum += length * add;
        tree[p].add += add;
    }

    i64 visit(int p, int lo, int hi, int left, int right, Op op, i64 value) {
        if (hi < left || right < lo) return 0;
        if (left <= lo && hi <= right) {
            if (op == Op::Assign) apply(p, hi - lo + 1, value, 0);
            if (op == Op::Add) apply(p, hi - lo + 1, std::nullopt, value);
            return tree[p].sum;
        }
        int mid = lo + (hi - lo) / 2;
        apply(2 * p, mid - lo + 1, tree[p].set, tree[p].add);
        apply(2 * p + 1, hi - mid, tree[p].set, tree[p].add);
        tree[p].set.reset();
        tree[p].add = 0;
        i64 a = visit(2 * p, lo, mid, left, right, op, value);
        i64 b = visit(2 * p + 1, mid + 1, hi, left, right, op, value);
        pull(p);
        return a + b;
    }

public:
    explicit LazySum(const std::vector<i64>& values)
        : n(static_cast<int>(values.size())), tree(4 * values.size()) {
        if (n == 0) throw std::invalid_argument("empty array");
        build(1, 0, n - 1, values);
    }

    i64 run(Op op, int left, int right, i64 value = 0) {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        return visit(1, 0, n - 1, left, right, op, value);
    }
};

int main() {
    LazySum tree({2, 1, 4, 3});
    tree.run(Op::Assign, 0, 3, 5);
    tree.run(Op::Add, 1, 2, 3);
    std::cout << tree.run(Op::Sum, 0, 2) << '\n';  // 21
}
