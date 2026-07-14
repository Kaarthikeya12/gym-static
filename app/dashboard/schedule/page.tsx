import { DashboardHeader } from "@/components/dashboard/DashboardSidebar";
import { Calendar } from "lucide-react";

export default function SchedulePage() {
  return (
    <>
      <DashboardHeader title="Class Schedule" />
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
          <Calendar className="h-8 w-8 text-orange-500" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold">Schedule Management</h2>
        <p className="mt-2 max-w-md text-zinc-500">
          Full class scheduling, trainer assignments, and booking management would
          appear here in the production version.
        </p>
      </div>
    </>
  );
}
