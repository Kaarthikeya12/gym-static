import { DashboardHeader } from "@/components/dashboard/DashboardSidebar";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <>
      <DashboardHeader title="Analytics" />
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
          <BarChart3 className="h-8 w-8 text-orange-500" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold">Analytics & Reports</h2>
        <p className="mt-2 max-w-md text-zinc-500">
          Revenue trends, retention rates, class popularity, and custom reports
          would be available here.
        </p>
      </div>
    </>
  );
}
