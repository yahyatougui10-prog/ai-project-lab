import type { AppStore, Project } from "@/lib/types";

const STORE_VERSION = 1;

const now = "2026-11-20T10:00:00.000Z";

export function createSeedStore(): AppStore {
  const demoProject: Project = {
    id: "proj_demo_campus_connect",
    title: "CampusConnect — Peer Study Matcher",
    answers: {
      idea: "A bilingual web app that matches university students for study groups by course, schedule, and preferred language (FR/AR).",
      targetUsers: "Undergraduate students in Moroccan universities preparing for midterms and finals.",
      problem: "Students struggle to find reliable study partners with compatible schedules and language preferences.",
      platform: "web",
      deadline: "2026-12-20",
    },
    brief: {
      problemStatement:
        "Many students waste time searching chat groups for study partners. Schedules collide, language barriers slow collaboration, and last-minute cramming becomes the default. CampusConnect turns course enrollment and availability into matched study circles.",
      objectives: [
        "Match students by course, availability, and language preference",
        "Reduce time-to-find a study partner under 5 minutes",
        "Support French and Arabic UI labels for campus inclusivity",
        "Provide a lightweight dashboard for sessions and reminders",
      ],
      targetUsers: [
        "First- and second-year undergraduates",
        "Students revising for shared exams",
        "Campus clubs coordinating peer tutoring",
      ],
      features: [
        "Course-based matching quiz",
        "Weekly availability calendar",
        "Language preference (FR / AR / mixed)",
        "Study session requests and confirmations",
        "Progress checklist per course",
        "Teacher observation notes (read-only for students)",
      ],
      pages: [
        "Landing / Welcome",
        "Onboarding preferences",
        "Match results",
        "Session planner",
        "My study groups",
        "Profile & language settings",
      ],
      recommendedStack: [
        "Next.js + TypeScript",
        "Tailwind CSS + shadcn/ui",
        "PostgreSQL (or localStorage for MVP)",
        "Auth.js for campus SSO later",
        "Resend for email reminders",
      ],
      milestones: [
        {
          title: "Discovery & brief",
          description: "Finalize problem statement, personas, and success metrics.",
          week: 1,
        },
        {
          title: "UX wireframes",
          description: "Design onboarding, matching, and session planner flows.",
          week: 2,
        },
        {
          title: "MVP matching",
          description: "Implement preference form and rule-based matching.",
          week: 3,
        },
        {
          title: "Sessions & polish",
          description: "Add session requests, bilingual labels, and demo script.",
          week: 4,
        },
      ],
      risks: [
        {
          title: "Cold start (few users)",
          mitigation: "Seed demo cohorts per course and allow manual invites.",
        },
        {
          title: "Schedule conflicts",
          mitigation: "Offer partial overlaps and async study checklists.",
        },
        {
          title: "Language mismatch",
          mitigation: "Require explicit language preference and mixed-mode option.",
        },
      ],
    },
    stage: "development",
    tasks: [
      {
        id: "task_demo_1",
        title: "Finalize bilingual onboarding copy",
        description: "Write FR/EN labels for preference questions and validate tone with classmates.",
        status: "done",
        priority: "high",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "task_demo_2",
        title: "Build matching preference form",
        description: "Collect course, availability windows, and language preference.",
        status: "done",
        priority: "high",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "task_demo_3",
        title: "Implement match scoring rules",
        description: "Score candidates by shared courses, overlap hours, and language fit.",
        status: "in_progress",
        priority: "high",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "task_demo_4",
        title: "Design session planner UI",
        description: "Wireframe calendar slots and confirmation states for mobile.",
        status: "in_progress",
        priority: "medium",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "task_demo_5",
        title: "Prepare presentation demo script",
        description: "Storyboard a 3-minute walkthrough for the jury defense.",
        status: "todo",
        priority: "medium",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "task_demo_6",
        title: "Write test cases for matching edge cases",
        description: "Cover empty cohorts, single match, and bilingual mixed groups.",
        status: "todo",
        priority: "low",
        createdAt: now,
        updatedAt: now,
      },
    ],
    feedback: [
      {
        id: "fb_demo_1",
        author: "Prof. Amrani",
        message:
          "Strong problem framing. Clarify how you measure “successful match” before the mid-review. Consider adding a short Arabic summary on the landing page.",
        createdAt: "2026-11-18T14:30:00.000Z",
      },
      {
        id: "fb_demo_2",
        author: "TA — Sara K.",
        message:
          "Nice milestone plan. The Kanban looks balanced — try to finish matching rules this week so design can lock the planner UI.",
        createdAt: "2026-11-22T09:15:00.000Z",
      },
    ],
    createdAt: now,
    updatedAt: "2026-11-25T16:00:00.000Z",
  };

  return {
    version: STORE_VERSION,
    seeded: true,
    projects: [demoProject],
  };
}
