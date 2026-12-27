export type PageView =
  | 'home'
  | 'about'
  | 'tasks'
  | 'task-detail'
  | 'rubric'
  | 'reflection';

export type TaskId =
  | 'task-1'
  | 'task-2'
  | 'task-3'
  | 'task-4'
  | 'task-5'
  | 'task-6';

export interface BundledPdfDocument {
  id: string;
  title: string;
  fileName: string;
  url: string;
  sizeLabel: string;
  pageCount: number;
  submittedDate: string;
  note: string;
}

export interface FolderNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  description: string;
  children?: FolderNode[];
}

export interface ExplorerStep {
  step: number;
  title: string;
  action: string;
  detail: string;
}

export interface AcademicSourceRow {
  id: number;
  source: string;
  type: string;
  tg: number;
  xb: number;
  pp: number;
  kt: number;
  cn: number;
  total: number;
  assessment: string;
}

export interface PromptScenario {
  id: 'cnn' | 'blockchain' | 'philosophy';
  tabLabel: string;
  title: string;
  description: string;
  versions: Array<{
    level: string;
    subtitle: string;
    promptText: string;
    keyTechnique: string;
  }>;
}

export interface CollabToolRow {
  group: string;
  tool: string;
  usage: string;
  evidence: string;
}

export interface SevenDayPlanRow {
  day: string;
  activity: string;
  tool: string;
}

export interface InfographicThemeStat {
  label: string;
  percent: number;
}

export interface InfographicFeedbackRow {
  reviewer: string;
  positive: string;
  issue: string;
  revision: string;
}

export interface EthicsPrinciple {
  number: number;
  title: string;
  statement: string;
  geologyContext: string;
}

export interface EthicsChallenge {
  id: string;
  issue: string;
  policyLink: string;
  solution: string;
}

export interface TaskData {
  id: TaskId;
  number: number;
  code: string;
  assignmentCode: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  objective: string;
  maxPoints: number;
  rubricCriterionId: number;
  keyMethods: string[];
  pdfDocument?: BundledPdfDocument;
  processNotes: string;
  heroImage: string;
  heroAlt: string;
  heroImagePosition?: string;
}

export interface RubricCriterion {
  id: number;
  name: string;
  maxPoints: number;
  linkedView: PageView;
  linkedTaskId?: TaskId;
  levels: {
    1: string;
    2: string;
    3: string;
    4: string;
  };
}

export interface StudentProfile {
  fullName: string;
  shortName: string;
  studentId: string;
  cohort: string;
  major: string;
  school: string;
  email: string;
  courseName: string;
  semester: string;
  assignmentTitle: string;
  gpaTarget: string;
  portraitUrl: string;
  heroImageUrl: string;
}

export interface CareerDirectionItem {
  number: string;
  phase: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ReflectionSections {
  learned: string;
  challenges: string;
  growth: string;
  futureApplication: string;
}
