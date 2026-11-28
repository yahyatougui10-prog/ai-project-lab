import type { AppStore, Project } from "@/lib/types";
import { createSeedStore } from "@/lib/seed";

export const STORAGE_KEY = "ai-project-lab:v1";
export const STORE_VERSION = 1;

function isBrowser() {
  return typeof window !== "undefined";
}

function emptyStore(): AppStore {
  return { version: STORE_VERSION, projects: [], seeded: false };
}

export function readStore(): AppStore {
  if (!isBrowser()) return emptyStore();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createSeedStore();
      writeStore(seeded);
      return seeded;
    }

    const parsed = JSON.parse(raw) as AppStore;
    if (!parsed || parsed.version !== STORE_VERSION || !Array.isArray(parsed.projects)) {
      const seeded = createSeedStore();
      writeStore(seeded);
      return seeded;
    }

    if (!parsed.seeded && parsed.projects.length === 0) {
      const seeded = createSeedStore();
      writeStore(seeded);
      return seeded;
    }

    return parsed;
  } catch {
    const seeded = createSeedStore();
    writeStore(seeded);
    return seeded;
  }
}

export function writeStore(store: AppStore): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getProjects(): Project[] {
  return readStore().projects;
}

export function getProject(id: string): Project | undefined {
  return readStore().projects.find((project) => project.id === id);
}

export function upsertProject(project: Project): Project {
  const store = readStore();
  const index = store.projects.findIndex((item) => item.id === project.id);
  const nextProjects =
    index >= 0
      ? store.projects.map((item, i) => (i === index ? project : item))
      : [project, ...store.projects];

  writeStore({ ...store, projects: nextProjects, seeded: true });
  return project;
}

export function deleteProject(id: string): void {
  const store = readStore();
  writeStore({
    ...store,
    projects: store.projects.filter((project) => project.id !== id),
    seeded: true,
  });
}

export function resetStore(): AppStore {
  const seeded = createSeedStore();
  writeStore(seeded);
  return seeded;
}

export function createId(prefix = "id"): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
