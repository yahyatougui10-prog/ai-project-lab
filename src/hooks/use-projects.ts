"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import type { Project, Task, TeacherFeedback, WorkflowStage } from "@/lib/types";
import {
  createId,
  deleteProject as deleteProjectStorage,
  getProject as getProjectStorage,
  getProjects,
  resetStore,
  upsertProject,
} from "@/lib/storage";
import { computeProgress, inferStageFromTasks, sortProjects } from "@/lib/project-utils";

interface UseProjectsState {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
}

export function useProjects() {
  const [state, setState] = useState<UseProjectsState>({
    projects: [],
    isLoading: true,
    error: null,
  });

  const refresh = useCallback(() => {
    try {
      const projects = sortProjects(getProjects());
      setState({ projects, isLoading: false, error: null });
    } catch {
      setState({
        projects: [],
        isLoading: false,
        error: "Unable to load projects from local storage.",
      });
    }
  }, []);

  useEffect(() => {
    startTransition(() => {
      refresh();
    });
  }, [refresh]);

  const saveProject = useCallback(
    (project: Project) => {
      const saved = upsertProject({
        ...project,
        updatedAt: new Date().toISOString(),
      });
      refresh();
      return saved;
    },
    [refresh]
  );

  const removeProject = useCallback(
    (id: string) => {
      deleteProjectStorage(id);
      refresh();
    },
    [refresh]
  );

  const resetDemo = useCallback(() => {
    resetStore();
    refresh();
  }, [refresh]);

  return {
    ...state,
    refresh,
    saveProject,
    removeProject,
    resetDemo,
  };
}

export function useProject(id: string) {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(() => {
    try {
      const found = getProjectStorage(id);
      if (!found) {
        setProject(null);
        setError("Project not found.");
        setIsLoading(false);
        return;
      }
      setProject(found);
      setError(null);
      setIsLoading(false);
    } catch {
      setProject(null);
      setError("Unable to load this project.");
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    startTransition(() => {
      refresh();
    });
  }, [refresh]);

  const persist = useCallback((next: Project) => {
    const saved = upsertProject({
      ...next,
      updatedAt: new Date().toISOString(),
    });
    setProject(saved);
    setError(null);
    return saved;
  }, []);

  const updateStage = useCallback(
    (stage: WorkflowStage) => {
      if (!project) return;
      persist({ ...project, stage });
    },
    [persist, project]
  );

  const addTask = useCallback(
    (input: { title: string; description: string; priority: Task["priority"] }) => {
      if (!project) return;
      const timestamp = new Date().toISOString();
      const task: Task = {
        id: createId("task"),
        title: input.title.trim(),
        description: input.description.trim(),
        status: "todo",
        priority: input.priority,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      const tasks = [task, ...project.tasks];
      persist({
        ...project,
        tasks,
        stage: inferStageFromTasks(tasks),
      });
    },
    [persist, project]
  );

  const updateTask = useCallback(
    (
      taskId: string,
      patch: Partial<Pick<Task, "title" | "description" | "priority" | "status">>
    ) => {
      if (!project) return;
      const tasks = project.tasks.map((task) =>
        task.id === taskId
          ? { ...task, ...patch, updatedAt: new Date().toISOString() }
          : task
      );
      persist({
        ...project,
        tasks,
        stage: inferStageFromTasks(tasks),
      });
    },
    [persist, project]
  );

  const moveTask = useCallback(
    (taskId: string, status: Task["status"]) => {
      updateTask(taskId, { status });
    },
    [updateTask]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      if (!project) return;
      const tasks = project.tasks.filter((task) => task.id !== taskId);
      persist({
        ...project,
        tasks,
        stage: inferStageFromTasks(tasks),
      });
    },
    [persist, project]
  );

  const addFeedback = useCallback(
    (input: { author: string; message: string }) => {
      if (!project) return;
      const entry: TeacherFeedback = {
        id: createId("fb"),
        author: input.author.trim() || "Teacher",
        message: input.message.trim(),
        createdAt: new Date().toISOString(),
      };
      persist({
        ...project,
        feedback: [entry, ...project.feedback],
      });
    },
    [persist, project]
  );

  return {
    project,
    isLoading,
    error,
    progress: project ? computeProgress(project.tasks) : 0,
    refresh,
    persist,
    updateStage,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    addFeedback,
  };
}
