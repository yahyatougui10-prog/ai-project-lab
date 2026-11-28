import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { LoadingState } from "@/components/states/loading-state";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="lab-grid mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <Suspense fallback={<LoadingState label="Loading dashboard…" />}>
        <DashboardClient />
      </Suspense>
    </div>
  );
}
