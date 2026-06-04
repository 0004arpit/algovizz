import json

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

for cat in data:
    if cat['category'] != "Graphs":
        continue
        
    for algo in cat['algorithms']:
        cpp_code = ""
        test_cases = []
        
        if algo['id'] == "bellman-ford":
            cpp_code = """vector<int> bellmanFord(int V, int S, vector<vector<int>>& edges) {
    vector<int> dist(V, 1e8);
    dist[S] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (auto& it : edges) {
            int u = it[0];
            int v = it[1];
            int wt = it[2];
            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                dist[v] = dist[u] + wt;
            }
        }
    }
    for (auto& it : edges) {
        int u = it[0], v = it[1], wt = it[2];
        if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
            return {-1}; // Negative cycle
        }
    }
    return dist;
}

int main() {
    int V, E, S;
    if (cin >> V >> E >> S) {
        vector<vector<int>> edges(E, vector<int>(3));
        for(int i=0; i<E; i++) cin >> edges[i][0] >> edges[i][1] >> edges[i][2];
        vector<int> res = bellmanFord(V, S, edges);
        if(res.size() == 1 && res[0] == -1) cout << "Negative Cycle" << endl;
        else {
            for(int i=0; i<V; i++) cout << res[i] << (i==V-1?"":" ");
            cout << endl;
        }
    }
    return 0;
}"""
            test_cases = [
                {"input": "5 8 0\n0 1 -1\n0 2 4\n1 2 3\n1 3 2\n1 4 2\n3 2 5\n3 1 1\n4 3 -3", "expectedOutput": "0 -1 2 -2 1"},
                {"input": "3 3 0\n0 1 -5\n1 2 -6\n2 0 -9", "expectedOutput": "Negative Cycle"}
            ]

        elif algo['id'] == "bfs":
            cpp_code = """vector<int> bfsOfGraph(int V, vector<int> adj[]) {
    vector<int> bfs;
    vector<int> vis(V, 0);
    queue<int> q;
    q.push(0);
    vis[0] = 1;
    while (!q.empty()) {
        int node = q.front();
        q.pop();
        bfs.push_back(node);
        for (auto it : adj[node]) {
            if (!vis[it]) {
                q.push(it);
                vis[it] = 1;
            }
        }
    }
    return bfs;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<int> adj[V];
        for(int i=0; i<E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
            adj[v].push_back(u); // Undirected
        }
        for(int i=0; i<V; i++) sort(adj[i].begin(), adj[i].end());
        vector<int> res = bfsOfGraph(V, adj);
        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "5 4\n0 1\n0 2\n0 3\n2 4", "expectedOutput": "0 1 2 3 4"}
            ]
            
        elif algo['id'] == "dag-traversal": # DAG Shortest Path
            cpp_code = """void topoSort(int node, vector<pair<int, int>> adj[], vector<int>& vis, stack<int>& st) {
    vis[node] = 1;
    for (auto it : adj[node]) {
        int v = it.first;
        if (!vis[v]) {
            topoSort(v, adj, vis, st);
        }
    }
    st.push(node);
}

vector<int> shortestPath(int N, int M, vector<vector<int>>& edges) {
    vector<pair<int, int>> adj[N];
    for (int i = 0; i < M; i++) {
        int u = edges[i][0], v = edges[i][1], wt = edges[i][2];
        adj[u].push_back({v, wt});
    }
    vector<int> vis(N, 0);
    stack<int> st;
    for (int i = 0; i < N; i++) {
        if (!vis[i]) {
            topoSort(i, adj, vis, st);
        }
    }
    vector<int> dist(N, 1e9);
    dist[0] = 0;
    while (!st.empty()) {
        int node = st.top();
        st.pop();
        if (dist[node] != 1e9) {
            for (auto it : adj[node]) {
                int v = it.first;
                int wt = it.second;
                if (dist[node] + wt < dist[v]) {
                    dist[v] = dist[node] + wt;
                }
            }
        }
    }
    for (int i = 0; i < N; i++) {
        if (dist[i] == 1e9) dist[i] = -1;
    }
    return dist;
}

int main() {
    int N, M;
    if (cin >> N >> M) {
        vector<vector<int>> edges(M, vector<int>(3));
        for(int i=0; i<M; i++) cin >> edges[i][0] >> edges[i][1] >> edges[i][2];
        vector<int> res = shortestPath(N, M, edges);
        for(int i=0; i<N; i++) cout << res[i] << (i==N-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "6 7\n0 1 2\n0 4 1\n1 2 3\n4 2 2\n4 5 4\n2 3 6\n5 3 1", "expectedOutput": "0 2 3 6 1 5"}
            ]

        elif algo['id'] == "dfs":
            cpp_code = """void dfs(int node, vector<int> adj[], vector<int>& vis, vector<int>& ls) {
    vis[node] = 1;
    ls.push_back(node);
    for (auto it : adj[node]) {
        if (!vis[it]) {
            dfs(it, adj, vis, ls);
        }
    }
}

vector<int> dfsOfGraph(int V, vector<int> adj[]) {
    vector<int> vis(V, 0);
    vector<int> ls;
    dfs(0, adj, vis, ls);
    return ls;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<int> adj[V];
        for(int i=0; i<E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
            adj[v].push_back(u); // Undirected
        }
        for(int i=0; i<V; i++) sort(adj[i].begin(), adj[i].end());
        vector<int> res = dfsOfGraph(V, adj);
        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "5 4\n0 1\n0 2\n0 3\n2 4", "expectedOutput": "0 1 2 4 3"}
            ]
            
        elif algo['id'] == "dfs-topological-sort":
            cpp_code = """void dfs(int node, vector<int> adj[], vector<int>& vis, stack<int>& st) {
    vis[node] = 1;
    for (auto it : adj[node]) {
        if (!vis[it]) {
            dfs(it, adj, vis, st);
        }
    }
    st.push(node);
}

vector<int> topoSort(int V, vector<int> adj[]) {
    vector<int> vis(V, 0);
    stack<int> st;
    for (int i = 0; i < V; i++) {
        if (!vis[i]) {
            dfs(i, adj, vis, st);
        }
    }
    vector<int> res;
    while (!st.empty()) {
        res.push_back(st.top());
        st.pop();
    }
    return res;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<int> adj[V];
        for(int i=0; i<E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
        }
        vector<int> res = topoSort(V, adj);
        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1", "expectedOutput": "5 4 2 3 1 0"}
            ]
            
        elif algo['id'] == "dijkstra":
            cpp_code = """vector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(V, 1e9);
    dist[S] = 0;
    pq.push({0, S});
    
    while (!pq.empty()) {
        int dis = pq.top().first;
        int node = pq.top().second;
        pq.pop();
        
        for (auto it : adj[node]) {
            int edgeWeight = it[1];
            int adjNode = it[0];
            if (dis + edgeWeight < dist[adjNode]) {
                dist[adjNode] = dis + edgeWeight;
                pq.push({dist[adjNode], adjNode});
            }
        }
    }
    return dist;
}

int main() {
    int V, E, S;
    if (cin >> V >> E >> S) {
        vector<vector<int>> adj[V];
        for(int i=0; i<E; i++) {
            int u, v, w; cin >> u >> v >> w;
            adj[u].push_back({v, w});
            adj[v].push_back({u, w});
        }
        vector<int> res = dijkstra(V, adj, S);
        for(int i=0; i<V; i++) cout << res[i] << (i==V-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3 3 2\n0 1 1\n1 2 3\n0 2 6", "expectedOutput": "4 3 0"}
            ]

        elif algo['id'] == "dsu-connected-components":
            cpp_code = """class DisjointSet {
    vector<int> parent, size;
public:
    DisjointSet(int n) {
        parent.resize(n + 1);
        size.resize(n + 1, 1);
        for(int i = 0; i <= n; i++) parent[i] = i;
    }
    int findUPar(int node) {
        if(node == parent[node]) return node;
        return parent[node] = findUPar(parent[node]);
    }
    void unionBySize(int u, int v) {
        int ulp_u = findUPar(u);
        int ulp_v = findUPar(v);
        if(ulp_u == ulp_v) return;
        if(size[ulp_u] < size[ulp_v]) {
            parent[ulp_u] = ulp_v;
            size[ulp_v] += size[ulp_u];
        } else {
            parent[ulp_v] = ulp_u;
            size[ulp_u] += size[ulp_v];
        }
    }
};

int countComponents(int n, vector<vector<int>>& edges) {
    DisjointSet ds(n);
    for(auto& it : edges) ds.unionBySize(it[0], it[1]);
    int cnt = 0;
    for(int i = 0; i < n; i++) {
        if(ds.findUPar(i) == i) cnt++;
    }
    return cnt;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<vector<int>> edges(E, vector<int>(2));
        for(int i=0; i<E; i++) cin >> edges[i][0] >> edges[i][1];
        cout << countComponents(V, edges) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "5 3\n0 1\n1 2\n3 4", "expectedOutput": "2"}
            ]
            
        elif algo['id'] == "floyd-warshall":
            cpp_code = """void shortest_distance(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == -1) matrix[i][j] = 1e9;
            if (i == j) matrix[i][j] = 0;
        }
    }
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = min(matrix[i][j], matrix[i][k] + matrix[k][j]);
            }
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == 1e9) matrix[i][j] = -1;
        }
    }
}

int main() {
    int V;
    if (cin >> V) {
        vector<vector<int>> matrix(V, vector<int>(V));
        for(int i=0; i<V; i++) {
            for(int j=0; j<V; j++) cin >> matrix[i][j];
        }
        shortest_distance(matrix);
        for(int i=0; i<V; i++) {
            for(int j=0; j<V; j++) cout << matrix[i][j] << (j==V-1?"":" ");
            if (i != V-1) cout << endl;
        }
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4\n0 2 -1 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0", "expectedOutput": "0 2 5 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0"}
            ]
            
        elif algo['id'] == "kahn":
            cpp_code = """vector<int> topoSort(int V, vector<int> adj[]) {
    vector<int> indegree(V, 0);
    for (int i = 0; i < V; i++) {
        for (auto it : adj[i]) {
            indegree[it]++;
        }
    }
    queue<int> q;
    for (int i = 0; i < V; i++) {
        if (indegree[i] == 0) q.push(i);
    }
    vector<int> topo;
    while (!q.empty()) {
        int node = q.front();
        q.pop();
        topo.push_back(node);
        for (auto it : adj[node]) {
            indegree[it]--;
            if (indegree[it] == 0) q.push(it);
        }
    }
    return topo;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<int> adj[V];
        for(int i=0; i<E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
        }
        vector<int> res = topoSort(V, adj);
        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?"":" ");
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1", "expectedOutput": "4 5 0 2 3 1"}
            ]

        elif algo['id'] == "kosaraju":
            cpp_code = """void dfs(int node, vector<int>& vis, vector<int> adj[], stack<int>& st) {
    vis[node] = 1;
    for (auto it : adj[node]) {
        if (!vis[it]) dfs(it, vis, adj, st);
    }
    st.push(node);
}

void dfs3(int node, vector<int>& vis, vector<int> adjT[]) {
    vis[node] = 1;
    for (auto it : adjT[node]) {
        if (!vis[it]) dfs3(it, vis, adjT);
    }
}

int kosaraju(int V, vector<int> adj[]) {
    vector<int> vis(V, 0);
    stack<int> st;
    for (int i = 0; i < V; i++) {
        if (!vis[i]) dfs(i, vis, adj, st);
    }
    vector<int> adjT[V];
    for (int i = 0; i < V; i++) {
        vis[i] = 0;
        for (auto it : adj[i]) {
            adjT[it].push_back(i);
        }
    }
    int scc = 0;
    while (!st.empty()) {
        int node = st.top();
        st.pop();
        if (!vis[node]) {
            scc++;
            dfs3(node, vis, adjT);
        }
    }
    return scc;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<int> adj[V];
        for(int i=0; i<E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
        }
        cout << kosaraju(V, adj) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "5 5\n1 0\n0 2\n2 1\n0 3\n3 4", "expectedOutput": "3"}
            ]

        elif algo['id'] == "kruskal":
            cpp_code = """class DisjointSet {
    vector<int> parent, size;
public:
    DisjointSet(int n) {
        parent.resize(n + 1);
        size.resize(n + 1, 1);
        for(int i = 0; i <= n; i++) parent[i] = i;
    }
    int findUPar(int node) {
        if(node == parent[node]) return node;
        return parent[node] = findUPar(parent[node]);
    }
    void unionBySize(int u, int v) {
        int ulp_u = findUPar(u);
        int ulp_v = findUPar(v);
        if(ulp_u == ulp_v) return;
        if(size[ulp_u] < size[ulp_v]) {
            parent[ulp_u] = ulp_v;
            size[ulp_v] += size[ulp_u];
        } else {
            parent[ulp_v] = ulp_u;
            size[ulp_u] += size[ulp_v];
        }
    }
};

int spanningTree(int V, vector<vector<int>> adj[]) {
    vector<pair<int, pair<int, int>>> edges;
    for (int i = 0; i < V; i++) {
        for (auto it : adj[i]) {
            int adjNode = it[0];
            int wt = it[1];
            int node = i;
            edges.push_back({wt, {node, adjNode}});
        }
    }
    DisjointSet ds(V);
    sort(edges.begin(), edges.end());
    int mstWt = 0;
    for (auto it : edges) {
        int wt = it.first;
        int u = it.second.first;
        int v = it.second.second;
        if (ds.findUPar(u) != ds.findUPar(v)) {
            mstWt += wt;
            ds.unionBySize(u, v);
        }
    }
    return mstWt;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<vector<int>> adj[V];
        for(int i=0; i<E; i++) {
            int u, v, w; cin >> u >> v >> w;
            adj[u].push_back({v, w});
            adj[v].push_back({u, w});
        }
        cout << spanningTree(V, adj) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3 3\n0 1 5\n1 2 3\n0 2 1", "expectedOutput": "4"}
            ]
            
        elif algo['id'] == "prim":
            cpp_code = """int spanningTree(int V, vector<vector<int>> adj[]) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> vis(V, 0);
    pq.push({0, 0});
    int sum = 0;
    while (!pq.empty()) {
        auto it = pq.top();
        pq.pop();
        int node = it.second;
        int wt = it.first;
        if (vis[node] == 1) continue;
        vis[node] = 1;
        sum += wt;
        for (auto it : adj[node]) {
            int adjNode = it[0];
            int edW = it[1];
            if (!vis[adjNode]) {
                pq.push({edW, adjNode});
            }
        }
    }
    return sum;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<vector<int>> adj[V];
        for(int i=0; i<E; i++) {
            int u, v, w; cin >> u >> v >> w;
            adj[u].push_back({v, w});
            adj[v].push_back({u, w});
        }
        cout << spanningTree(V, adj) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3 3\n0 1 5\n1 2 3\n0 2 1", "expectedOutput": "4"}
            ]

        elif algo['id'] == "tarjan":
            cpp_code = """int timer = 1;
void dfs(int node, int parent, vector<int>& vis, vector<int> adj[], int tin[], int low[], vector<vector<int>>& bridges) {
    vis[node] = 1;
    tin[node] = low[node] = timer;
    timer++;
    for (auto it : adj[node]) {
        if (it == parent) continue;
        if (!vis[it]) {
            dfs(it, node, vis, adj, tin, low, bridges);
            low[node] = min(low[node], low[it]);
            if (low[it] > tin[node]) {
                bridges.push_back({node, it});
            }
        } else {
            low[node] = min(low[node], low[it]);
        }
    }
}

vector<vector<int>> criticalConnections(int n, vector<vector<int>>& connections) {
    vector<int> adj[n];
    for (auto it : connections) {
        adj[it[0]].push_back(it[1]);
        adj[it[1]].push_back(it[0]);
    }
    vector<int> vis(n, 0);
    int tin[n], low[n];
    vector<vector<int>> bridges;
    dfs(0, -1, vis, adj, tin, low, bridges);
    
    for(auto& b : bridges) if(b[0] > b[1]) swap(b[0], b[1]);
    sort(bridges.begin(), bridges.end());
    return bridges;
}

int main() {
    int V, E;
    if (cin >> V >> E) {
        vector<vector<int>> connections(E, vector<int>(2));
        for(int i=0; i<E; i++) cin >> connections[i][0] >> connections[i][1];
        vector<vector<int>> res = criticalConnections(V, connections);
        cout << res.size() << endl;
        for(auto& b : res) cout << b[0] << " " << b[1] << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4 4\n0 1\n1 2\n2 0\n1 3", "expectedOutput": "1\n1 3"}
            ]
            
        full_cpp = f"""#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <queue>
#include <unordered_map>
#include <stack>
using namespace std;

{cpp_code}"""

        if cpp_code:
            algo['starterCode']['cpp'] = full_cpp
            algo['testCases'] = test_cases

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print("Updated ideData.ts with actual graph algorithms and test cases.")
