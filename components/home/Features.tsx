"use client";

import {
  Calendar,
  BarChart3,
  Users,
  Smartphone,
  Shield,
  Zap,
} from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const features = [
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description:
      "Automated class booking, trainer availability, and member reminders keep your gym running smoothly.",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description:
      "Track member workouts, attendance trends, and revenue metrics with beautiful real-time dashboards.",
  },
  {
    icon: Users,
    title: "Member Management",
    description:
      "Onboard members in seconds, manage subscriptions, and send targeted communications effortlessly.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "Members access workouts, book classes, and track progress from any device — anywhere, anytime.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security for payments, personal data, and health records your members trust.",
  },
  {
    icon: Zap,
    title: "Instant Setup",
    description:
      "Launch your branded gym portal in minutes with customizable themes, plans, and integrations.",
  },
];

export function Features() {
  return (
    <AnimatedSection id="features" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Features
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Everything Your Gym Needs
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Powerful tools designed specifically for gym owners who want to
            deliver an exceptional member experience.
          </p>
        </AnimatedItem>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <AnimatedItem key={feature.title}>
              <div className="group gradient-border h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {feature.description}
                </p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
