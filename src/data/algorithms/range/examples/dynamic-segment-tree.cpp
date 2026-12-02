#include <iostream>
#include <memory>
#include <stdexcept>
#include <vector>

using i64 = long long;

class SparseSum {
    struct Node { i64 sum = 0; std::unique_ptr<Node> left, right; };
    int lower, upper;
    Node root;

    static void update(Node& node, int lo, int hi, int index, i64 value) {
        if (lo == hi) { node.sum = value; return; }
        int mid = lo + (static_cast<i64>(hi) - lo) / 2;
        auto& child = index <= mid ? node.left : node.right;
        if (!child) child = std::make_unique<Node>();
        if (index <= mid) update(*child, lo, mid, index, value);
        else update(*child, mid + 1, hi, index, value);
        node.sum = (node.left ? node.left->sum : 0) + (node.right ? node.right->sum : 0);
    }

    static i64 visit(const Node* node, int lo, int hi, int left, int right) {
        if (!node || hi < left || right < lo) return 0;
        if (left <= lo && hi <= right) return node->sum;
        int mid = lo + (static_cast<i64>(hi) - lo) / 2;
        return visit(node->left.get(), lo, mid, left, right) +
               visit(node->right.get(), mid + 1, hi, left, right);
    }

public:
    SparseSum(int lo = 0, int hi = 1000000000) : lower(lo), upper(hi) {
        if (lo > hi) throw std::invalid_argument("empty domain");
    }
    void assign(int index, i64 value) {
        if (index < lower || index > upper) throw std::out_of_range("index");
        update(root, lower, upper, index, value);
    }
    i64 query(int left, int right) const {
        if (left < lower || right < left || right > upper) throw std::out_of_range("interval");
        return visit(&root, lower, upper, left, right);
    }
};

int main() {
    SparseSum tree;
    tree.assign(9, 6);
    tree.assign(1000000000, 4);
    std::cout << tree.query(8, 10) << ' ' << tree.query(10, 1000000000) << '\n';  // 6 4
}
