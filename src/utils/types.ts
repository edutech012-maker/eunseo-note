export type Subject = 'korean' | 'english' | 'math' | 'science' | 'history';

export interface SubjectInfo {
  id: Subject;
  label: string;
  emoji: string;
  color: string;
}

export interface FillInTheBlank {
  question: string;
  answer: string;
}

export interface SimilarProblem {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface AnalysisResult {
  topic: string;
  conceptAnalysis: string;
  relatedConcepts: string[];
  unitSummary: string;
  fillInTheBlanks: FillInTheBlank[];
  similarProblems: SimilarProblem[];
}
