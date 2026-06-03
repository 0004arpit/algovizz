import { bubbleSortData } from "./algorithms/bubbleSort";
import { selectionSortData } from "./algorithms/selectionSort";
import { prefixSumData } from "./algorithms/prefixSum";
import { mooreVotingData } from "./algorithms/mooreVoting";
import { kadaneData } from "./algorithms/kadane";
import { sweepLineData } from "./algorithms/sweepLine";
import { insertionSortData } from "./algorithms/insertionSort";
import { mergeSortData } from "./algorithms/mergeSort";
import { quickSortData } from "./algorithms/quickSort";
import { heapSortData } from "./algorithms/heapSort";
import { bfsData } from "./algorithms/graphs/bfs";
import { dfsData } from "./algorithms/graphs/dfs";
import { dijkstraData } from "./algorithms/graphs/dijkstra";
import { bellmanFordData } from "./algorithms/graphs/bellmanFord";
import { floydWarshallData } from "./algorithms/graphs/floydWarshall";
import { kruskalData } from "./algorithms/graphs/kruskal";
import { primData } from "./algorithms/graphs/prim";
import { kahnData } from "./algorithms/graphs/kahn";
import { dfsTopologicalSortData } from "./algorithms/graphs/dfsTopologicalSort";
import { dsuConnectedComponentsData } from "./algorithms/graphs/dsuConnectedComponents";
import { kosarajuData } from "./algorithms/graphs/kosaraju";
import { tarjanData } from "./algorithms/graphs/tarjan";
import { dagTraversalData } from "./algorithms/graphs/dagTraversal";
import { AlgorithmModuleData } from "../types/AlgorithmModule";

import { kmpData } from './algorithms/strings/kmp';
import { zAlgorithmData } from './algorithms/strings/zAlgorithm';
import { rabinKarpData } from './algorithms/strings/rabinKarp';
import { rollingHashData } from './algorithms/strings/rollingHash';
import { trieData } from './algorithms/strings/trie';
import { manacherData } from './algorithms/strings/manacher';
import { boothData } from './algorithms/strings/booth';
import { huffmanData } from './algorithms/strings/huffman';

export const allAlgorithms: AlgorithmModuleData[] = [
  bubbleSortData,
  selectionSortData,
  prefixSumData,
  mooreVotingData,
  kadaneData,
  sweepLineData,
  insertionSortData,
  mergeSortData,
  quickSortData,
  heapSortData,
  bfsData,
  dfsData,
  dijkstraData,
  bellmanFordData,
  floydWarshallData,
  kruskalData,
  primData,
  kahnData,
  dfsTopologicalSortData,
  dsuConnectedComponentsData,
  kosarajuData,
  tarjanData,
  dagTraversalData,
  
  // Strings
  kmpData,
  zAlgorithmData,
  rabinKarpData,
  rollingHashData,
  trieData,
  manacherData,
  boothData,
  huffmanData
];
