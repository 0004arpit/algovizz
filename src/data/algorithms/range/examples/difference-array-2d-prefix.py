class Differences:
    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.n = len(values)
        self.diff = [values[0]] + [values[i] - values[i - 1] for i in range(1, self.n)] + [0]

    def add(self, left, right, delta):
        if not 0 <= left <= right < self.n:
            raise ValueError("invalid interval")
        self.diff[left] += delta
        self.diff[right + 1] -= delta

    def values(self):
        total, result = 0, []
        for delta in self.diff[:-1]:
            total += delta
            result.append(total)
        return result


class PrefixGrid:
    def __init__(self, grid):
        if not grid or not grid[0] or any(len(row) != len(grid[0]) for row in grid):
            raise ValueError("expected a nonempty rectangular grid")
        self.rows, self.cols = len(grid), len(grid[0])
        self.p = [[0] * (self.cols + 1) for _ in range(self.rows + 1)]
        for r, row in enumerate(grid, start=1):
            for c, value in enumerate(row, start=1):
                self.p[r][c] = (value + self.p[r - 1][c] + self.p[r][c - 1]
                                - self.p[r - 1][c - 1])

    def query(self, top, left, bottom, right):
        if not 0 <= top <= bottom < self.rows or not 0 <= left <= right < self.cols:
            raise ValueError("invalid rectangle")
        p = self.p
        return (p[bottom + 1][right + 1] - p[top][right + 1]
                - p[bottom + 1][left] + p[top][left])


if __name__ == "__main__":
    changes = Differences([2, 1, 4, 3])
    changes.add(1, 3, 2)
    print(changes.values())  # [2, 3, 6, 5]
    grid = PrefixGrid([[1, 2, 3], [4, 5, 6]])
    print(grid.query(0, 1, 1, 2))  # 16
