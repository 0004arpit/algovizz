class Fenwick:
    """1-based point additions and inclusive prefix/range sums."""

    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.bit = [0, *values]
        for i in range(1, len(self.bit)):
            parent = i + (i & -i)
            if parent < len(self.bit):
                self.bit[parent] += self.bit[i]

    def add(self, index, delta):
        if not 1 <= index < len(self.bit):
            raise IndexError("expected a 1-based index")
        while index < len(self.bit):
            self.bit[index] += delta
            index += index & -index

    def prefix(self, index):
        if not 0 <= index < len(self.bit):
            raise IndexError("prefix endpoint outside array")
        total = 0
        while index:
            total += self.bit[index]
            index -= index & -index
        return total

    def query(self, left, right):
        if not 1 <= left <= right < len(self.bit):
            raise ValueError("invalid 1-based interval")
        return self.prefix(right) - self.prefix(left - 1)


if __name__ == "__main__":
    bit = Fenwick([2, 1, 4, 3, 5])
    bit.add(3, 2)
    print(bit.prefix(5), bit.query(3, 4))  # 17 9
