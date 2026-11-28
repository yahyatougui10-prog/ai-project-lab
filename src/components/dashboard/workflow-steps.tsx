"use client";

import { Check } from "lucide-react";
import type { WorkflowStage } from "@/lib/types";
import { WORKFLOW_STAGES } from "@/lib/types";
import { stageIndex } from "@/lib/project-utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface WorkflowStepsProps {
  current: WorkflowStage;
  onSelect?: (stage: WorkflowStage) => void;
  interactive?: boolean;
}

export function WorkflowSteps({
  current,
  onSelect,
  interactive = false,
}: WorkflowStepsProps) {
  const currentIdx = stageIndex(current);

  return (
    <ol
      className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
      aria-label="Project workflow"
    >
      {WORKFLOW_STAGES.map((stage, index) => {
        const done = index < currentIdx;
        const active = index === currentIdx;
        const content = (
          <>
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ring-1 ring-inset",
                done && "bg-[#04122A]/60 text-[#00D5FF] ring-[#00D5FF]/35",
                active && "accent-gradient text-white ring-[#00D5FF]/45 shadow-[0_0_18px_-5px_rgba(0,213,255,0.9)]",
                !done && !active && "bg-[#04122A]/45 font-bold text-[#D0E2F5] ring-[#1677FF]/20"
              )}
              aria-hidden
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            <span className="min-w-0 text-start">
              <span className="block truncate font-medium text-foreground">
                {stage.label}
              </span>
              <span className="block truncate text-xs text-muted-foreground" lang="fr">
                {stage.labelFr}
              </span>
            </span>
          </>
        );

        return (
          <li key={stage.id}>
            {interactive && onSelect ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => onSelect(stage.id)}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "h-auto w-full justify-start gap-2 rounded-xl border-[#1677FF]/15 px-3 py-2.5",
                  active && "border-[#00CFFF]/50 bg-[#1677FF]/15 shadow-[0_0_22px_-10px_rgba(22,119,255,0.9)]"
                )}
              >
                {content}
              </Button>
            ) : (
              <div
                className={cn(
                  "glass flex w-full items-center gap-2 rounded-xl border border-[#1677FF]/15 px-3 py-2.5 transition-all",
                  active && "border-[#00CFFF]/45 bg-[#1677FF]/15 shadow-[0_0_22px_-10px_rgba(22,119,255,0.9)]"
                )}
                aria-current={active ? "step" : undefined}
              >
                {content}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
