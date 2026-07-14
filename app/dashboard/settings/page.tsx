import { DashboardHeader } from "@/components/dashboard/DashboardSidebar";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader title="Settings" />
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
          <Settings className="h-8 w-8 text-orange-500" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold">Gym Settings</h2>
        <p className="mt-2 max-w-md text-zinc-500">
          Configure branding, membership plans, payment settings, notifications,
          and integrations for your gym.
        </p>
      </div>
    </>
  );
}
