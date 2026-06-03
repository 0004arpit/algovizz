import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const sweepLineData: AlgorithmModuleData = {
  id: "sweep-line",
  title: "Sweep Line Algorithm",
  category: "Arrays",
  complexities: {
    time: "O(n log n)",
    space: "O(n)"
  },
  overview: {
    whatIsIt: "Sweep Line Algorithm is a computational geometry algorithm where a conceptual 'line' is swept or moved across a space to solve problems, often involving intervals or segments.",
    whyUseful: "It transforms complex two-dimensional or range-based problems into simple one-dimensional sorted event processing, significantly reducing time complexity.",
    whenToUse: "Use this algorithm when dealing with overlapping intervals, scheduling problems, or finding the maximum number of concurrent events.",
    realWorldApplications: [
      "Meeting room scheduling",
      "Calendar conflicts",
      "Railway scheduling",
      "Flight scheduling",
      "Computational geometry",
      "Range processing"
    ],
    advantages: [
      "Reduces complexity from O(n^2) to O(n log n).",
      "Clean, event-based processing model.",
      "Highly adaptable to various interval problems."
    ],
    limitations: [
      "Requires sorting, which binds the minimum time complexity to O(n log n).",
      "May require extra space O(n) to store the events."
    ],
    example: {
      input: "[1,4], [2,5], [7,9], [3,6]",
      output: "3",
      explanation: "At point 3 (or 4), three intervals overlap: [1,4], [2,5], and [3,6]."
    }
  },
  theory: {
    concept: "The core idea is to convert each interval into two distinct events: a 'Start Event' (+1) and an 'End Event' (-1). By sorting these events by their position, we can process them from left to right as if sweeping a line across a timeline.",
    mathematicalExplanation: "Start Event: (position, +1)\nEnd Event: (position, -1)\n\nWe maintain an `active` counter. When we encounter a Start Event, we increment the counter. When we encounter an End Event, we decrement it. We track the `answer` (maximum overlap) seen at any point.",
    cumulativeSums: "This is essentially a dynamic count of active states. Sorting ensures we process things chronologically. If multiple events occur at the same position, end events (-1) are processed before start events (+1) by default pair sorting. This means adjacent intervals [1,4] and [4,5] won't be counted as overlapping, which is standard for meeting rooms.",
    visualDiagramData: "Intervals: [1,4], [2,5], [3,6]\nEvents:\n(1,+1), (2,+1), (3,+1), (4,-1), (5,-1), (6,-1)\n\nActive Count:\nPos 1: 1\nPos 2: 2\nPos 3: 3\nPos 4: 2\nPos 5: 1\nPos 6: 0",
    rangeQueryExplanation: "Time Complexity: O(n log n) because we must sort 2n events.\nSpace Complexity: O(n) because we store 2 events for each of the n intervals."
  },
  dryRun: [
    { stepNumber: 1, description: "Convert [1,4] to events", formula: "add(1, +1), add(4, -1)", calculation: "events = [(1,1), (4,-1)]", stateChange: "" },
    { stepNumber: 2, description: "Convert [2,5] to events", formula: "add(2, +1), add(5, -1)", calculation: "events = [(1,1), (4,-1), (2,1), (5,-1)]", stateChange: "" },
    { stepNumber: 3, description: "Convert [3,6] to events", formula: "add(3, +1), add(6, -1)", calculation: "events = [(1,1), (4,-1), (2,1), (5,-1), (3,1), (6,-1)]", stateChange: "" },
    { stepNumber: 4, description: "Sort events by position", formula: "sort(events)", calculation: "events = [(1,1), (2,1), (3,1), (4,-1), (5,-1), (6,-1)]", stateChange: "" },
    { stepNumber: 5, description: "Process (1,1)", formula: "active += 1\nanswer = max(answer, active)", calculation: "active = 1\nanswer = 1", stateChange: "active=1, answer=1" },
    { stepNumber: 6, description: "Process (2,1)", formula: "active += 1\nanswer = max(answer, active)", calculation: "active = 2\nanswer = 2", stateChange: "active=2, answer=2" },
    { stepNumber: 7, description: "Process (3,1)", formula: "active += 1\nanswer = max(answer, active)", calculation: "active = 3\nanswer = 3", stateChange: "active=3, answer=3" },
    { stepNumber: 8, description: "Process (4,-1)", formula: "active += -1\nanswer = max(answer, active)", calculation: "active = 2\nanswer = 3", stateChange: "active=2, answer=3" },
    { stepNumber: 9, description: "Process (5,-1)", formula: "active += -1\nanswer = max(answer, active)", calculation: "active = 1\nanswer = 3", stateChange: "active=1, answer=3" },
    { stepNumber: 10, description: "Process (6,-1)", formula: "active += -1\nanswer = max(answer, active)", calculation: "active = 0\nanswer = 3", stateChange: "active=0, answer=3" }
  ],
  codeExplanation: {
    language: "cpp",
    code: `int maxOverlap(vector<pair<int,int>>& intervals)
{
    vector<pair<int,int>> events;

    for(auto& interval : intervals)
    {
        events.push_back({interval.first, 1});
        events.push_back({interval.second, -1});
    }

    sort(events.begin(), events.end());

    int active = 0;
    int answer = 0;

    for(auto& event : events)
    {
        active += event.second;
        answer = max(answer, active);
    }

    return answer;
}`,
    lines: [
      { line: 1, code: "int maxOverlap(vector<pair<int,int>>& intervals)", explanation: "Function taking a list of intervals.", purpose: "Entry point.", variables: ["intervals"], memoryEffect: "Pass-by-reference." },
      { line: 3, code: "vector<pair<int,int>> events;", explanation: "Creates a vector to store the events.", purpose: "Event storage.", variables: ["events"], memoryEffect: "O(N) memory allocated." },
      { line: 5, code: "for(auto& interval : intervals)", explanation: "Loops through each given interval.", purpose: "Event generation.", variables: ["interval"], memoryEffect: "" },
      { line: 7, code: "events.push_back({interval.first, 1});", explanation: "Adds a start event with a +1 weight.", purpose: "Mark start of overlap.", variables: ["events"], memoryEffect: "Appends to vector." },
      { line: 8, code: "events.push_back({interval.second, -1});", explanation: "Adds an end event with a -1 weight.", purpose: "Mark end of overlap.", variables: ["events"], memoryEffect: "Appends to vector." },
      { line: 11, code: "sort(events.begin(), events.end());", explanation: "Sorts events primarily by position. If positions match, usually processes -1 before 1.", purpose: "Chronological ordering.", variables: ["events"], memoryEffect: "In-place or O(log N) sort memory." },
      { line: 13, code: "int active = 0;", explanation: "Counter for currently active overlapping intervals.", purpose: "Running state.", variables: ["active"], memoryEffect: "O(1) memory." },
      { line: 14, code: "int answer = 0;", explanation: "Tracks the maximum active intervals seen.", purpose: "Global maximum.", variables: ["answer"], memoryEffect: "O(1) memory." },
      { line: 16, code: "for(auto& event : events)", explanation: "Process each event in chronological order.", purpose: "Sweeping line.", variables: ["event"], memoryEffect: "" },
      { line: 18, code: "active += event.second;", explanation: "Increments if it's a start event, decrements if it's an end event.", purpose: "Update state.", variables: ["active", "event"], memoryEffect: "" },
      { line: 19, code: "answer = max(answer, active);", explanation: "Updates the maximum overlaps found so far.", purpose: "Track peak.", variables: ["answer", "active"], memoryEffect: "" },
      { line: 22, code: "return answer;", explanation: "Returns the maximum overlaps.", purpose: "Output result.", variables: ["answer"], memoryEffect: "" }
    ]
  },
  visualizerPath: "/arrays/sweep-line/visualizer"
};