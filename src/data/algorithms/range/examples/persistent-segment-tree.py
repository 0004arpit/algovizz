from dataclasses import dataclass


@dataclass(frozen=True)
class Node:
    total: int
    left: "Node | None" = None
    right: "Node | None" = None


def branch(left, right):
    return Node(left.total + right.total, left, right)


class VersionedSum:
    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.n = len(values)

        def build(lo, hi):
            if lo == hi:
                return Node(values[lo])
            mid = (lo + hi) // 2
            return branch(build(lo, mid), build(mid + 1, hi))

        self.roots = [build(0, self.n - 1)]

    def assign(self, version, index, value):
        if not 0 <= version < len(self.roots) or not 0 <= index < self.n:
            raise ValueError("invalid version or index")

        def copy(node, lo, hi):
            if lo == hi:
                return Node(value)
            mid = (lo + hi) // 2
            if index <= mid:
                return branch(copy(node.left, lo, mid), node.right)
            return branch(node.left, copy(node.right, mid + 1, hi))

        self.roots.append(copy(self.roots[version], 0, self.n - 1))
        return len(self.roots) - 1

    def query(self, version, left, right):
        if not 0 <= version < len(self.roots) or not 0 <= left <= right < self.n:
            raise ValueError("invalid version or interval")

        def visit(node, lo, hi):
            if hi < left or right < lo:
                return 0
            if left <= lo and hi <= right:
                return node.total
            mid = (lo + hi) // 2
            return visit(node.left, lo, mid) + visit(node.right, mid + 1, hi)

        return visit(self.roots[version], 0, self.n - 1)


if __name__ == "__main__":
    versions = VersionedSum([2, 1, 4, 3])
    v1 = versions.assign(0, 2, 7)
    print(versions.query(0, 1, 3), versions.query(v1, 1, 3))  # 8 11
