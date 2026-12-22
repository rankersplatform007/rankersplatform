export interface NeetTestUnitMeta {
  number: number;
  name: string;
  count: number;
  topics: string;
}

export interface NeetCbtQuestion {
  id: number;
  unitNumber: number;
  unitName: string;
  unitQuestionNumber: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface NeetCbtTestMeta {
  id: string;
  shortBadge: string;
  subjectLabel: string;
  title: string;
  author: string;
  date: string;
  totalQuestions: number;
  maxMarks: number;
  durationMinutes: number;
  markingScheme: string;
  extraNote?: string;
  units: NeetTestUnitMeta[];
}
