import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const nextGreaterElementData: AlgorithmModuleData = {
  id: "next-greater-element",
  title: "Next Greater Element",
  category: "Arrays",
  complexities: {
    time: "O(N)",
    space: "O(N)"
  },
  overview: {
    whatIsIt: "The Next Greater Element algorithm uses a Monotonic Stack to efficiently find the first element to the right that is strictly greater than the current element, for every element in an array.",
    whyUseful: "It solves what would normally be an O(N^2) brute-force problem in just O(N) time by maintaining a history of potential candidates.",
    whenToUse: "Use this algorithm when you need to find the next strictly greater (or smaller) element for elements in an array or a circular array.",
    realWorldApplications: [
      "Finding daily temperature spans (how many days until a warmer temperature).",
      "Stock span problems.",
      "Finding the nearest taller building in a line of sight."
    ],
    advantages: [
      "Extremely fast linear O(N) time complexity.",
      "Can easily be modified to find previous greater, next smaller, or previous smaller elements."
    ],
    limitations: [
      "Requires O(N) extra space for the stack and answer array.",
      "Can be unintuitive to understand at first."
    ],
    example: {
      input: "arr = [2, 1, 5, 3]",
      output: "[5, 5, -1, -1]",
      explanation: "Next greater element for 2 is 5, for 1 is 5. No greater elements exist to the right of 5 and 3."
    }
  },
  theory: {
    concept: "A Monotonic Stack is a stack whose elements are always sorted. For Next Greater Element, we iterate from right to left, maintaining a stack of elements seen so far. Before processing the current element, we pop any elements from the stack that are smaller than it, because the current element 'blocks' them from being the next greater element for anything further left.",
    mathematicalExplanation: "Although there is a while loop inside a for loop, every element is pushed onto the stack exactly once and popped at most once. This results in exactly 2N operations, simplifying to O(N).",
    cumulativeSums: "The stack maintains decreasing values from bottom to top. The top of the stack is always the closest potential 'next greater' candidate.",
    visualDiagramData: "Process [2, 1, 5, 3] from right to left.\ni=3 (3): Stack=[], ans[3]=-1. Push 3.\ni=2 (5): Stack=[3]. 5 >= 3, pop 3. Stack=[]. ans[2]=-1. Push 5.\ni=1 (1): Stack=[5]. 1 < 5. ans[1]=5. Push 1.\ni=0 (2): Stack=[5,1]. 2 >= 1, pop 1. Stack=[5]. ans[0]=5. Push 2.",
    rangeQueryExplanation: "Time Complexity: O(N) because each element is pushed and popped at most once.\nSpace Complexity: O(N) for the stack."
  },
  dryRun: [
    { stepNumber: 1, description: "Start at last index i=3 (value 3). Stack is empty.", formula: "ans[3] = -1", calculation: "ans[3] = -1", stateChange: "st = [3]" },
    { stepNumber: 2, description: "Index i=2 (value 5). Stack top is 3. 5 >= 3, so pop 3.", formula: "st.pop()", calculation: "Stack is empty", stateChange: "st = []" },
    { stepNumber: 3, description: "Stack is empty, so no greater element.", formula: "ans[2] = -1", calculation: "ans[2] = -1", stateChange: "st = [5]" },
    { stepNumber: 4, description: "Index i=1 (value 1). Stack top is 5. 1 < 5, so stop popping.", formula: "ans[1] = st.top()", calculation: "ans[1] = 5", stateChange: "st = [5, 1]" },
    { stepNumber: 5, description: "Index i=0 (value 2). Stack top is 1. 2 >= 1, so pop 1.", formula: "st.pop()", calculation: "st = [5]", stateChange: "st = [5]" },
    { stepNumber: 6, description: "Stack top is 5. 2 < 5, so stop popping. Top is 5.", formula: "ans[0] = st.top()", calculation: "ans[0] = 5", stateChange: "st = [5, 2]" }
  ],
  codeExplanation: {
    language: "cpp",
    code: `vector<int> nextGreaterElement(vector<int>& arr) {
    int n = arr.size();
    vector<int> ans(n, -1);
    stack<int> st;

    for(int i = n - 1; i >= 0; i--) {
        while(!st.empty() && st.top() <= arr[i]) {
            st.pop();
        }

        if(!st.empty()) {
            ans[i] = st.top();
        }

        st.push(arr[i]);
    }

    return ans;
}`,
    lines: [
      { line: 3, code: "vector<int> ans(n, -1);", explanation: "Initialize answer array with -1s. If an element has no next greater, it defaults to -1.", purpose: "Output storage.", variables: ["ans"], memoryEffect: "O(N) memory." },
      { line: 4, code: "stack<int> st;", explanation: "Initialize monotonic stack.", purpose: "Track candidates.", variables: ["st"], memoryEffect: "O(N) memory." },
      { line: 6, code: "for(int i = n - 1; i >= 0; i--) {", explanation: "Iterate from right to left.", purpose: "Traverse array.", variables: ["i"], memoryEffect: "Iterator." },
      { line: 7, code: "while(!st.empty() && st.top() <= arr[i]) {", explanation: "Pop elements smaller or equal to current. They are useless now.", purpose: "Maintain monotonicity.", variables: ["st", "arr[i]"], memoryEffect: "Read/Write stack." },
      { line: 8, code: "st.pop();", explanation: "Remove useless element.", purpose: "Clean stack.", variables: ["st"], memoryEffect: "Pop." },
      { line: 11, code: "if(!st.empty()) {", explanation: "If stack isn't empty, the top is the next greater element.", purpose: "Check candidate.", variables: ["st"], memoryEffect: "Read stack." },
      { line: 12, code: "ans[i] = st.top();", explanation: "Assign next greater element.", purpose: "Store answer.", variables: ["ans", "st"], memoryEffect: "Write array." },
      { line: 15, code: "st.push(arr[i]);", explanation: "Push current element to be a candidate for elements to the left.", purpose: "Add candidate.", variables: ["st", "arr[i]"], memoryEffect: "Push stack." },
      { line: 18, code: "return ans;", explanation: "Return the result.", purpose: "Output.", variables: ["ans"], memoryEffect: "Return." }
    ]
  },
  visualizerPath: "/arrays/next-greater-element/visualizer"
};
