import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  KanbanSquare,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { HeroBackgroundVideo } from "@/components/landing/hero-background-video";
import { HomeMotion } from "@/components/landing/home-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Capture the idea",
    description: "Answer five guided questions about users, problem, and deadline.",
  },
  {
    icon: Sparkles,
    title: "Generate a brief",
    description: "Get objectives, features, stack, milestones, and risks instantly.",
  },
  {
    icon: KanbanSquare,
    title: "Execute on a board",
    description: "Track Idea → Presentation with a Kanban board and teacher feedback.",
  },
];

const WORKFLOW = [
  "Idea",
  "Analysis",
  "Design",
  "Development",
  "Testing",
  "Presentation",
];

export default function HomePage() {
  return (
    <div className="home-page page-enter relative overflow-hidden">
      <HomeMotion />

      <section className="home-hero relative isolate min-h-[min(94vh,54rem)] overflow-hidden">
        <HeroBackgroundVideo />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-7">
            <p className="home-enter home-enter--badge glass hero-text-shadow inline-flex items-center gap-2 rounded-full border border-[#00CFFF]/30 px-3 py-1.5 text-xs font-medium tracking-wide text-[#00D5FF] uppercase">
              <ClipboardList className="size-3.5" aria-hidden />
              Student project studio
            </p>

            <div className="space-y-5">
              <h1 className="home-enter home-enter--heading font-heading text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                <span className="gradient-heading">AI Project Lab</span>
              </h1>
              <p className="home-enter home-enter--description hero-text-shadow max-w-2xl text-lg leading-relaxed text-[#F1F6FF] text-pretty sm:text-xl">
                Turn a rough idea into a defendable academic project — brief,
                workflow, tasks, and teacher feedback in one place.
              </p>
              <div className="space-y-1">
                <p className="home-enter home-enter--translation-fr hero-text-shadow text-sm text-[#D0E2F5]" lang="fr">
                  De l’idée au projet réel — interface prête pour le français et
                  l’arabe.
                </p>
                <p className="home-enter home-enter--translation-ar hero-text-shadow text-sm text-[#D0E2F5]" lang="ar" dir="rtl">
                  من الفكرة إلى مشروع جاهز للعرض — واجهة تدعم العربية والفرنسية.
                </p>
              </div>
            </div>

            <div className="home-enter home-enter--cta flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/create"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "home-cta-primary blue-glow h-11 gap-2 px-5 text-base"
                )}
              >
                Create your project
                <ArrowRight className="home-cta-arrow size-4" aria-hidden />
              </Link>
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "home-cta-secondary glass-button h-11 px-5 text-base hover:border-[#00CFFF]/60 hover:bg-[#1677FF]/15"
                )}
              >
                View dashboard
              </Link>
            </div>
          </div>

          <div className="home-workflow-shell w-full max-w-md">
            <aside className="home-enter home-enter--workflow home-workflow-card home-cursor-glow workflow-card relative w-full overflow-hidden p-5">
              <span className="blue-hairline absolute inset-x-0 top-0 h-px" aria-hidden />
              <div className="flex items-center justify-between gap-3">
                <p className="section-eyebrow">Workflow</p>
                <span className="rounded-full border border-[#1677FF]/25 bg-white/[0.06] px-2 py-0.5 text-xs font-semibold tracking-wide text-[#00D5FF]">
                  <span aria-hidden="true" data-home-count="6">06</span>
                  <span className="sr-only">6</span> STAGES
                </span>
              </div>
              <ol className="mt-5 space-y-3">
                {WORKFLOW.map((label, index) => (
                  <li key={label} className="relative flex items-center gap-3">
                    {index < WORKFLOW.length - 1 ? (
                      <span
                        className="absolute left-[13px] top-8 h-[18px] w-px bg-gradient-to-b from-[#1677FF]/60 to-transparent"
                        aria-hidden
                      />
                    ) : null}
                    <span className="home-step-number accent-gradient relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white shadow-[0_0_12px_-6px_rgba(0,207,255,0.65)] ring-1 ring-inset ring-white/30">
                      {index + 1}
                    </span>
                    <span className="workflow-row flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-2 text-sm font-medium text-[#F1F6FF]">
                      {label}
                      <span className="text-xs tracking-wide text-[#B8D9FF] uppercase">
                        step {index + 1}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="lab-grid relative isolate overflow-hidden">
        <div className="lab-orb pointer-events-none absolute -left-24 top-0 size-80 rounded-full opacity-50 blur-3xl" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="home-reveal mb-10 max-w-2xl">
            <p className="section-eyebrow mb-3">One workspace, idea to presentation</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#F1F6FF] sm:text-4xl">
              Built for classroom delivery
            </h2>
            <p className="mt-3 text-muted-foreground">
              One composition from idea to presentation — no cluttered dashboards
              on day one.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <li
                key={step.title}
                className="home-reveal home-feature-card home-cursor-glow glass-card glass-panel--interactive relative overflow-hidden p-5"
              >
                <span className="blue-hairline absolute inset-x-0 top-0 h-px opacity-60" aria-hidden />
                <span className="home-feature-icon mb-4 flex size-11 items-center justify-center rounded-xl bg-white/[0.05] text-[#00D5FF] shadow-[0_0_22px_-10px_rgba(0,207,255,0.9)] ring-1 ring-inset ring-[#1677FF]/25">
                  <step.icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading text-base font-semibold text-[#F1F6FF]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
