export interface CodeLineExplanation {
  line: number;
  code: string;
  explanation: string;
  purpose: string;
  variables: string[];
  memoryEffect: string;
  timeComplexity?: string;
}

export interface DryRunStep {
  stepNumber: number;
  description: string;
  formula: string;
  calculation: string;
  stateChange: string;
}

export interface AlgorithmModuleData {
  id: string;
  title: string;
  category: string;
  complexities?: {
    time: string;
    space: string;
  };
  overview: {
    whatIsIt: string;
    whyUseful: string;
    whenToUse: string;
    realWorldApplications: string[];
    advantages: string[];
    limitations: string[];
    example: {
      input: string;
      output: string;
      explanation: string;
    };
  };
  theory: {
    concept: string;
    mathematicalExplanation: string;
    cumulativeSums: string;
    visualDiagramData: string; // Could be SVG or text representation
    rangeQueryExplanation: string;
  };
  dryRun: DryRunStep[];
  codeExplanation: {
    language: string;
    code: string;
    lines: CodeLineExplanation[];
  };
  visualizerPath: string; // The path to the custom visualizer component
}
