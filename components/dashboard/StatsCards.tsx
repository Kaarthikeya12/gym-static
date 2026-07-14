"use client";

import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    label: "Total Members",
    value: "2,847",
    change: "+12.5%",
    up: true,
    icon: Users,
    color: "from-blue-500 to-cyan-500",
  },
  {
    label: "Active Today",
    value: "384",
    change: "+8.2%",
    up: true,
    icon: TrendingUp,
    color: "from-orange-500 to-red-500",
  },
  {
    label: "Classes Booked",
    value: "156",
    change: "+23.1%",
    up: true,
    icon: Calendar,
    color: "from-purple-500 to-pink-500",
  },
  {
    label: "Monthly Revenue",
    value: "$48.2K",
    change: "-2.4%",
    up: false,
    icon: DollarSign,
    color: "from-emerald-500 to-teal-500",
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-orange-500/20"
        >
          <div className="flex items-start justify-between">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
            >
              <stat.icon className="h-5 w-5 text-white" />
            </div>
            <span
              className={`flex items-center gap-0.5 text-xs font-medium ${
                stat.up ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {stat.up ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {stat.change}
            </span>
          </div>
          <p className="mt-4 font-display text-3xl font-bold">{stat.value}</p>
          <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
