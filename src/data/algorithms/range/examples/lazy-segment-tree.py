class LazySum:
    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.n = len(values)
        self.total = [0] * (4 * self.n)
        self.pending_set = [None] * (4 * self.n)
        self.pending_add = [0] * (4 * self.n)

        def build(node, lo, hi):
            if lo == hi:
                self.total[node] = values[lo]
                return
            mid = (lo + hi) // 2
            build(2 * node, lo, mid)
            build(2 * node + 1, mid + 1, hi)
            self.total[node] = self.total[2 * node] + self.total[2 * node + 1]

        build(1, 0, self.n - 1)

    def _apply(self, node, length, assignment, delta):
        if assignment is not None:
            self.total[node] = length * assignment
            self.pending_set[node] = assignment
            self.pending_add[node] = 0
        self.total[node] += length * delta
        self.pending_add[node] += delta

    def _visit(self, node, lo, hi, left, right, op, value):
        if hi < left or right < lo:
            return 0
        if left <= lo and hi <= right:
            if op == "set":
                self._apply(node, hi - lo + 1, value, 0)
            elif op == "add":
                self._apply(node, hi - lo + 1, None, value)
            return self.total[node]

        mid = (lo + hi) // 2
        assignment, delta = self.pending_set[node], self.pending_add[node]
        self._apply(2 * node, mid - lo + 1, assignment, delta)
        self._apply(2 * node + 1, hi - mid, assignment, delta)
        self.pending_set[node], self.pending_add[node] = None, 0
        a = self._visit(2 * node, lo, mid, left, right, op, value)
        b = self._visit(2 * node + 1, mid + 1, hi, left, right, op, value)
        self.total[node] = self.total[2 * node] + self.total[2 * node + 1]
        return a + b

    def run(self, op, left, right, value=0):
        if op not in ("sum", "set", "add") or not 0 <= left <= right < self.n:
            raise ValueError("invalid operation or interval")
        return self._visit(1, 0, self.n - 1, left, right, op, value)


if __name__ == "__main__":
    tree = LazySum([2, 1, 4, 3])
    tree.run("set", 0, 3, 5)
    tree.run("add", 1, 2, 3)
    print(tree.run("sum", 0, 2))  # 21
