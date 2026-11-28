"use client";

import { useMemo, useState } from "react";
import {
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";
import { TASK_COLUMNS } from "@/lib/types";
import { EmptyState } from "@/components/states/empty-state";
import { TaskDialog } from "@/components/kanban/task-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface KanbanBoardProps {
  tasks: Task[];
  onAdd: (input: {
    title: string;
    description: string;
    priority: TaskPriority;
  }) => void;
  onUpdate: (
    taskId: string,
    patch: Partial<Pick<Task, "title" | "description" | "priority" | "status">>
  ) => void;
  onMove: (taskId: string, status: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: "bg-[#1677FF]/12 text-[#D0E2F5] ring-1 ring-inset ring-[#1677FF]/25",
  medium: "bg-[#00CFFF]/12 text-[#00D5FF] ring-1 ring-inset ring-[#00CFFF]/25",
  high: "bg-[#4E9BFF]/18 text-[#F1F6FF] ring-1 ring-inset ring-[#4E9BFF]/35",
};

const STATUS_ORDER: TaskStatus[] = ["todo", "in_progress", "done"];

export function KanbanBoard({
  tasks,
  onAdd,
  onUpdate,
  onMove,
  onDelete,
}: KanbanBoardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  const grouped = useMemo(() => {
    return STATUS_ORDER.reduce(
      (acc, status) => {
        acc[status] = tasks.filter((task) => task.status === status);
        return acc;
      },
      {} as Record<TaskStatus, Task[]>
    );
  }, [tasks]);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(task: Task) {
    setEditing(task);
    setDialogOpen(true);
  }

  function handleSubmit(values: {
    title: string;
    description: string;
    priority: TaskPriority;
  }) {
    if (editing) {
      onUpdate(editing.id, values);
    } else {
      onAdd(values);
    }
  }

  function neighborStatus(status: TaskStatus, direction: -1 | 1) {
    const index = STATUS_ORDER.indexOf(status);
    return STATUS_ORDER[index + direction];
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-semibold tracking-tight">
            Task board
          </h2>
          <p className="text-sm text-muted-foreground" lang="fr">
            Tableau Kanban — ajouter, éditer, déplacer, supprimer
          </p>
        </div>
        <Button type="button" onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" aria-hidden />
          Add task
        </Button>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Break your brief into actionable tasks and move them across the board."
          action={
            <Button type="button" onClick={openCreate} className="gap-1.5">
              <Plus className="size-4" aria-hidden />
              Create first task
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {TASK_COLUMNS.map((column) => (
            <section
              key={column.id}
              aria-labelledby={`column-${column.id}`}
              className="glass flex min-h-64 flex-col rounded-2xl border border-[#1677FF]/15"
            >
              <header className="flex items-center justify-between gap-2 border-b border-[#1677FF]/12 px-3 py-2.5">
                <div>
                  <h3
                    id={`column-${column.id}`}
                    className="text-sm font-semibold"
                  >
                    {column.label}
                  </h3>
                  <p className="text-xs text-muted-foreground" lang="fr">
                    {column.labelFr}
                  </p>
                </div>
                <Badge variant="secondary">{grouped[column.id].length}</Badge>
              </header>

              <ul className="flex flex-1 flex-col gap-2 p-2">
                {grouped[column.id].length === 0 ? (
                  <li className="glass rounded-lg border border-dashed border-[#1677FF]/20 px-3 py-6 text-center text-xs text-muted-foreground">
                    Empty column
                  </li>
                ) : (
                  grouped[column.id].map((task) => {
                    const prev = neighborStatus(task.status, -1);
                    const next = neighborStatus(task.status, 1);
                    return (
                      <li key={task.id}>
                        <article
                          className={cn(
                            "glass-card rounded-xl border border-[#1677FF]/15 p-3 outline-none transition-all duration-200 hover:border-primary/30 hover:shadow-[0_0_0_1px_rgba(0,207,255,0.1),0_16px_35px_-22px_rgba(22,119,255,0.7)] focus-within:ring-2 focus-within:ring-primary/30"
                          )}
                        >
                          <div className="mb-2 flex items-start justify-between gap-2">
                            <h4 className="text-sm font-medium leading-snug">
                              {task.title}
                            </h4>
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                render={
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-xs"
                                    aria-label={`Actions for ${task.title}`}
                                  />
                                }
                              >
                                <MoreHorizontal className="size-3.5" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => openEdit(task)}>
                                  <Pencil className="size-3.5" />
                                  Edit
                                </DropdownMenuItem>
                                {prev ? (
                                  <DropdownMenuItem
                                    onClick={() => onMove(task.id, prev)}
                                  >
                                    <ArrowLeft className="size-3.5" />
                                    Move to {TASK_COLUMNS.find((c) => c.id === prev)?.label}
                                  </DropdownMenuItem>
                                ) : null}
                                {next ? (
                                  <DropdownMenuItem
                                    onClick={() => onMove(task.id, next)}
                                  >
                                    <ArrowRight className="size-3.5" />
                                    Move to {TASK_COLUMNS.find((c) => c.id === next)?.label}
                                  </DropdownMenuItem>
                                ) : null}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => onDelete(task.id)}
                                >
                                  <Trash2 className="size-3.5" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          {task.description ? (
                            <p className="mb-3 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                              {task.description}
                            </p>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "rounded-md px-1.5 py-0.5 text-xs font-medium tracking-wide uppercase",
                                PRIORITY_STYLES[task.priority]
                              )}
                            >
                              {task.priority}
                            </span>
                            <div className="ms-auto flex gap-1">
                              {prev ? (
                                <Button
                                  type="button"
                                  size="icon-xs"
                                  variant="outline"
                                  aria-label={`Move ${task.title} left`}
                                  onClick={() => onMove(task.id, prev)}
                                >
                                  <ArrowLeft className="size-3" />
                                </Button>
                              ) : null}
                              {next ? (
                                <Button
                                  type="button"
                                  size="icon-xs"
                                  variant="outline"
                                  aria-label={`Move ${task.title} right`}
                                  onClick={() => onMove(task.id, next)}
                                >
                                  <ArrowRight className="size-3" />
                                </Button>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      </li>
                    );
                  })
                )}
              </ul>
            </section>
          ))}
        </div>
      )}

      <TaskDialog
        key={editing?.id ?? (dialogOpen ? "create" : "closed")}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={editing ? "edit" : "create"}
        initial={editing}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
