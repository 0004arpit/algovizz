#include <iostream>
#include <stdexcept>
#include <vector>

using i64 = long long;

class Differences {
    int n;
    std::vector<i64> diff;
public:
    explicit Differences(const std::vector<i64>& values)
        : n(static_cast<int>(values.size())), diff(n + 1) {
        if (n == 0) throw std::invalid_argument("empty array");
        for (int i = 0; i < n; ++i)
            diff[i] = values[i] - (i ? values[i - 1] : 0);
    }

    void add(int left, int right, i64 delta) {
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
        diff[left] += delta;
        diff[right + 1] -= delta;
    }

    std::vector<i64> values() const {
        std::vector<i64> result(n);
        i64 total = 0;
        for (int i = 0; i < n; ++i) result[i] = total += diff[i];
        return result;
    }
};

class PrefixGrid {
    int rows, cols;
    std::vector<std::vector<i64>> p;
public:
    explicit PrefixGrid(const std::vector<std::vector<i64>>& grid)
        : rows(static_cast<int>(grid.size())), cols(rows ? static_cast<int>(grid[0].size()) : 0),
          p(rows + 1, std::vector<i64>(cols + 1)) {
        if (!rows || !cols) throw std::invalid_argument("empty grid");
        for (int r = 0; r < rows; ++r) {
            if (static_cast<int>(grid[r].size()) != cols) throw std::invalid_argument("ragged grid");
            for (int c = 0; c < cols; ++c)
                p[r + 1][c + 1] = grid[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];
        }
    }

    i64 query(int top, int left, int bottom, int right) const {
        if (top < 0 || bottom < top || bottom >= rows ||
            left < 0 || right < left || right >= cols) throw std::out_of_range("rectangle");
        return p[bottom + 1][right + 1] - p[top][right + 1]
             - p[bottom + 1][left] + p[top][left];
    }
};

int main() {
    Differences changes({2, 1, 4, 3});
    changes.add(1, 3, 2);
    for (i64 value : changes.values()) std::cout << value << ' ';
    std::cout << '\n';  // 2 3 6 5
    PrefixGrid grid({{1, 2, 3}, {4, 5, 6}});
    std::cout << grid.query(0, 1, 1, 2) << '\n';  // 16
}
