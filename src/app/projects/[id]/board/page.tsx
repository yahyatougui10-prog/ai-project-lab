import { Suspense } from "react";
import { BoardPageClient } from "@/components/kanban/board-page-client";
import { LoadingState } from "@/components/states/loading-state";

export default function BoardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="lab-grid mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <Suspense fallback={<LoadingState label="Loading Kanban board…" />}>
        <BoardPageLoader params={params} />
      </Suspense>
    </div>
  );
}

async function BoardPageLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BoardPageClient id={id} />;
}
