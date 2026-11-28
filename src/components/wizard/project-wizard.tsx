"use client";

import { startTransition, useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from "lucide-react";
import type { Platform, WizardAnswers } from "@/lib/types";
import { PLATFORM_OPTIONS } from "@/lib/types";
import { createId, upsertProject } from "@/lib/storage";
import { generateProjectBrief } from "@/services/ai-brief";
import { toast } from "sonner";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    key: "idea" as const,
    title: "Project idea",
    titleFr: "Idée du projet",
    description: "Describe what you want to build in one or two sentences.",
  },
  {
    key: "targetUsers" as const,
    title: "Target users",
    titleFr: "Utilisateurs cibles",
    description: "Who will use this project? Be specific about the audience.",
  },
  {
    key: "problem" as const,
    title: "Problem",
    titleFr: "Problème",
    description: "What pain or gap does your project solve?",
  },
  {
    key: "platform" as const,
    title: "Platform",
    titleFr: "Plateforme",
    description: "Where should the solution live?",
  },
  {
    key: "deadline" as const,
    title: "Deadline",
    titleFr: "Échéance",
    description: "When must the project be ready for presentation?",
  },
];

const INITIAL: WizardAnswers = {
  idea: "",
  targetUsers: "",
  problem: "",
  platform: "web",
  deadline: "",
};

function defaultDeadline() {
  const date = new Date();
  date.setDate(date.getDate() + 28);
  return date.toISOString().slice(0, 10);
}

export function ProjectWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>(INITIAL);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    startTransition(() => {
      setAnswers((prev) =>
        prev.deadline ? prev : { ...prev, deadline: defaultDeadline() }
      );
    });
  }, []);

  const progress = useMemo(
    () => Math.round(((step + 1) / STEPS.length) * 100),
    [step]
  );

  const current = STEPS[step];

  function validateStep(): boolean {
    const value = answers[current.key];
    if (current.key === "platform") {
      if (!value) {
        setFieldError("Please choose a platform.");
        return false;
      }
      setFieldError(null);
      return true;
    }
    if (current.key === "deadline") {
      if (!answers.deadline) {
        setFieldError("Please choose a deadline.");
        return false;
      }
      const selected = new Date(answers.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selected.getTime()) || selected < today) {
        setFieldError("Deadline must be today or a future date.");
        return false;
      }
      setFieldError(null);
      return true;
    }
    if (typeof value === "string" && value.trim().length < 12) {
      setFieldError("Please write at least 12 characters.");
      return false;
    }
    setFieldError(null);
    return true;
  }

  function goNext() {
    if (!validateStep()) return;
    setStep((value) => Math.min(value + 1, STEPS.length - 1));
  }

  function goBack() {
    setFieldError(null);
    setStep((value) => Math.max(value - 1, 0));
  }

  async function handleGenerate(event: FormEvent) {
    event.preventDefault();
    if (!validateStep()) return;

    setIsGenerating(true);
    setSubmitError(null);

    try {
      const result = await generateProjectBrief(answers);
      const timestamp = new Date().toISOString();
      const project = upsertProject({
        id: createId("proj"),
        title: result.title,
        answers,
        brief: result.brief,
        stage: "analysis",
        tasks: [
          {
            id: createId("task"),
            title: "Review AI brief with teammates",
            description:
              "Confirm problem statement, features, and milestones before coding.",
            status: "todo",
            priority: "high",
            createdAt: timestamp,
            updatedAt: timestamp,
          },
          {
            id: createId("task"),
            title: "Draft first wireframes",
            description: "Sketch the pages listed in the brief.",
            status: "todo",
            priority: "medium",
            createdAt: timestamp,
            updatedAt: timestamp,
          },
          {
            id: createId("task"),
            title: "Set up recommended stack",
            description: result.brief.recommendedStack.slice(0, 3).join(", "),
            status: "todo",
            priority: "medium",
            createdAt: timestamp,
            updatedAt: timestamp,
          },
        ],
        feedback: [],
        createdAt: timestamp,
        updatedAt: timestamp,
      });

      toast.success("Project brief generated", {
        description: "Your AI workspace is ready.",
      });
      router.push(`/projects/${project.id}`);
    } catch {
      setSubmitError(
        "Brief generation failed. Please try again — your answers are still here."
      );
      setIsGenerating(false);
    }
  }

  return (
    <Card className="relative mx-auto w-full max-w-2xl" aria-busy={isGenerating}>
      <span className="blue-hairline pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden />
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-xl">Create your project</CardTitle>
            <CardDescription>
              Step {step + 1} of {STEPS.length} — answer five questions, get a
              full project brief.
            </CardDescription>
          </div>
          <span className="rounded-full bg-[#04122A]/55 px-2.5 py-1 text-xs font-bold text-[#00D5FF] ring-1 ring-inset ring-[#00D5FF]/30">
            {progress}%
          </span>
        </div>
        <Progress value={progress} aria-label={`Wizard progress ${progress}%`} />
        <ol className="flex flex-wrap gap-1.5" aria-hidden>
          {STEPS.map((item, index) => (
            <li
              key={item.key}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                index <= step ? "accent-gradient shadow-[0_0_10px_-2px_rgba(22,119,255,0.9)]" : "bg-white/[0.07] ring-1 ring-inset ring-[#1677FF]/15"
              )}
            />
          ))}
        </ol>
      </CardHeader>

      <CardContent>
        {submitError ? (
          <div className="mb-4">
            <ErrorState
              message={submitError}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmitError(null)}
                >
                  Dismiss
                </Button>
              }
            />
          </div>
        ) : null}

        <form
          id="project-wizard-form"
          className="space-y-4"
          onSubmit={
            step === STEPS.length - 1
              ? handleGenerate
              : (event) => {
                  event.preventDefault();
                  goNext();
                }
          }
          noValidate
        >
          <div className="space-y-1">
            <h2 className="font-heading text-lg font-semibold tracking-tight">
              {current.title}
            </h2>
            <p className="text-sm text-muted-foreground" lang="fr">
              {current.titleFr}
            </p>
            <p className="text-sm text-muted-foreground">{current.description}</p>
          </div>

          {current.key === "idea" ||
          current.key === "targetUsers" ||
          current.key === "problem" ? (
            <div className="space-y-2">
              <Label htmlFor={`wizard-${current.key}`}>{current.title}</Label>
              <Textarea
                id={`wizard-${current.key}`}
                name={current.key}
                value={answers[current.key]}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [current.key]: e.target.value,
                  }))
                }
                rows={5}
                placeholder={
                  current.key === "idea"
                    ? "Ex: An app that helps students find study partners by course and schedule…"
                    : current.key === "targetUsers"
                      ? "Ex: First-year computer science students, tutors, campus clubs…"
                      : "Ex: Students waste hours looking for reliable partners with matching availability…"
                }
                aria-invalid={Boolean(fieldError)}
                aria-describedby={fieldError ? "wizard-field-error" : undefined}
                disabled={isGenerating}
                required
              />
            </div>
          ) : null}

          {current.key === "platform" ? (
            <fieldset className="space-y-3" disabled={isGenerating}>
              <legend className="sr-only">Platform</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PLATFORM_OPTIONS.map((option) => {
                  const selected = answers.platform === option.value;
                  return (
                    <label
                      key={option.value}
                      className={cn(
                        "glass flex cursor-pointer flex-col gap-0.5 rounded-xl border px-3 py-3 transition-all outline-none focus-within:ring-2 focus-within:ring-[#00CFFF]/40",
                        selected
                          ? "border-[#00CFFF]/55 bg-[#1677FF]/12 shadow-[0_0_0_1px_rgba(0,207,255,0.16),0_0_22px_-12px_rgba(0,207,255,0.9)]"
                          : "border-[#1677FF]/18 hover:border-[#1677FF]/35 hover:bg-white/[0.07]"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="platform"
                          value={option.value}
                          checked={selected}
                          onChange={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              platform: option.value as Platform,
                            }))
                          }
                          className="size-4 accent-primary"
                        />
                        <span className="font-medium">{option.label}</span>
                      </span>
                      <span className="ps-6 text-xs text-muted-foreground" lang="fr">
                        {option.labelFr}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {current.key === "deadline" ? (
            <div className="space-y-2">
              <Label htmlFor="wizard-deadline">Deadline</Label>
              <Input
                id="wizard-deadline"
                name="deadline"
                type="date"
                value={answers.deadline}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, deadline: e.target.value }))
                }
                aria-invalid={Boolean(fieldError)}
                aria-describedby={fieldError ? "wizard-field-error" : undefined}
                disabled={isGenerating}
                required
              />
            </div>
          ) : null}

          {fieldError ? (
            <p id="wizard-field-error" className="text-sm text-destructive" role="alert">
              {fieldError}
            </p>
          ) : null}
        </form>
      </CardContent>

      <CardFooter className="justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={goBack}
          disabled={step === 0 || isGenerating}
          className="gap-1.5"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back
        </Button>

        {step < STEPS.length - 1 ? (
          <Button
            type="submit"
            form="project-wizard-form"
            className="gap-1.5"
            disabled={isGenerating}
          >
            Next
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        ) : (
          <Button
            type="submit"
            form="project-wizard-form"
            className="gap-1.5"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Generating brief…
              </>
            ) : (
              <>
                <Sparkles className="size-4" aria-hidden />
                Generate brief
              </>
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
