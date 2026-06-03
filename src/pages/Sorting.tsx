import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Bubble Sort",
    description: "Visualize the simplest sorting algorithm with O(n²) complexity by repeatedly swapping adjacent elements.",
    to: "/sorting/bubble-sort",
    icon: "🫧",
  },
  {
    title: "Selection Sort",
    description: "Visualize an in-place comparison sort that repeatedly selects the minimum element from the unsorted portion.",
    to: "/sorting/selection-sort",
    icon: "🎯",
  },
  {
    title: "Insertion Sort",
    description: "Visualize a simple sorting algorithm that builds the final sorted array one item at a time by shifting elements.",
    to: "/sorting/insertion-sort",
    icon: "🃏",
  },
  {
    title: "Merge Sort",
    description: "Visualize a highly efficient, general-purpose sorting algorithm based on the Divide and Conquer paradigm.",
    to: "/sorting/merge-sort",
    icon: "🌲",
  },
  {
    title: "Quick Sort",
    description: "Visualize a highly efficient, in-place sorting algorithm using the Divide and Conquer strategy and Lomuto partition.",
    to: "/sorting/quick-sort",
    icon: "⚡",
  },
  {
    title: "Heap Sort",
    description: "Visualize an O(n log n) in-place sorting algorithm based on the Binary Heap data structure.",
    to: "/sorting/heap-sort",
    icon: "⛰️",
  },
];

const Sorting = () => (
  <section className="category-page">
    <h1>Sorting</h1>
    <p>View sorting algorithm visualizations and understand how sorting works step by step.</p>

    <div className="algorithms-grid">
      {algorithms.map((algo) => (
        <Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-icon">{algo.icon}</div>
          <h3>{algo.title}</h3>
          <p>{algo.description}</p>
        </Link>
      ))}
    </div>
  </section>
);

export default Sorting;
