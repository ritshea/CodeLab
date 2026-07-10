# Breadth-First Search (BFS) in state space
def bfs_search(graph, start, goal):
    visited = set()
    queue = [[start]]
    while queue:
        path = queue.pop(0)
        node = path[-1]
        if node == goal: return path
        if node not in visited:
            for neighbor in graph.get(node, []):
                new_path = list(path) + [neighbor]
                queue.append(new_path)
            visited.add(node)
    return None