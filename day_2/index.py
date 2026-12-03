from collections import Counter

sequence = "roygbv"

edge = 6


def process(collection: list[str]):
    distance = 0
    pointer = 0

    for char in collection:
        target = sequence.index(char)
        step = (target - pointer) % edge
        if step == 0:
            step = edge
        distance += step
        pointer = target

    return distance


def swapper(collection: list[str]) -> list[str]:
    counts = Counter(collection)
    order = []
    position = 0

    for _ in range(len(collection)):
        for d in range(edge, 0, -1):
            index = (position + d) % edge
            char = sequence[index]
            if counts[char] > 0:
                counts[char] -= 1
                order.append(char)
                position = index
                break
    return order


with open("input.txt", "r") as file:
    content = file.read().strip()
    collection = list(content)

    original_distance = process(collection)
    long_distance = process(swapper(collection))

    print(original_distance, long_distance)
