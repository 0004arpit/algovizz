from bisect import bisect_right
from heapq import merge


class MergeSortTree:
    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.n = len(values)
        self.size = 1 << (self.n - 1).bit_length()
        self.tree = [[] for _ in range(2 * self.size)]
        for i, value in enumerate(values):
            self.tree[self.size + i] = [value]
        for node in range(self.size - 1, 0, -1):
            self.tree[node] = list(merge(self.tree[2 * node], self.tree[2 * node + 1]))

    def count_le(self, left, right, threshold):
        if not 0 <= left <= right < self.n:
            raise ValueError("invalid interval")
        left += self.size
        right += self.size + 1
        count = 0
        while left < right:
            if left % 2:
                count += bisect_right(self.tree[left], threshold)
                left += 1
            if right % 2:
                right -= 1
                count += bisect_right(self.tree[right], threshold)
            left //= 2
            right //= 2
        return count


if __name__ == "__main__":
    tree = MergeSortTree([6, 2, 2, 8, 3])
    print(tree.count_le(1, 4, 3))  # 3
