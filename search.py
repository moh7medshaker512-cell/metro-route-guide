from collections import deque
from heapq import heappop, heappush
from itertools import count

def make_path(parent, goal):
    path = []
    while goal is not None:
        path.append(goal)
        goal = parent[goal]
    return list(reversed(path))

def bfs(graph, start, goal):
    queue, parent, visited = deque([start]), {start: None}, []
    while queue:
        current = queue.popleft()
        visited.append(current)
        if current == goal:
            path = make_path(parent, goal)
            return path, sum(graph[a][b] for a, b in zip(path, path[1:])), visited
        for neighbor in graph[current]:
            if neighbor not in parent:
                parent[neighbor] = current
                queue.append(neighbor)
    return None

def ucs(graph, start, goal):
    order = count()
    open_list = [(0, next(order), start)]
    parent, best, visited = {start: None}, {start: 0}, []
    while open_list:
        cost, _, current = heappop(open_list)
        if cost != best[current]:
            continue
        visited.append(current)
        if current == goal:
            return make_path(parent, goal), cost, visited
        for neighbor, weight in graph[current].items():
            new_cost = cost + weight
            if new_cost < best.get(neighbor, float("inf")):
                best[neighbor], parent[neighbor] = new_cost, current
                heappush(open_list, (new_cost, next(order), neighbor))
    return None