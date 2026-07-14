"use client";

import { motion } from "framer-motion";

const weeklyData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 80 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 75 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 55 },
];

export function AttendanceChart() {
  const max = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Weekly Attendance</h2>
          <p className="text-sm text-zinc-500">Member check-ins this week</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-bold">505</p>
          <p className="text-xs text-emerald-400">+18% vs last week</p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2 h-40">
        {weeklyData.map((item, i) => (
          <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              className="w-full rounded-t-lg bg-gradient-to-t from-orange-500/80 to-orange-500/20"
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / max) * 100}%` }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="text-xs text-zinc-500">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
