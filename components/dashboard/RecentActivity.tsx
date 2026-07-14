"use client";

import { motion } from "framer-motion";
import { Flame, Target, Trophy } from "lucide-react";

const activities = [
  {
    member: "Alex Rivera",
    action: "Completed Upper Body workout",
    time: "2 min ago",
    icon: Flame,
    color: "text-orange-500 bg-orange-500/10",
  },
  {
    member: "Maria Santos",
    action: "Booked HIIT Cardio class",
    time: "15 min ago",
    icon: Target,
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    member: "Chris Lee",
    action: "Reached 30-day streak milestone",
    time: "1 hour ago",
    icon: Trophy,
    color: "text-amber-500 bg-amber-500/10",
  },
  {
    member: "Nina Patel",
    action: "Upgraded to Pro membership",
    time: "2 hours ago",
    icon: Trophy,
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    member: "Tom Wilson",
    action: "Completed Leg Day workout",
    time: "3 hours ago",
    icon: Flame,
    color: "text-orange-500 bg-orange-500/10",
  },
];

export function RecentActivity() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="mb-6 font-display text-lg font-bold">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((item, i) => (
          <motion.div
            key={item.member + item.time}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-3"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}
            >
              <item.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm">
                <span className="font-medium">{item.member}</span>{" "}
                <span className="text-zinc-400">{item.action}</span>
              </p>
              <p className="text-xs text-zinc-600">{item.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
