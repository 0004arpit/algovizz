#include <algorithm>
#include <cmath>
#include <iostream>
#include <stdexcept>
#include <vector>

using i64 = long long;

class Blocks {
    int n, width;
    std::vector<i64> raw, sums, lazy;
public:
    explicit Blocks(const std::vector<i64>& values)
        : n(static_cast<int>(values.size())), width(static_cast<int>(std::ceil(std::sqrt(n)))),
          raw(values) {
        if (n == 0) throw std::invalid_argument("empty array");
        sums.resize((n + width - 1) / width);
        lazy.resize(sums.size());
        for (int i = 0; i < n; ++i) sums[i / width] += raw[i];
    }

    void add_block(int block, i64 delta) {
        if (block < 0 || block >= static_cast<int>(sums.size())) throw std::out_of_range("block");
        int length = std::min(width, n - block * width);
        lazy[block] += delta;
        sums[block] += delta * length;
    }

    void assign(int index, i64 value) {
        if (index < 0 || index >= n) throw std::out_of_range("index");
        int b = index / width;
        sums[b] += value - (raw[index] + lazy[b]);
        raw[index] = value - lazy[b];
    }

    i64 query(int left, int right) const {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        i64 total = 0;
        while (left <= right) {
            int b = left / width;
            int end = std::min(n, (b + 1) * width) - 1;
            if (left % width == 0 && end <= right) {
                total += sums[b];
                left = end + 1;
            } else {
                total += raw[left++] + lazy[b];
            }
        }
        return total;
    }
};

int main() {
    Blocks blocks({2, 1, 4, 3, 5, 2, 1});
    blocks.add_block(1, 2);
    blocks.assign(4, 6);
    std::cout << blocks.query(1, 6) << '\n';  // 21
}
