import { DashboardHeader } from "@/components/dashboard/DashboardSidebar";
import { Dumbbell } from "lucide-react";

export default function WorkoutsPage() {
  return (
    <>
      <DashboardHeader title="Workouts" />
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
          <Dumbbell className="h-8 w-8 text-orange-500" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold">Workout Library</h2>
        <p className="mt-2 max-w-md text-zinc-500">
          Create and assign workout programs, track member progress, and manage
          exercise libraries from this section.
        </p>
      </div>
    </>
  );
}
