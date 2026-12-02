from math import gcd


class SparseTable:
    def __init__(self, values, mode="min"):
        if not values or mode not in ("min", "max", "gcd"):
            raise ValueError("expected values and an idempotent operation")
        self.merge = {"min": min, "max": max, "gcd": gcd}[mode]
        self.rows = [[abs(x) if mode == "gcd" else x for x in values]]
        half = 1
        while 2 * half <= len(values):
            previous = self.rows[-1]
            self.rows.append([self.merge(previous[i], previous[i + half])
                              for i in range(len(values) - 2 * half + 1)])
            half *= 2

    def query(self, left, right):
        if not 0 <= left <= right < len(self.rows[0]):
            raise ValueError("invalid interval")
        level = (right - left + 1).bit_length() - 1
        width = 1 << level
        return self.merge(self.rows[level][left], self.rows[level][right - width + 1])


if __name__ == "__main__":
    table = SparseTable([6, 8, 3, 9, 2])
    print(table.query(1, 3))  # 3
