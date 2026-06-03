import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Bubble Sort",
    description: "Visualize the simplest sorting algorithm with O(n²) complexity by repeatedly swapping adjacent elements.",
    to: "/sorting/bubble-sort",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Selection Sort",
    description: "Visualize an in-place comparison sort that repeatedly selects the minimum element from the unsorted portion.",
    to: "/sorting/selection-sort",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Insertion Sort",
    description: "Visualize a simple sorting algorithm that builds the final sorted array one item at a time by shifting elements.",
    to: "/sorting/insertion-sort",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Merge Sort",
    description: "Visualize a highly efficient, general-purpose sorting algorithm based on the Divide and Conquer paradigm.",
    to: "/sorting/merge-sort",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Quick Sort",
    description: "Visualize a highly efficient, in-place sorting algorithm using the Divide and Conquer strategy and Lomuto partition.",
    to: "/sorting/quick-sort",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(log N)",
  },
  {
    title: "Heap Sort",
    description: "Visualize an O(n log n) in-place sorting algorithm based on the Binary Heap data structure.",
    to: "/sorting/heap-sort",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(1)",
  },
];

const Sorting = () => (
  <section className="category-page">
    <h1>Sorting</h1>
    

    <div className="algorithms-grid">
      {algorithms.map((algo) => (
        <Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-card-content">
            <h3>{algo.title}</h3>
            
            <div className="algo-complexity-tags">
              <span className="complexity-tag">
                <span className="complexity-label">Time:</span> {algo.timeComplexity}
              </span>
              <span className="complexity-tag">
                <span className="complexity-label">Space:</span> {algo.spaceComplexity}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default Sorting;
