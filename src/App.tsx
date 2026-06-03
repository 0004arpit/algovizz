import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Arrays from "./pages/Arrays";
import PrefixSum from "./pages/PrefixSum";
import MooreVoting from "./pages/MooreVoting";
import Kadane from "./pages/Kadane";
import Sorting from "./pages/Sorting";
import Graphs from "./pages/Graphs";
import Strings from "./pages/Strings";
import DynamicProgramming from "./pages/DynamicProgramming";
import VisualizerPlayground from "./pages/VisualizerPlayground";

// Educational Module Components
import AlgorithmPageLayout from "./components/algorithm/AlgorithmPageLayout";
import AlgorithmOverview from "./components/algorithm/AlgorithmOverview";
import AlgorithmTheory from "./components/algorithm/AlgorithmTheory";
import AlgorithmDryRun from "./components/algorithm/AlgorithmDryRun";
import AlgorithmCodeExplanation from "./components/algorithm/AlgorithmCodeExplanation";
import { prefixSumData } from "./data/algorithms/prefixSum";
import { mooreVotingData } from "./data/algorithms/mooreVoting";
import { kadaneData } from "./data/algorithms/kadane";

import SweepLine from "./pages/SweepLine";
import { sweepLineData } from "./data/algorithms/sweepLine";

const App = () => (
  <Routes>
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

      {/* Educational Module Route for Sweep Line Algorithm */}
      <Route path="arrays/sweep-line" element={<AlgorithmPageLayout data={sweepLineData} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AlgorithmOverview />} />
        <Route path="theory" element={<AlgorithmTheory />} />
        <Route path="dry-run" element={<AlgorithmDryRun />} />
        <Route path="code" element={<AlgorithmCodeExplanation />} />
        <Route path="visualizer" element={<SweepLine />} />
      </Route>

      <Route path="sorting" element={<Sorting />} />
      <Route path="graphs" element={<Graphs />} />
      <Route path="strings" element={<Strings />} />
      <Route path="dynamic-programming" element={<DynamicProgramming />} />
      <Route path="visualizer-playground" element={<VisualizerPlayground />} />
      <Route path="*" element={<Home />} />
    </Route>
  </Routes>
);

export default App;
