import os
import re

files = ["Arrays.tsx", "Sorting.tsx", "Graphs.tsx", "Trees.tsx", "Strings.tsx", "DynamicProgramming.tsx"]

complexities = {
    # Arrays
    "Prefix Sum": ("O(N)", "O(N)"),
    "Moore's Voting Algorithm": ("O(N)", "O(1)"),
    "Kadane's Algorithm": ("O(N)", "O(1)"),
    "Sweep Line Algorithm": ("O(N log N)", "O(N)"),
    
    # Sorting
    "Bubble Sort": ("O(N²)", "O(1)"),
    "Selection Sort": ("O(N²)", "O(1)"),
    "Insertion Sort": ("O(N²)", "O(1)"),
    "Merge Sort": ("O(N log N)", "O(N)"),
    "Quick Sort": ("O(N log N)", "O(log N)"),
    "Heap Sort": ("O(N log N)", "O(1)"),
    
    # Graphs
    "Breadth First Search (BFS)": ("O(V + E)", "O(V)"),
    "Depth First Search (DFS)": ("O(V + E)", "O(V)"),
    "Dijkstra's Algorithm": ("O((V+E) log V)", "O(V)"),
    "Bellman-Ford Algorithm": ("O(V × E)", "O(V)"),
    "Floyd-Warshall Algorithm": ("O(V³)", "O(V²)"),
    "Kruskal's Algorithm": ("O(E log E)", "O(V)"),
    "Prim's Algorithm": ("O((V+E) log V)", "O(V)"),
    "Kahn's Algorithm (Topological Sort)": ("O(V + E)", "O(V)"),
    "DFS Topological Sort": ("O(V + E)", "O(V)"),
    "Disjoint Set Union (DSU)": ("O(α(V))", "O(V)"),
    "Kosaraju's Algorithm (SCC)": ("O(V + E)", "O(V)"),
    "Tarjan's Algorithm (SCC)": ("O(V + E)", "O(V)"),
    "DAG Traversal": ("O(V + E)", "O(V)"),
    
    # Trees
    "Tree DFS": ("O(N)", "O(H)"),
    "Tree BFS": ("O(N)", "O(N)"),
    "Binary Search Tree": ("O(H)", "O(H)"),
    "Lowest Common Ancestor": ("O(H)", "O(1)"),
    "Morris Traversal": ("O(N)", "O(1)"),
    
    # Strings
    "KMP Algorithm": ("O(N + M)", "O(M)"),
    "Z Algorithm": ("O(N + M)", "O(N + M)"),
    "Rabin-Karp Algorithm": ("O(N + M)", "O(1)"),
    "Rolling Hash": ("O(N)", "O(N)"),
    "Trie Algorithm": ("O(L)", "O(N × L)"),
    "Manacher's Algorithm": ("O(N)", "O(N)"),
    "Booth's Algorithm": ("O(N)", "O(N)"),
    "Huffman Coding": ("O(N log N)", "O(N)"),
    
    # Dynamic Programming
    "Introduction to DP": ("O(N)", "O(N)"),
    "1D DP": ("O(N)", "O(N)"),
    "2D DP": ("O(N × M)", "O(N × M)"),
    "Grid DP": ("O(N × M)", "O(N × M)"),
    "String DP": ("O(N × M)", "O(N × M)"),
    "Subsequence DP": ("O(N²)", "O(N)"),
    "Knapsack DP": ("O(N × W)", "O(N × W)"),
    "Interval DP": ("O(N³)", "O(N²)"),
    "Tree DP": ("O(N)", "O(N)"),
    "Digit DP": ("O(D × S)", "O(D × S)"),
    "Bitmask DP": ("O(N² × 2^N)", "O(N × 2^N)"),
}

for file_name in files:
    path = os.path.join("src/pages", file_name)
    if not os.path.exists(path): continue
    
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Find all algorithms definitions
    matches = re.finditer(r'title:\s*"(.*?)".*?description:\s*"(.*?)".*?to:\s*"(.*?)".*?icon:\s*".*?"', content, re.DOTALL)
    
    for m in matches:
        title = m.group(1)
        description = m.group(2)
        to = m.group(3)
        
        tc, sc = complexities.get(title, ("O(?)", "O(?)"))
        
        replacement = f'''title: "{title}",
    description: "{description}",
    to: "{to}",
    timeComplexity: "{tc}",
    spaceComplexity: "{sc}"'''
        content = content.replace(m.group(0), replacement)
    
    # Now replace the render loop
    old_render = """<Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-card-header">
            <div className="algo-icon">{algo.icon}</div>
            <h3>{algo.title}</h3>
          </div>
        </Link>"""
        
    new_render = """<Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-card-content">
            <h3>{algo.title}</h3>
            <p>{algo.description}</p>
            <div className="algo-complexity-tags">
              <span className="complexity-tag">
                <span className="complexity-label">Time:</span> {algo.timeComplexity}
              </span>
              <span className="complexity-tag">
                <span className="complexity-label">Space:</span> {algo.spaceComplexity}
              </span>
            </div>
          </div>
        </Link>"""
    
    content = content.replace(old_render, new_render)
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Updated {file_name}")
