import Link from "next/link";
import { ArrowRight, CalendarDays, ListTodo } from "lucide-react";
import type { Project } from "@/lib/types";
import { PLATFORM_OPTIONS, WORKFLOW_STAGES } from "@/lib/types";
import { computeProgress, formatDate } from "@/lib/project-utils";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const progress = computeProgress(project.tasks);
  const stage = WORKFLOW_STAGES.find((item) => item.id === project.stage);
  const platform = PLATFORM_OPTIONS.find(
    (item) => item.value === project.answers.platform
  );

  return (
    <Card className="relative h-full">
      <span className="blue-hairline absolute inset-x-0 top-0 h-px opacity-70" aria-hidden />
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle className="text-lg leading-snug text-[#F1F6FF]">
            {project.title}
          </CardTitle>
          <Badge>{stage?.label ?? project.stage}</Badge>
        </div>
        <CardDescription className="line-clamp-2">
          {project.brief.problemStatement}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-medium text-[#00D5FF] tabular-nums">{progress}%</span>
          </div>
          <Progress value={progress} aria-label={`Project progress ${progress}%`} />
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <ListTodo className="size-3.5" aria-hidden />
            {project.tasks.length} tasks
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" aria-hidden />
            Due {formatDate(project.answers.deadline)}
          </span>
          {platform ? (
            <Badge variant="outline" className="font-normal">
              {platform.label}
            </Badge>
          ) : null}
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <Link
          href={`/projects/${project.id}`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Open project
        </Link>
        <Link
          href={`/projects/${project.id}/board`}
          className={cn(buttonVariants({ size: "sm" }), "gap-1")}
        >
          Kanban
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardFooter>
    </Card>
  );
}
