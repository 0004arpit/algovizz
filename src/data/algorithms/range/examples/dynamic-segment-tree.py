class Node:
    def __init__(self):
        self.total = 0
        self.left = self.right = None


class SparseSum:
    def __init__(self, lower=0, upper=10**9):
        if lower > upper:
            raise ValueError("empty domain")
        self.lower, self.upper = lower, upper
        self.root = Node()

    def assign(self, index, value):
        if not self.lower <= index <= self.upper:
            raise IndexError("index outside domain")

        def update(node, lo, hi):
            if lo == hi:
                node.total = value
                return
            mid = (lo + hi) // 2
            if index <= mid:
                if node.left is None:
                    node.left = Node()
                update(node.left, lo, mid)
            else:
                if node.right is None:
                    node.right = Node()
                update(node.right, mid + 1, hi)
            node.total = sum(child.total for child in (node.left, node.right) if child)

        update(self.root, self.lower, self.upper)

    def query(self, left, right):
        if not self.lower <= left <= right <= self.upper:
            raise ValueError("invalid interval")

        def visit(node, lo, hi):
            if node is None or hi < left or right < lo:
                return 0
            if left <= lo and hi <= right:
                return node.total
            mid = (lo + hi) // 2
            return visit(node.left, lo, mid) + visit(node.right, mid + 1, hi)

        return visit(self.root, self.lower, self.upper)


if __name__ == "__main__":
    tree = SparseSum()
    tree.assign(9, 6)
    tree.assign(10**9, 4)
    print(tree.query(8, 10), tree.query(10, 10**9))  # 6 4
