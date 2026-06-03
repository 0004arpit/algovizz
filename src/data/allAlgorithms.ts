import { bubbleSortData } from "./algorithms/bubbleSort";
import { selectionSortData } from "./algorithms/selectionSort";
import { prefixSumData } from "./algorithms/prefixSum";
import { mooreVotingData } from "./algorithms/mooreVoting";
import { kadaneData } from "./algorithms/kadane";
import { sweepLineData } from "./algorithms/sweepLine";
import { insertionSortData } from "./algorithms/insertionSort";
import { mergeSortData } from "./algorithms/mergeSort";
import { AlgorithmModuleData } from "../types/AlgorithmModule";

export const allAlgorithms: AlgorithmModuleData[] = [
  bubbleSortData,
  selectionSortData,
  prefixSumData,
  mooreVotingData,
  kadaneData,
  sweepLineData,
  insertionSortData,
  mergeSortData
];
