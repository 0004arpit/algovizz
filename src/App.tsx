import RangeQueries from "./pages/RangeQueries";
import RangeWorkspace from "./components/range/RangeWorkspace";
import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Arrays from "./pages/Arrays";
import PrefixSum from "./pages/PrefixSum";
import MooreVoting from "./pages/MooreVoting";
import Kadane from "./pages/Kadane";
import Sorting from "./pages/Sorting";
import Graphs from "./pages/Graphs";
import Trees from "./pages/Trees";
import Strings from "./pages/Strings";
import DynamicProgramming from "./pages/DynamicProgramming";

// Educational Module Components
import AlgorithmPageLayout from "./components/algorithm/AlgorithmPageLayout";
import AlgorithmOverview from "./components/algorithm/AlgorithmOverview";
import AlgorithmTheory from "./components/algorithm/AlgorithmTheory";
import AlgorithmDryRun from "./components/algorithm/AlgorithmDryRun";
import AlgorithmCodeExplanation from "./components/algorithm/AlgorithmCodeExplanation";
import { prefixSumData } from "./data/algorithms/prefixSum";
import { mooreVotingData } from "./data/algorithms/mooreVoting";
import { kadaneData } from "./data/algorithms/kadane";
import BinarySearch from "./pages/BinarySearch";
import { binarySearchData } from "./data/algorithms/binarySearch";
import NextGreaterElement from "./pages/NextGreaterElement";
import { nextGreaterElementData } from "./data/algorithms/nextGreaterElement";

import SweepLine from "./pages/SweepLine";
import { sweepLineData } from "./data/algorithms/sweepLine";
import BubbleSort from "./pages/BubbleSort";
import { bubbleSortData } from "./data/algorithms/bubbleSort";
import SelectionSort from "./pages/SelectionSort";
import { selectionSortData } from "./data/algorithms/selectionSort";
import InsertionSort from "./pages/InsertionSort";
import { insertionSortData } from "./data/algorithms/insertionSort";
import MergeSort from "./pages/MergeSort";
import { mergeSortData } from "./data/algorithms/mergeSort";
import QuickSort from "./pages/QuickSort";
import { quickSortData } from "./data/algorithms/quickSort";
import HeapSort from "./pages/HeapSort";
import { heapSortData } from "./data/algorithms/heapSort";
import { BFS } from "./pages/graphs/BFS";
import { bfsData } from "./data/algorithms/graphs/bfs";
import { DFS } from "./pages/graphs/DFS";
import { dfsData } from "./data/algorithms/graphs/dfs";
import { Dijkstra } from "./pages/graphs/Dijkstra";
import { dijkstraData } from "./data/algorithms/graphs/dijkstra";
import { BellmanFord } from "./pages/graphs/BellmanFord";
import { bellmanFordData } from "./data/algorithms/graphs/bellmanFord";
import { FloydWarshall } from "./pages/graphs/FloydWarshall";
import { floydWarshallData } from "./data/algorithms/graphs/floydWarshall";
import { Kruskal } from "./pages/graphs/Kruskal";
import { kruskalData } from "./data/algorithms/graphs/kruskal";
import { Prim } from "./pages/graphs/Prim";
import { primData } from "./data/algorithms/graphs/prim";
import { Kahn } from "./pages/graphs/Kahn";
import { kahnData } from "./data/algorithms/graphs/kahn";
import { DFSTopologicalSort } from "./pages/graphs/DFSTopologicalSort";
import { dfsTopologicalSortData } from "./data/algorithms/graphs/dfsTopologicalSort";
import { DSUConnectedComponents } from "./pages/graphs/DSUConnectedComponents";
import { dsuConnectedComponentsData } from "./data/algorithms/graphs/dsuConnectedComponents";
import { Kosaraju } from "./pages/graphs/Kosaraju";
import { kosarajuData } from "./data/algorithms/graphs/kosaraju";
import { Tarjan } from "./pages/graphs/Tarjan";
import { tarjanData } from "./data/algorithms/graphs/tarjan";
import { DAGTraversal } from "./pages/graphs/DAGTraversal";
import { dagTraversalData } from "./data/algorithms/graphs/dagTraversal";

import { KMP } from "./pages/strings/KMP";
import { kmpData } from "./data/algorithms/strings/kmp";
import { ZAlgorithm } from "./pages/strings/ZAlgorithm";
import { zAlgorithmData } from "./data/algorithms/strings/zAlgorithm";
import { RabinKarp } from "./pages/strings/RabinKarp";
import { rabinKarpData } from "./data/algorithms/strings/rabinKarp";
import { RollingHash } from "./pages/strings/RollingHash";
import { rollingHashData } from "./data/algorithms/strings/rollingHash";
import { TrieAlgorithm } from "./pages/strings/TrieAlgorithm";
import { trieData } from "./data/algorithms/strings/trie";
import { Manacher } from "./pages/strings/Manacher";
import { manacherData } from "./data/algorithms/strings/manacher";
import { Booth } from "./pages/strings/Booth";
import { boothData } from "./data/algorithms/strings/booth";
import { HuffmanCoding } from "./pages/strings/HuffmanCoding";
import { huffmanData } from "./data/algorithms/strings/huffman";

import { IntroDP } from "./pages/dp/IntroDP";
import { introDPData } from "./data/algorithms/dp/introDP";
import { DP1D } from "./pages/dp/DP1D";
import { dp1DData } from "./data/algorithms/dp/dp1D";
import { DP2D } from "./pages/dp/DP2D";
import { dp2DData } from "./data/algorithms/dp/dp2D";
import { GridDP } from "./pages/dp/GridDP";
import { gridDPData } from "./data/algorithms/dp/gridDP";
import { StringDP } from "./pages/dp/StringDP";
import { stringDPData } from "./data/algorithms/dp/stringDP";
import { SubsequenceDP } from "./pages/dp/SubsequenceDP";
import { subsequenceDPData } from "./data/algorithms/dp/subsequenceDP";
import { KnapsackDP } from "./pages/dp/KnapsackDP";
import { knapsackDPData } from "./data/algorithms/dp/knapsackDP";
import { IntervalDP } from "./pages/dp/IntervalDP";
import { intervalDPData } from "./data/algorithms/dp/intervalDP";
import { TreeDP } from "./pages/dp/TreeDP";
import { treeDPData } from "./data/algorithms/dp/treeDP";
import { DigitDP } from "./pages/dp/DigitDP";
import { digitDPData } from "./data/algorithms/dp/digitDP";
import { BitmaskDP } from "./pages/dp/BitmaskDP";
import { bitmaskDPData } from "./data/algorithms/dp/bitmaskDP";

// Trees
import { TreeDFS } from "./pages/trees/TreeDFS";
import { treeDFSData } from "./data/algorithms/trees/dfs";
import { TreeBFS } from "./pages/trees/TreeBFS";
import { treeBFSData } from "./data/algorithms/trees/bfs";
import { BST } from "./pages/trees/BST";
import { bstData } from "./data/algorithms/trees/bst";
import { LCA } from "./pages/trees/LCA";
import { lcaData } from "./data/algorithms/trees/lca";
import { Morris } from "./pages/trees/Morris";
import { morrisData } from "./data/algorithms/trees/morris";

import IDEPage from "./pages/IDEPage";

const App = () => (
  <Routes>
    {/* Dedicated IDE Page without main layout */}
    <Route path="/ide" element={<IDEPage />} />

    <Route path="/" element={<AppLayout />}>
      <Route index element={<Home />} />
      <Route path="arrays" element={<Arrays />} />
      
      {/* Educational Module Route for Prefix Sum */}
      <Route path="arrays/prefix-sum" element={<AlgorithmPageLayout data={prefixSumData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<PrefixSum />} />
      </Route>

      {/* Educational Module Route for Moore Voting Algorithm */}
      <Route path="arrays/moore-voting" element={<AlgorithmPageLayout data={mooreVotingData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<MooreVoting />} />
      </Route>

      {/* Educational Module Route for Kadane's Algorithm */}
      <Route path="arrays/kadanes-algorithm" element={<AlgorithmPageLayout data={kadaneData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Kadane />} />
      </Route>

      {/* Educational Module Route for Binary Search */}
      <Route path="arrays/binary-search" element={<AlgorithmPageLayout data={binarySearchData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BinarySearch />} />
      </Route>

      {/* Educational Module Route for Next Greater Element */}
      <Route path="arrays/next-greater-element" element={<AlgorithmPageLayout data={nextGreaterElementData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<NextGreaterElement />} />
      </Route>

      {/* Educational Module Route for Sweep Line Algorithm */}
      <Route path="arrays/sweep-line" element={<AlgorithmPageLayout data={sweepLineData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<SweepLine />} />
      </Route>

      {/* Educational Module Route for Bubble Sort */}
      <Route path="sorting/bubble-sort" element={<AlgorithmPageLayout data={bubbleSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BubbleSort />} />
      </Route>

      {/* Educational Module Route for Selection Sort */}
      <Route path="sorting/selection-sort" element={<AlgorithmPageLayout data={selectionSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<SelectionSort />} />
      </Route>

      {/* Educational Module Route for Insertion Sort */}
      <Route path="sorting/insertion-sort" element={<AlgorithmPageLayout data={insertionSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<InsertionSort />} />
      </Route>

      {/* Educational Module Route for Merge Sort */}
      <Route path="sorting/merge-sort" element={<AlgorithmPageLayout data={mergeSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<MergeSort />} />
      </Route>

      {/* Educational Module Route for Quick Sort */}
      <Route path="sorting/quick-sort" element={<AlgorithmPageLayout data={quickSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<QuickSort />} />
      </Route>

      {/* Educational Module Route for Heap Sort */}
      <Route path="sorting/heap-sort" element={<AlgorithmPageLayout data={heapSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<HeapSort />} />
      </Route>

      {/* Educational Module Route for BFS */}
      <Route path="graphs/bfs" element={<AlgorithmPageLayout data={bfsData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BFS />} />
      </Route>

      {/* Educational Module Route for DFS */}
      <Route path="graphs/dfs" element={<AlgorithmPageLayout data={dfsData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DFS />} />
      </Route>

      {/* Educational Module Routes for Graph Algorithms */}
      <Route path="graphs/dijkstra" element={<AlgorithmPageLayout data={dijkstraData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Dijkstra />} />
      </Route>

      <Route path="graphs/bellman-ford" element={<AlgorithmPageLayout data={bellmanFordData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BellmanFord />} />
      </Route>

      <Route path="graphs/floyd-warshall" element={<AlgorithmPageLayout data={floydWarshallData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<FloydWarshall />} />
      </Route>

      <Route path="graphs/kruskal" element={<AlgorithmPageLayout data={kruskalData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Kruskal />} />
      </Route>

      <Route path="graphs/prim" element={<AlgorithmPageLayout data={primData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Prim />} />
      </Route>

      <Route path="graphs/kahn" element={<AlgorithmPageLayout data={kahnData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Kahn />} />
      </Route>

      <Route path="graphs/dfs-topological-sort" element={<AlgorithmPageLayout data={dfsTopologicalSortData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DFSTopologicalSort />} />
      </Route>

      <Route path="graphs/dsu-connected-components" element={<AlgorithmPageLayout data={dsuConnectedComponentsData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DSUConnectedComponents />} />
      </Route>

      <Route path="graphs/kosaraju" element={<AlgorithmPageLayout data={kosarajuData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Kosaraju />} />
      </Route>

      <Route path="graphs/tarjan" element={<AlgorithmPageLayout data={tarjanData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Tarjan />} />
      </Route>

      <Route path="graphs/dag-traversal" element={<AlgorithmPageLayout data={dagTraversalData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DAGTraversal />} />
      </Route>

      {/* Educational Module Routes for String Algorithms */}
      <Route path="strings/kmp" element={<AlgorithmPageLayout data={kmpData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<KMP />} />
      </Route>

      <Route path="strings/z-algorithm" element={<AlgorithmPageLayout data={zAlgorithmData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<ZAlgorithm />} />
      </Route>

      <Route path="strings/rabin-karp" element={<AlgorithmPageLayout data={rabinKarpData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<RabinKarp />} />
      </Route>

      <Route path="strings/rolling-hash" element={<AlgorithmPageLayout data={rollingHashData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<RollingHash />} />
      </Route>

      <Route path="strings/trie" element={<AlgorithmPageLayout data={trieData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<TrieAlgorithm />} />
      </Route>

      <Route path="strings/manacher" element={<AlgorithmPageLayout data={manacherData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Manacher />} />
      </Route>

      <Route path="strings/booth" element={<AlgorithmPageLayout data={boothData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Booth />} />
      </Route>

      <Route path="strings/huffman" element={<AlgorithmPageLayout data={huffmanData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<HuffmanCoding />} />
      </Route>

      {/* Educational Module Routes for Dynamic Programming Algorithms */}
      <Route path="dynamic-programming/intro-dp" element={<AlgorithmPageLayout data={introDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<IntroDP />} />
      </Route>

      <Route path="dynamic-programming/1d-dp" element={<AlgorithmPageLayout data={dp1DData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DP1D />} />
      </Route>

      <Route path="dynamic-programming/2d-dp" element={<AlgorithmPageLayout data={dp2DData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DP2D />} />
      </Route>

      <Route path="dynamic-programming/grid-dp" element={<AlgorithmPageLayout data={gridDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<GridDP />} />
      </Route>

      <Route path="dynamic-programming/string-dp" element={<AlgorithmPageLayout data={stringDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<StringDP />} />
      </Route>

      <Route path="dynamic-programming/subsequence-dp" element={<AlgorithmPageLayout data={subsequenceDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<SubsequenceDP />} />
      </Route>

      <Route path="dynamic-programming/knapsack-dp" element={<AlgorithmPageLayout data={knapsackDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<KnapsackDP />} />
      </Route>

      <Route path="dynamic-programming/interval-dp" element={<AlgorithmPageLayout data={intervalDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<IntervalDP />} />
      </Route>

      <Route path="dynamic-programming/tree-dp" element={<AlgorithmPageLayout data={treeDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<TreeDP />} />
      </Route>

      <Route path="dynamic-programming/digit-dp" element={<AlgorithmPageLayout data={digitDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<DigitDP />} />
      </Route>

      <Route path="dynamic-programming/bitmask-dp" element={<AlgorithmPageLayout data={bitmaskDPData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BitmaskDP />} />
      </Route>

      {/* Trees Category */}
      <Route path="trees/dfs" element={<AlgorithmPageLayout data={treeDFSData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<TreeDFS />} />
      </Route>

      <Route path="trees/bfs" element={<AlgorithmPageLayout data={treeBFSData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<TreeBFS />} />
      </Route>

      <Route path="trees/bst" element={<AlgorithmPageLayout data={bstData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<BST />} />
      </Route>

      <Route path="trees/lca" element={<AlgorithmPageLayout data={lcaData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<LCA />} />
      </Route>

      <Route path="trees/morris" element={<AlgorithmPageLayout data={morrisData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<Morris />} />
      </Route>



      <Route path="range-queries" element={<RangeQueries />} />
      <Route path="range-queries/:slug/:tab?" element={<RangeWorkspace />} />
      <Route path="sorting" element={<Sorting />} />
      <Route path="graphs" element={<Graphs />} />
      <Route path="trees" element={<Trees />} />
      <Route path="strings" element={<Strings />} />
      <Route path="dynamic-programming" element={<DynamicProgramming />} />
      <Route path="*" element={<Home />} />
    </Route>
  </Routes>
);

export default App;
