import type { Project } from "@/lib/types";
import { countByStatus } from "@/lib/project-utils";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProgressSummaryProps {
  project: Project;
  progress: number;
}

export function ProgressSummary({ project, progress }: ProgressSummaryProps) {
  const counts = countByStatus(project.tasks);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress</CardTitle>
        <CardDescription>
          Based on completed Kanban tasks for this project.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-2 flex items-end justify-between gap-3">
            <p className="font-heading text-3xl font-semibold tracking-tight">
              {progress}%
            </p>
            <p className="text-sm text-muted-foreground">
              {counts.done}/{project.tasks.length} tasks done
            </p>
          </div>
          <Progress value={progress} aria-label={`Overall progress ${progress}%`} />
        </div>
        <dl className="grid grid-cols-3 gap-2 text-center">
          <Stat label="To do" value={counts.todo} />
          <Stat label="In progress" value={counts.in_progress} />
          <Stat label="Done" value={counts.done} />
        </dl>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass rounded-lg border border-[#1677FF]/15 px-2 py-3">
      <dt className="text-xs tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-lg font-semibold">{value}</dd>
    </div>
  );
}
