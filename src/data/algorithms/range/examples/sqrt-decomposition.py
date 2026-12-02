from math import isqrt


class Blocks:
    def __init__(self, values):
        if not values:
            raise ValueError("empty array")
        self.raw = list(values)
        self.width = isqrt(len(values) - 1) + 1
        count = (len(values) + self.width - 1) // self.width
        self.sums = [0] * count
        self.lazy = [0] * count
        for index, value in enumerate(values):
            self.sums[index // self.width] += value

    def add_block(self, block, delta):
        if not 0 <= block < len(self.sums):
            raise IndexError("invalid block")
        length = min(self.width, len(self.raw) - block * self.width)
        self.lazy[block] += delta
        self.sums[block] += delta * length

    def assign(self, index, value):
        if not 0 <= index < len(self.raw):
            raise IndexError("invalid index")
        block = index // self.width
        old = self.raw[index] + self.lazy[block]
        self.raw[index] = value - self.lazy[block]
        self.sums[block] += value - old

    def query(self, left, right):
        if not 0 <= left <= right < len(self.raw):
            raise ValueError("invalid interval")
        total = 0
        while left <= right:
            block = left // self.width
            end = min((block + 1) * self.width, len(self.raw)) - 1
            if left % self.width == 0 and end <= right:
                total += self.sums[block]
                left = end + 1
            else:
                total += self.raw[left] + self.lazy[block]
                left += 1
        return total


if __name__ == "__main__":
    blocks = Blocks([2, 1, 4, 3, 5, 2, 1])
    blocks.add_block(1, 2)
    blocks.assign(4, 6)
    print(blocks.query(1, 6))  # 21
