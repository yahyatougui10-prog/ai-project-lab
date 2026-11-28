"use client";

import Link from "next/link";
import { ArrowLeft, KanbanSquare } from "lucide-react";
import { useProject } from "@/hooks/use-projects";
import { WorkflowSteps } from "@/components/dashboard/workflow-steps";
import { BriefView } from "@/components/project/brief-view";
import { FeedbackArea } from "@/components/project/feedback-area";
import { ProgressSummary } from "@/components/project/progress-summary";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { LoadingState } from "@/components/states/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PLATFORM_OPTIONS } from "@/lib/types";
import { formatDate } from "@/lib/project-utils";
import { cn } from "@/lib/utils";

interface ProjectPageClientProps {
  id: string;
}

export function ProjectPageClient({ id }: ProjectPageClientProps) {
  const {
    project,
    isLoading,
    error,
    progress,
    refresh,
    updateStage,
    addFeedback,
  } = useProject(id);

  if (isLoading) {
    return <LoadingState label="Opening project…" />;
  }

  if (error || !project) {
    return (
      <div className="space-y-4">
        <ErrorState
          title="Project unavailable"
          message={error ?? "This project could not be found in local storage."}
          action={
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" size="sm" onClick={refresh}>
                Retry
              </Button>
              <Link
                href="/dashboard"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Back to dashboard
              </Link>
            </div>
          }
        />
        <EmptyState
          title="Missing project"
          description="It may have been cleared from this browser. Create a new one or restore demo data."
          action={
            <Link href="/create" className={cn(buttonVariants({ size: "sm" }))}>
              Create your project
            </Link>
          }
        />
      </div>
    );
  }

  const platform = PLATFORM_OPTIONS.find(
    (item) => item.value === project.answers.platform
  );

  return (
    <div className="page-enter space-y-8">
      <div className="flex flex-col gap-4">
        <Link
          href="/dashboard"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "w-fit gap-1.5 px-2"
          )}
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Dashboard
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{project.stage}</Badge>
              {platform ? <Badge variant="outline">{platform.label}</Badge> : null}
              <Badge variant="outline">
                Due {formatDate(project.answers.deadline)}
              </Badge>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              <span className="gradient-heading">{project.title}</span>
            </h1>
            <p className="max-w-3xl text-muted-foreground">
              {project.answers.idea}
            </p>
          </div>
          <Link
            href={`/projects/${project.id}/board`}
            className={cn(buttonVariants(), "gap-1.5 self-start")}
          >
            <KanbanSquare className="size-4" aria-hidden />
            Open Kanban board
          </Link>
        </div>
      </div>

      <section className="space-y-3" aria-labelledby="stage-heading">
        <div>
          <h2 id="stage-heading" className="font-heading text-lg font-semibold">
            Workflow stage
          </h2>
          <p className="text-sm text-muted-foreground">
            Click a stage to update where this project currently sits.
          </p>
        </div>
        <WorkflowSteps
          current={project.stage}
          interactive
          onSelect={updateStage}
        />
      </section>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <Tabs defaultValue="brief">
          <TabsList>
            <TabsTrigger value="brief">Brief</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="feedback">Teacher feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="brief" className="mt-4">
            <BriefView brief={project.brief} />
          </TabsContent>

          <TabsContent value="tasks" className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {project.tasks.length} tasks · {progress}% complete
              </p>
              <Link
                href={`/projects/${project.id}/board`}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Manage on board
              </Link>
            </div>
            {project.tasks.length === 0 ? (
              <EmptyState
                title="No tasks yet"
                description="Add tasks on the Kanban board to track delivery."
                action={
                  <Link
                    href={`/projects/${project.id}/board`}
                    className={cn(buttonVariants({ size: "sm" }))}
                  >
                    Open board
                  </Link>
                }
              />
            ) : (
              <ul className="space-y-2">
                {project.tasks.map((task) => (
                  <li
                    key={task.id}
                    className="glass-panel flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
                  >
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {task.status.replace("_", " ")} · {task.priority} priority
                      </p>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {task.status.replace("_", " ")}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>

          <TabsContent value="feedback" className="mt-4">
            <FeedbackArea feedback={project.feedback} onAdd={addFeedback} />
          </TabsContent>
        </Tabs>

        <aside className="space-y-4">
          <ProgressSummary project={project} progress={progress} />
          <div className="glass-panel p-4 text-sm">
            <h3 className="font-medium">Wizard answers</h3>
            <dl className="mt-3 space-y-3 text-muted-foreground">
              <div>
                <dt className="text-xs tracking-wide uppercase">Users</dt>
                <dd className="mt-0.5 text-foreground">
                  {project.answers.targetUsers}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide uppercase">Problem</dt>
                <dd className="mt-0.5 text-foreground">{project.answers.problem}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
