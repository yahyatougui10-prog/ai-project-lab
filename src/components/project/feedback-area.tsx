"use client";

import { useState, type FormEvent } from "react";
import { MessageSquarePlus } from "lucide-react";
import type { TeacherFeedback } from "@/lib/types";
import { formatDate } from "@/lib/project-utils";
import { EmptyState } from "@/components/states/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FeedbackAreaProps {
  feedback: TeacherFeedback[];
  onAdd: (input: { author: string; message: string }) => void;
}

export function FeedbackArea({ feedback, onAdd }: FeedbackAreaProps) {
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (message.trim().length < 8) {
      setError("Feedback must be at least 8 characters.");
      return;
    }
    onAdd({ author, message });
    setAuthor("");
    setMessage("");
    setError(null);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Add teacher feedback</CardTitle>
          <CardDescription>
            Capture mentor notes for the student project page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="space-y-2">
              <Label htmlFor="feedback-author">Author</Label>
              <Input
                id="feedback-author"
                name="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Prof. Benali"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="feedback-message">Message</Label>
              <Textarea
                id="feedback-message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Strengths, risks, next steps…"
                rows={4}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "feedback-error" : undefined}
                required
              />
              {error ? (
                <p id="feedback-error" className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
            <Button type="submit" className="gap-1.5">
              <MessageSquarePlus className="size-4" aria-hidden />
              Save feedback
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {feedback.length === 0 ? (
          <EmptyState
            title="No feedback yet"
            description="Teachers and TAs can leave notes that appear here for the student."
          />
        ) : (
          feedback.map((item) => (
            <article
              key={item.id}
              className="glass-panel p-4"
            >
              <header className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">{item.author}</h3>
                <time
                  className="text-xs text-muted-foreground"
                  dateTime={item.createdAt}
                >
                  {formatDate(item.createdAt)}
                </time>
              </header>
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {item.message}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
