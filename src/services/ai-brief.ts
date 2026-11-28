import type { Platform, ProjectBrief, WizardAnswers } from "@/lib/types";

/**
 * AI brief generation service.
 * Currently returns realistic mock data. Replace `generateProjectBrief`
 * internals with an API call when a backend model is available.
 */
export interface BriefGenerationInput extends WizardAnswers {
  title?: string;
}

export interface BriefGenerationResult {
  title: string;
  brief: ProjectBrief;
}

const STACK_BY_PLATFORM: Record<Platform, string[]> = {
  web: [
    "Next.js + TypeScript",
    "Tailwind CSS + shadcn/ui",
    "PostgreSQL + Prisma",
    "Auth.js",
    "Vercel hosting",
  ],
  mobile: [
    "React Native + Expo",
    "TypeScript",
    "NativeWind",
    "Supabase (Auth + DB)",
    "EAS Build",
  ],
  desktop: [
    "Electron + React",
    "TypeScript",
    "SQLite",
    "Tailwind CSS",
    "auto-updater",
  ],
  iot: [
    "ESP32 / Arduino firmware",
    "MQTT broker",
    "Node.js gateway API",
    "React dashboard",
    "InfluxDB / Timescale",
  ],
  mixed: [
    "Next.js web dashboard",
    "React Native companion app",
    "Shared TypeScript types",
    "REST / WebSocket API",
    "Cloud database",
  ],
};

function titleFromIdea(idea: string): string {
  const cleaned = idea.trim().replace(/\s+/g, " ");
  if (cleaned.length <= 48) return cleaned;
  const cut = cleaned.slice(0, 48);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function splitList(value: string): string[] {
  return value
    .split(/[,;/]|\band\b|\bet\b/gi)
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 5);
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateProjectBrief(
  input: BriefGenerationInput
): Promise<BriefGenerationResult> {
  // Simulate network / model latency for UX loading states.
  await delay(900 + Math.floor(Math.random() * 500));

  const users = splitList(input.targetUsers);
  const title = input.title?.trim() || titleFromIdea(input.idea);
  const platformLabel =
    input.platform === "web"
      ? "web application"
      : input.platform === "mobile"
        ? "mobile application"
        : input.platform === "desktop"
          ? "desktop application"
          : input.platform === "iot"
            ? "IoT solution"
            : "hybrid product";

  const brief: ProjectBrief = {
    problemStatement: `${input.problem.trim()} The proposed ${platformLabel} addresses this by turning the idea — “${input.idea.trim()}” — into a concrete student deliverable with clear users, scope, and milestones before the deadline (${input.deadline}).`,
    objectives: [
      `Validate the core value of: ${input.idea.trim().slice(0, 80)}`,
      "Define measurable success criteria for the first demo",
      "Ship an MVP that a classmate can use without guidance",
      "Document risks and a realistic delivery plan before the deadline",
    ],
    targetUsers:
      users.length > 0
        ? users
        : [
            input.targetUsers.trim() || "Primary end users described in the brief",
            "Instructors reviewing academic progress",
            "Teammates collaborating on delivery",
          ],
    features: [
      "Guided onboarding that captures user goals",
      "Core workflow matching the stated problem",
      "Simple dashboard with progress visibility",
      "Feedback capture for teacher / mentor review",
      "Exportable project summary for presentation day",
      "Accessible UI with FR/AR-friendly typography",
    ],
    pages: [
      "Landing / introduction",
      "Onboarding / intake",
      "Main workspace",
      "Detail / results view",
      "Settings & profile",
      "Presentation summary",
    ],
    recommendedStack: STACK_BY_PLATFORM[input.platform],
    milestones: [
      {
        title: "Brief & scope lock",
        description: "Confirm problem, users, and out-of-scope items with your teacher.",
        week: 1,
      },
      {
        title: "Design & architecture",
        description: "Wireframe key pages and choose the recommended stack.",
        week: 2,
      },
      {
        title: "MVP implementation",
        description: "Build the primary user flow end-to-end with demo data.",
        week: 3,
      },
      {
        title: "Testing & defense prep",
        description: "Run acceptance checks and rehearse the presentation narrative.",
        week: 4,
      },
    ],
    risks: [
      {
        title: "Scope creep before the deadline",
        mitigation: "Freeze MVP features after week 1 and park extras in a backlog.",
      },
      {
        title: "Unclear user validation",
        mitigation: "Interview 3 target users early and adjust the problem statement.",
      },
      {
        title: "Technical unfamiliarity with the stack",
        mitigation: "Prefer known tools from the recommended stack and time-box spikes.",
      },
    ],
  };

  return { title, brief };
}
