"use client";

import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

const schedule = [
  {
    time: "06:00 AM",
    title: "Morning HIIT",
    trainer: "Sarah Mitchell",
    room: "Studio A",
    spots: "8/15",
    color: "bg-red-500",
  },
  {
    time: "08:00 AM",
    title: "Strength Basics",
    trainer: "Marcus Chen",
    room: "Weight Room",
    spots: "12/20",
    color: "bg-orange-500",
  },
  {
    time: "10:00 AM",
    title: "Yoga Flow",
    trainer: "Emily Watson",
    room: "Studio B",
    spots: "5/12",
    color: "bg-purple-500",
  },
  {
    time: "05:00 PM",
    title: "CrossFit WOD",
    trainer: "James Rodriguez",
    room: "Main Floor",
    spots: "18/20",
    color: "bg-blue-500",
  },
  {
    time: "07:00 PM",
    title: "Spin Class",
    trainer: "Sarah Mitchell",
    room: "Studio A",
    spots: "10/15",
    color: "bg-pink-500",
  },
];

export function TodaySchedule() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold">Today&apos;s Schedule</h2>
        <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-500">
          5 classes
        </span>
      </div>
      <div className="space-y-3">
        {schedule.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4 rounded-xl border border-border bg-zinc-900/50 p-4 transition-colors hover:border-orange-500/20"
          >
            <div className={`h-10 w-1 rounded-full ${item.color}`} />
            <div className="flex-1 min-w-0">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-zinc-500">{item.trainer}</p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="flex items-center gap-1 text-sm text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                {item.time}
              </p>
              <p className="flex items-center gap-1 text-xs text-zinc-600">
                <MapPin className="h-3 w-3" />
                {item.room}
              </p>
            </div>
            <span className="rounded-lg bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-400">
              {item.spots}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
