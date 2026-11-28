"use client";

import Link from "next/link";
import { Plus, RotateCcw, Sparkles } from "lucide-react";
import { useProjects } from "@/hooks/use-projects";
import { ProjectCard } from "@/components/dashboard/project-card";
import { WorkflowSteps } from "@/components/dashboard/workflow-steps";
import { DashboardInsights } from "@/components/dashboard/dashboard-insights";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { LoadingState } from "@/components/states/loading-state";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DashboardClient() {
  const { projects, isLoading, error, refresh, resetDemo } = useProjects();
  const currentStage = projects[0]?.stage ?? "idea";

  return (
    <div className="page-enter grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <DashboardSidebar />

      <div className="min-w-0 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="section-eyebrow flex items-center gap-2">
              <Sparkles className="size-3.5" aria-hidden />
              AI workspace
            </p>
            <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="gradient-heading">Dashboard</span>
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              Follow the academic workflow from idea to presentation. Open any
              project to review the brief, tasks, and teacher feedback.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={resetDemo}
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Reset demo data
            </Button>
            <Link
              href="/create"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-1.5 shadow-[0_0_24px_-10px_rgba(22,119,255,0.9)]"
              )}
            >
              <Plus className="size-3.5" aria-hidden />
              Create your project
            </Link>
          </div>
        </div>

        {!isLoading && !error ? (
          <DashboardInsights projects={projects} />
        ) : null}

        <section id="workflow" className="space-y-3" aria-labelledby="workflow-heading">
          <div>
            <p className="section-eyebrow mb-1">Delivery pipeline</p>
            <h2 id="workflow-heading" className="font-heading text-lg font-semibold text-[#F1F6FF]">
              Workflow
            </h2>
            <p className="text-sm text-muted-foreground">
              Idea → Analysis → Design → Development → Testing → Presentation
            </p>
          </div>
          <div className="glass-panel relative overflow-hidden p-4">
            <span className="blue-hairline absolute inset-x-0 top-0 h-px opacity-70" aria-hidden />
            <WorkflowSteps current={currentStage} />
          </div>
        </section>

        <section id="projects" className="space-y-4" aria-labelledby="projects-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="projects-heading" className="font-heading text-lg font-semibold text-[#F1F6FF]">
              Your projects
            </h2>
            {projects.length > 0 ? (
              <span className="rounded-full border border-[#1677FF]/25 bg-[#1677FF]/10 px-2.5 py-1 text-xs font-medium text-[#00D5FF]">
                {projects.length} total
              </span>
            ) : null}
          </div>

          {isLoading ? (
            <LoadingState label="Loading projects from local storage…" />
          ) : null}

          {error ? (
            <ErrorState
              message={error}
              action={
                <Button type="button" variant="outline" size="sm" onClick={refresh}>
                  Try again
                </Button>
              }
            />
          ) : null}

          {!isLoading && !error && projects.length === 0 ? (
            <EmptyState
              title="No projects yet"
              description="Create your first project or restore the seeded CampusConnect demo."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Link href="/create" className={cn(buttonVariants({ size: "sm" }))}>
                    Create your project
                  </Link>
                  <Button type="button" variant="outline" size="sm" onClick={resetDemo}>
                    Load demo data
                  </Button>
                </div>
              }
            />
          ) : null}

          {!isLoading && !error && projects.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
