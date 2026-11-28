import type { ProjectBrief } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface BriefViewProps {
  brief: ProjectBrief;
}

export function BriefView({ brief }: BriefViewProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Problem statement</CardTitle>
          <CardDescription>AI-generated project framing</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-muted-foreground">
            {brief.problemStatement}
          </p>
        </CardContent>
      </Card>

      <Section title="Objectives" items={brief.objectives} />
      <Section title="Target users" items={brief.targetUsers} />
      <Section title="Features" items={brief.features} />
      <Section title="Pages" items={brief.pages} />

      <Card>
        <CardHeader>
          <CardTitle>Recommended stack</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {brief.recommendedStack.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {brief.risks.map((risk) => (
            <div key={risk.title} className="rounded-lg border border-[#1677FF]/15 glass p-3">
              <p className="font-medium">{risk.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Mitigation: {risk.mitigation}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {brief.milestones.map((milestone) => (
              <li
                key={milestone.title}
                className="rounded-xl border border-[#1677FF]/15 glass p-3"
              >
                <p className="text-xs font-medium tracking-wide text-primary uppercase">
                  Week {milestone.week}
                </p>
                <p className="mt-1 font-medium">{milestone.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-muted-foreground">
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/25 shadow-[0_0_8px_rgba(0,207,255,0.9)]"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
