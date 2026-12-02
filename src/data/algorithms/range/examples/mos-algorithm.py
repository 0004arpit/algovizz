from math import isqrt


def distinct_queries(values, queries):
    n = len(values)
    if any(not 0 <= left <= right < n for left, right in queries):
        raise ValueError("invalid interval")
    width = max(1, isqrt(n))
    order = sorted(range(len(queries)),
                   key=lambda i: (queries[i][0] // width, queries[i][1]))
    answers = [0] * len(queries)
    counts = {}
    start, end = 0, -1

    def add(index):
        value = values[index]
        counts[value] = counts.get(value, 0) + 1

    def remove(index):
        value = values[index]
        counts[value] -= 1
        if counts[value] == 0:
            del counts[value]

    for index in order:
        left, right = queries[index]
        while start > left:
            start -= 1
            add(start)
        while end < right:
            end += 1
            add(end)
        while start < left:
            remove(start)
            start += 1
        while end > right:
            remove(end)
            end -= 1
        answers[index] = len(counts)
    return answers


if __name__ == "__main__":
    print(distinct_queries([2, 1, 2, 3, 1], [(2, 4), (0, 2), (1, 3)]))  # [3, 2, 3]
