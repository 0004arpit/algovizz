import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "KMP (Knuth-Morris-Pratt)",
    description: "Pattern matching algorithm that uses a failure function (LPS array) to avoid redundant comparisons.",
    to: "/strings/kmp",
    icon: "🔤",
  },
  {
    title: "Z Algorithm",
    description: "Finds all occurrences of a pattern in a string in linear time using the Z-array.",
    to: "/strings/z-algorithm",
    icon: "🦓",
  },
  {
    title: "Rabin-Karp",
    description: "Pattern matching algorithm that uses hashing to find any one of a set of pattern strings in a text.",
    to: "/strings/rabin-karp",
    icon: "🔑",
  },
  {
    title: "Rolling Hash",
    description: "A hash function that can be updated in O(1) time when the window shifts by one character.",
    to: "/strings/rolling-hash",
    icon: "🔁",
  },
  {
    title: "Trie",
    description: "A tree data structure used for efficient retrieval of a key in a large data set of strings.",
    to: "/strings/trie",
    icon: "🌳",
  },
  {
    title: "Manacher's Algorithm",
    description: "Finds the longest palindromic substring in linear time.",
    to: "/strings/manacher",
    icon: "🪞",
  },
  {
    title: "Booth's Algorithm",
    description: "Finds the lexicographically minimal string rotation in linear time.",
    to: "/strings/booth",
    icon: "🔄",
  },
  {
    title: "Huffman Coding",
    description: "A lossless data compression algorithm that uses variable-length codes based on character frequencies.",
    to: "/strings/huffman",
    icon: "🗜️",
  },
];

const Strings = () => (
  <section className="category-page">
    <h1>Strings</h1>
    <p>Explore string matching, compression, and text analysis algorithms.</p>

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

export default Strings;
