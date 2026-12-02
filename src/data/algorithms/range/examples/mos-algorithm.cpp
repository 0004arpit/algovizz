#include <algorithm>
#include <cmath>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <unordered_map>
#include <utility>
#include <vector>

using i64 = long long;

std::vector<int> distinct_queries(const std::vector<i64>& values,
                                  const std::vector<std::pair<int, int>>& queries) {
    int n = static_cast<int>(values.size());
    for (auto [left, right] : queries)
        if (left < 0 || right < left || right >= n) throw std::out_of_range("interval");
    int width = std::max(1, static_cast<int>(std::sqrt(n)));
    std::vector<int> order(queries.size()), answers(queries.size());
    std::iota(order.begin(), order.end(), 0);
    std::sort(order.begin(), order.end(), [&](int a, int b) {
        return std::make_pair(queries[a].first / width, queries[a].second)
             < std::make_pair(queries[b].first / width, queries[b].second);
    });

    std::unordered_map<i64, int> counts;
    auto add = [&](int i) { ++counts[values[i]]; };
    auto remove = [&](int i) {
        auto pos = counts.find(values[i]);
        if (--pos->second == 0) counts.erase(pos);
    };
    int start = 0, end = -1;
    for (int index : order) {
        auto [left, right] = queries[index];
        while (start > left) add(--start);
        while (end < right) add(++end);
        while (start < left) remove(start++);
        while (end > right) remove(end--);
        answers[index] = static_cast<int>(counts.size());
    }
    return answers;
}

int main() {
    auto answers = distinct_queries({2, 1, 2, 3, 1}, {{2, 4}, {0, 2}, {1, 3}});
    for (int value : answers) std::cout << value << ' ';  // 3 2 3
    std::cout << '\n';
}
