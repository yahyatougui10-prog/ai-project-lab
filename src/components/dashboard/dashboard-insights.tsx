import type { CSSProperties } from "react";
import {
  Activity,
  FolderKanban,
  ListTodo,
  MessageSquareText,
} from "lucide-react";
import type { Project } from "@/lib/types";
import { WORKFLOW_STAGES } from "@/lib/types";
import { computeProgress } from "@/lib/project-utils";

interface DashboardInsightsProps {
  projects: Project[];
}

export function DashboardInsights({ projects }: DashboardInsightsProps) {
  const allTasks = projects.flatMap((project) => project.tasks);
  const completedTasks = allTasks.filter((task) => task.status === "done").length;
  const averageProgress = projects.length
    ? Math.round(
        projects.reduce(
          (sum, project) => sum + computeProgress(project.tasks),
          0
        ) / projects.length
      )
    : 0;
  const feedbackCount = projects.reduce(
    (sum, project) => sum + project.feedback.length,
    0
  );

  const stats = [
    {
      label: "Projects",
      value: String(projects.length),
      caption: "Active workspaces",
      icon: FolderKanban,
    },
    {
      label: "Tasks",
      value: String(allTasks.length),
      caption: `${completedTasks} completed`,
      icon: ListTodo,
    },
    {
      label: "Avg. progress",
      value: `${averageProgress}%`,
      caption: "Across all projects",
      icon: Activity,
    },
    {
      label: "Feedback",
      value: String(feedbackCount),
      caption: "Teacher notes",
      icon: MessageSquareText,
    },
  ];

  const ringStyle = {
    "--ring-angle": `${averageProgress * 3.6}deg`,
  } as CSSProperties;

  return (
    <section id="overview" className="space-y-4" aria-labelledby="overview-heading">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="section-eyebrow mb-1">Live overview</p>
          <h2
            id="overview-heading"
            className="font-heading text-lg font-semibold text-[#F1F6FF]"
          >
            Workspace intelligence
          </h2>
        </div>
        <span className="hidden rounded-full border border-[#1677FF]/25 bg-[#1677FF]/10 px-2.5 py-1 text-xs font-medium text-[#00D5FF] sm:inline-flex">
          Derived from your projects
        </span>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <li
            key={stat.label}
            className="glass-panel glass-panel--interactive relative overflow-hidden p-4"
          >
            <span className="blue-hairline absolute inset-x-0 top-0 h-px opacity-70" aria-hidden />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#D0E2F5] uppercase">
                  {stat.label}
                </p>
                <p className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#F1F6FF] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#D0E2F5]">{stat.caption}</p>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#1677FF]/12 text-[#00D5FF] ring-1 ring-inset ring-[#1677FF]/25">
                <stat.icon className="size-4" aria-hidden />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="glass-panel relative overflow-hidden p-5">
        <span className="blue-hairline absolute inset-x-0 top-0 h-px opacity-70" aria-hidden />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="section-eyebrow">Workflow analytics</p>
            <h3 className="font-heading mt-1 text-base font-semibold text-[#F1F6FF]">
              Stage distribution
            </h3>
          </div>
          <span className="text-xs text-[#D0E2F5]">
            {completedTasks}/{allTasks.length} tasks done
          </span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:items-center">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <div
              className="insight-ring relative size-28 shrink-0 rounded-full"
              style={ringStyle}
              role="img"
              aria-label={`Average project progress ${averageProgress}%`}
            >
              <span className="absolute inset-0 z-10 flex flex-col items-center justify-center">
                <span className="font-heading text-2xl font-bold text-[#F1F6FF] tabular-nums">
                  {averageProgress}%
                </span>
                <span className="text-xs tracking-wide text-[#D0E2F5] uppercase">
                  Average
                </span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#D0E2F5]">
              Completed Kanban tasks across all active workspaces.
            </p>
          </div>

          <ul className="space-y-3">
            {WORKFLOW_STAGES.map((stage) => {
              const count = projects.filter(
                (project) => project.stage === stage.id
              ).length;
              const width = projects.length
                ? Math.max(count > 0 ? 8 : 0, (count / projects.length) * 100)
                : 0;

              return (
                <li key={stage.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5">
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-[#F1F6FF]">
                      {stage.label}
                    </span>
                    <span className="text-xs text-[#D0E2F5] tabular-nums" lang="fr">
                      {stage.labelFr}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-[#00D5FF] tabular-nums">
                    {count}
                  </span>
                  <div className="stage-track col-span-2 h-1.5 overflow-hidden rounded-full">
                    <div
                      className="stage-fill accent-gradient h-full rounded-full shadow-[0_0_12px_rgba(0,207,255,0.55)]"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
