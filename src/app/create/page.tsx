import type { Metadata } from "next";
import { Suspense } from "react";
import { Sparkles } from "lucide-react";
import { ProjectWizard } from "@/components/wizard/project-wizard";
import { LoadingState } from "@/components/states/loading-state";

export const metadata: Metadata = {
  title: "Create project",
};

export default function CreatePage() {
  return (
    <div className="lab-grid page-enter relative isolate flex-1 overflow-hidden">
      <div className="lab-orb pointer-events-none absolute -left-32 top-10 size-96 rounded-full opacity-50 blur-3xl" aria-hidden />
      <div className="lab-orb pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full opacity-30 blur-3xl" aria-hidden />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 max-w-2xl space-y-2">
          <p className="section-eyebrow flex items-center gap-2">
            <Sparkles className="size-3.5" aria-hidden />
            Intelligent workspace
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-heading">Project creation wizard</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Five questions. One AI brief. Your Kanban board starts ready for
            action.
          </p>
        </div>

        <Suspense fallback={<LoadingState label="Loading wizard…" />}>
          <ProjectWizard />
        </Suspense>
      </div>
    </div>
  );
}
