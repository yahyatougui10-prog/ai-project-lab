export type Platform =
  | "web"
  | "mobile"
  | "desktop"
  | "iot"
  | "mixed";

export type WorkflowStage =
  | "idea"
  | "analysis"
  | "design"
  | "development"
  | "testing"
  | "presentation";

export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface WizardAnswers {
  idea: string;
  targetUsers: string;
  problem: string;
  platform: Platform;
  deadline: string;
}

export interface ProjectBrief {
  problemStatement: string;
  objectives: string[];
  targetUsers: string[];
  features: string[];
  pages: string[];
  recommendedStack: string[];
  milestones: { title: string; description: string; week: number }[];
  risks: { title: string; mitigation: string }[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherFeedback {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  answers: WizardAnswers;
  brief: ProjectBrief;
  stage: WorkflowStage;
  tasks: Task[];
  feedback: TeacherFeedback[];
  createdAt: string;
  updatedAt: string;
}

export interface AppStore {
  version: number;
  projects: Project[];
  seeded: boolean;
}

export const WORKFLOW_STAGES: {
  id: WorkflowStage;
  label: string;
  labelFr: string;
  description: string;
}[] = [
  {
    id: "idea",
    label: "Idea",
    labelFr: "Idée",
    description: "Capture and refine the project concept",
  },
  {
    id: "analysis",
    label: "Analysis",
    labelFr: "Analyse",
    description: "Clarify problem, users, and goals",
  },
  {
    id: "design",
    label: "Design",
    labelFr: "Conception",
    description: "Structure pages, features, and UX",
  },
  {
    id: "development",
    label: "Development",
    labelFr: "Développement",
    description: "Build features and integrate the stack",
  },
  {
    id: "testing",
    label: "Testing",
    labelFr: "Tests",
    description: "Validate quality and fix issues",
  },
  {
    id: "presentation",
    label: "Presentation",
    labelFr: "Présentation",
    description: "Prepare demo and defense materials",
  },
];

export const PLATFORM_OPTIONS: {
  value: Platform;
  label: string;
  labelFr: string;
}[] = [
  { value: "web", label: "Web app", labelFr: "Application web" },
  { value: "mobile", label: "Mobile app", labelFr: "Application mobile" },
  { value: "desktop", label: "Desktop app", labelFr: "Application bureau" },
  { value: "iot", label: "IoT / Hardware", labelFr: "IoT / Matériel" },
  { value: "mixed", label: "Mixed / Hybrid", labelFr: "Hybride / Mixte" },
];

export const TASK_COLUMNS: {
  id: TaskStatus;
  label: string;
  labelFr: string;
}[] = [
  { id: "todo", label: "To do", labelFr: "À faire" },
  { id: "in_progress", label: "In progress", labelFr: "En cours" },
  { id: "done", label: "Done", labelFr: "Terminé" },
];
