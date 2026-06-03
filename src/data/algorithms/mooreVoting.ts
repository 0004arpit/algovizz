import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const mooreVotingData: AlgorithmModuleData = {
  id: "moore-voting",
  title: "Moore Voting Algorithm",
  category: "Arrays",
  complexities: {
    time: "O(n)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Moore's Voting Algorithm is an extremely efficient algorithm to find the majority element in an array. The majority element is defined as the element that appears more than ⌊n / 2⌋ times.",
    whyUseful: "It finds the majority element in a single pass O(n) and uses only O(1) constant extra space, completely eliminating the need for hash maps or sorting.",
    whenToUse: "Use this algorithm when you are guaranteed that a majority element exists in an array and you need the most optimal time and space complexity possible.",
    realWorldApplications: [
      "Fault tolerance and redundancy systems (finding the most common output from multiple redundant sensors).",
      "Streaming data analysis (finding heavy hitters or frequent items).",
      "Election tallying where an absolute majority is required."
    ],
    advantages: [
      "O(n) time complexity (linear time).",
      "O(1) space complexity (constant space).",
      "Only requires a single pass over the data."
    ],
    limitations: [
      "Only works if an element strictly appears more than ⌊n / 2⌋ times. If there is no majority element, the algorithm may return an arbitrary element unless a second verification pass is performed.",
      "Cannot find elements that appear exactly exactly ⌊n / 2⌋ times or less."
    ],
    example: {
      input: "[2, 2, 1, 1, 1, 2, 2]",
      output: "2",
      explanation: "The element 2 appears 4 times, which is more than ⌊7 / 2⌋ = 3 times. Therefore, 2 is the majority element."
    }
  },
  theory: {
    concept: "The algorithm relies on the concept of 'cancellation'. We maintain a 'candidate' for the majority element and a 'count'. When we see an element matching the candidate, we vote for it (count++). When we see a different element, we vote against it (count--).",
    mathematicalExplanation: "Since the majority element appears more than n/2 times, even if every other minority element 'cancels out' one instance of the majority element, the majority element will still have a count > 0 at the end of the array.",
    cumulativeSums: "The algorithm groups elements implicitly. If the count drops to 0, it means that the current candidate has been completely canceled out by an equal number of minority elements. We can then safely discard this entire prefix of the array and pick the next element as our new candidate.",
    visualDiagramData: "Array: [2, 2, 1, 1, 1, 2, 2]\nCand :  2  2  2  2  1  1  2\nCount:  1  2  1  0  1  0  1\n\nWhen Count=0, the candidate resets.",
    rangeQueryExplanation: "Time Complexity: O(n) because we examine each element exactly once.\nSpace Complexity: O(1) because we only store two integer variables (candidate and count) regardless of the array size."
  },
  dryRun: [
    { stepNumber: 1, description: "Start at index 0. Count is 0, so pick arr[0] as candidate.", formula: "candidate = 2", calculation: "count = 1", stateChange: "candidate = 2, count = 1" },
    { stepNumber: 2, description: "Index 1: num is 2. Matches candidate, increment count.", formula: "num == candidate", calculation: "count++", stateChange: "candidate = 2, count = 2" },
    { stepNumber: 3, description: "Index 2: num is 1. Differs from candidate, decrement count.", formula: "num != candidate", calculation: "count--", stateChange: "candidate = 2, count = 1" },
    { stepNumber: 4, description: "Index 3: num is 1. Differs from candidate, decrement count.", formula: "num != candidate", calculation: "count--", stateChange: "candidate = 2, count = 0" },
    { stepNumber: 5, description: "Index 4: Count is 0. Pick arr[4] as new candidate.", formula: "candidate = 1", calculation: "count = 1", stateChange: "candidate = 1, count = 1" },
    { stepNumber: 6, description: "Index 5: num is 2. Differs from candidate, decrement count.", formula: "num != candidate", calculation: "count--", stateChange: "candidate = 1, count = 0" },
    { stepNumber: 7, description: "Index 6: Count is 0. Pick arr[6] as new candidate.", formula: "candidate = 2", calculation: "count = 1", stateChange: "candidate = 2, count = 1" }
  ],
  codeExplanation: {
    language: "cpp",
    code: `int majorityElement(vector<int>& nums)
{
    int candidate = 0;
    int count = 0;

    for(int num : nums)
    {
        if(count == 0)
        {
            candidate = num;
        }

        if(num == candidate)
        {
            count++;
        }
        else
        {
            count--;
        }
    }

    return candidate;
}`,
    lines: [
      { line: 1, code: "int majorityElement(vector<int>& nums)", explanation: "Function taking a reference to the array of numbers and returning an integer.", purpose: "Entry point.", variables: ["nums"], memoryEffect: "Pass-by-reference avoids copying." },
      { line: 3, code: "int candidate = 0;", explanation: "Initializes the candidate variable.", purpose: "Stores our current guess for the majority element.", variables: ["candidate"], memoryEffect: "O(1) memory." },
      { line: 4, code: "int count = 0;", explanation: "Initializes the count variable.", purpose: "Tracks the net 'votes' for the current candidate.", variables: ["count"], memoryEffect: "O(1) memory." },
      { line: 6, code: "for(int num : nums)", explanation: "Iterates sequentially through every number in the array.", purpose: "Traverse the data.", variables: ["num", "nums"], memoryEffect: "O(1) iterator." },
      { line: 8, code: "if(count == 0)", explanation: "Checks if the current candidate has been entirely cancelled out.", purpose: "Identify when to pick a new candidate.", variables: ["count"], memoryEffect: "Read operation." },
      { line: 10, code: "candidate = num;", explanation: "Assigns the current number as the new candidate.", purpose: "Reset the guess.", variables: ["candidate", "num"], memoryEffect: "Write operation." },
      { line: 13, code: "if(num == candidate)", explanation: "Checks if the current number is the same as our candidate.", purpose: "Determine vote direction.", variables: ["num", "candidate"], memoryEffect: "Read operation." },
      { line: 15, code: "count++;", explanation: "Increments the count.", purpose: "Vote FOR the candidate.", variables: ["count"], memoryEffect: "Modify operation." },
      { line: 19, code: "count--;", explanation: "Decrements the count.", purpose: "Vote AGAINST the candidate (cancellation).", variables: ["count"], memoryEffect: "Modify operation." },
      { line: 23, code: "return candidate;", explanation: "Returns the final surviving candidate.", purpose: "Output result.", variables: ["candidate"], memoryEffect: "Return." }
    ]
  },
  visualizerPath: "/arrays/moore-voting/visualizer"
};