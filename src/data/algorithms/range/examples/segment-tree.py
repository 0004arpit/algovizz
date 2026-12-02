class SegmentTree:
    """Inclusive, zero-based queries. Empty input and invalid bounds are rejected."""

    def __init__(self, values, mode="sum"):
        if not values or mode not in ("sum", "min", "max"):
            raise ValueError("expected values and a sum/min/max mode")
        self.n = len(values)
        self.merge = {"sum": lambda a, b: a + b, "min": min, "max": max}[mode]
        self.identity = {"sum": 0, "min": float("inf"), "max": -float("inf")}[mode]
        self.size = 1 << (self.n - 1).bit_length()
        self.tree = [self.identity] * (2 * self.size)
        self.tree[self.size:self.size + self.n] = values
        for node in range(self.size - 1, 0, -1):
            self.tree[node] = self.merge(self.tree[2 * node], self.tree[2 * node + 1])

    def assign(self, index, value):
        if not 0 <= index < self.n:
            raise IndexError("index outside array")
        node = self.size + index
        self.tree[node] = value
        while node > 1:
            node //= 2
            self.tree[node] = self.merge(self.tree[2 * node], self.tree[2 * node + 1])

    def query(self, left, right):
        if not 0 <= left <= right < self.n:
            raise ValueError("invalid inclusive interval")
        left += self.size
        right += self.size + 1
        result = self.identity
        while left < right:
            if left % 2:
                result = self.merge(result, self.tree[left])
                left += 1
            if right % 2:
                right -= 1
                result = self.merge(result, self.tree[right])
            left //= 2
            right //= 2
        return result


if __name__ == "__main__":
    tree = SegmentTree([2, 1, 4, 3, 5])
    print(tree.query(1, 3))  # 8
    tree.assign(2, 7)
    print(tree.query(1, 3))  # 11
