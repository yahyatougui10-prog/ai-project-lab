import type { Project, Task, TaskStatus, WorkflowStage } from "@/lib/types";
import { WORKFLOW_STAGES } from "@/lib/types";

export function computeProgress(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const done = tasks.filter((task) => task.status === "done").length;
  return Math.round((done / tasks.length) * 100);
}

export function stageIndex(stage: WorkflowStage): number {
  return WORKFLOW_STAGES.findIndex((item) => item.id === stage);
}

export function inferStageFromTasks(tasks: Task[]): WorkflowStage {
  const progress = computeProgress(tasks);
  if (progress === 0) return "idea";
  if (progress < 20) return "analysis";
  if (progress < 40) return "design";
  if (progress < 70) return "development";
  if (progress < 90) return "testing";
  return "presentation";
}

export function countByStatus(tasks: Task[]): Record<TaskStatus, number> {
  return {
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };
}

export function formatDate(value: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}
