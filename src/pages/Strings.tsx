import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "KMP (Knuth-Morris-Pratt)",
    description: "Pattern matching algorithm that uses a failure function (LPS array) to avoid redundant comparisons.",
    to: "/strings/kmp",
    timeComplexity: "O(N + M)",
    spaceComplexity: "O(M)",
  },
  {
    title: "Z Algorithm",
    description: "Finds all occurrences of a pattern in a string in linear time using the Z-array.",
    to: "/strings/z-algorithm",
    timeComplexity: "O(N + M)",
    spaceComplexity: "O(N + M)",
  },
  {
    title: "Rabin-Karp",
    description: "Pattern matching algorithm that uses hashing to find any one of a set of pattern strings in a text.",
    to: "/strings/rabin-karp",
    timeComplexity: "O(N + M)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Rolling Hash",
    description: "A hash function that can be updated in O(1) time when the window shifts by one character.",
    to: "/strings/rolling-hash",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Trie",
    description: "A tree data structure used for efficient retrieval of a key in a large data set of strings.",
    to: "/strings/trie",
    timeComplexity: "O(M)",
    spaceComplexity: "O(N × M)",
  },
  {
    title: "Manacher's Algorithm",
    description: "Finds the longest palindromic substring in linear time.",
    to: "/strings/manacher",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Booth's Algorithm",
    description: "Finds the lexicographically minimal string rotation in linear time.",
    to: "/strings/booth",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Huffman Coding",
    description: "A lossless data compression algorithm that uses variable-length codes based on character frequencies.",
    to: "/strings/huffman",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(N)",
  },
];

const Strings = () => (
  <section className="category-page">
    <h1>Strings</h1>
    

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

export default Strings;
