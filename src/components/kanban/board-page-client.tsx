"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useProject } from "@/hooks/use-projects";
import { KanbanBoard } from "@/components/kanban/kanban-board";
import { ErrorState } from "@/components/states/error-state";
import { LoadingState } from "@/components/states/loading-state";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface BoardPageClientProps {
  id: string;
}

export function BoardPageClient({ id }: BoardPageClientProps) {
  const {
    project,
    isLoading,
    error,
    progress,
    refresh,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
  } = useProject(id);

  if (isLoading) {
    return <LoadingState label="Loading Kanban board…" />;
  }

  if (error || !project) {
    return (
      <ErrorState
        title="Board unavailable"
        message={error ?? "Project not found."}
        action={
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={refresh}>
              Retry
            </Button>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Dashboard
            </Link>
          </div>
        }
      />
    );
  }

  return (
    <div className="page-enter space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <Link
            href={`/projects/${project.id}`}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "w-fit gap-1.5 px-2"
            )}
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to project
          </Link>
          <div>
            <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="gradient-heading">{project.title}</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Kanban board · {progress}% complete
            </p>
          </div>
        </div>
        <div className="w-full max-w-xs">
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-medium text-foreground">{progress}%</span>
          </div>
          <Progress value={progress} aria-label={`Board progress ${progress}%`} />
        </div>
      </div>

      <KanbanBoard
        tasks={project.tasks}
        onAdd={addTask}
        onUpdate={updateTask}
        onMove={moveTask}
        onDelete={deleteTask}
      />
    </div>
  );
}
