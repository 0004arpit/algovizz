import { Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Arrays from "./pages/Arrays";
import PrefixSum from "./pages/PrefixSum";
import Sorting from "./pages/Sorting";
import Graphs from "./pages/Graphs";
import Strings from "./pages/Strings";
import DynamicProgramming from "./pages/DynamicProgramming";
import VisualizerPlayground from "./pages/VisualizerPlayground";

const App = () => (
  <Routes>
    <Route path="/" element={<AppLayout />}>
      <Route index element={<Home />} />
      <Route path="arrays" element={<Arrays />} />
      <Route path="arrays/prefix-sum" element={<PrefixSum />} />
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
