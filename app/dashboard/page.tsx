import { DashboardHeader } from "@/components/dashboard/DashboardSidebar";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard Overview" />
      <div className="space-y-6 p-6 lg:p-8">
        <StatsCards />
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AttendanceChart />
          </div>
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
        </div>
        <TodaySchedule />
      </div>
    </>
  );
}
