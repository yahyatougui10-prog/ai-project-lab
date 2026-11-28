import { Suspense } from "react";
import { ProjectPageClient } from "@/components/project/project-page-client";
import { LoadingState } from "@/components/states/loading-state";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="lab-grid mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <Suspense fallback={<LoadingState label="Opening project…" />}>
        <ProjectPageLoader params={params} />
      </Suspense>
    </div>
  );
}

async function ProjectPageLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectPageClient id={id} />;
}
