"use client";

import Image from "next/image";
import { Clock, Target, Heart } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const programs = [
  {
    title: "HIIT Cardio",
    description: "High-intensity intervals to burn fat and boost cardiovascular endurance.",
    duration: "6 weeks",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
    icon: Heart,
    color: "from-red-500 to-pink-500",
  },
  {
    title: "Functional Fitness",
    description: "Real-world movement patterns for everyday strength and mobility.",
    duration: "10 weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
    icon: Clock,
    color: "from-amber-500 to-orange-500",
  },
];

export function Programs() {
  return (
    <AnimatedSection id="programs" className="bg-surface/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Programs
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Training Programs That Deliver
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Curated workout programs your members can follow — or customize for
            your gym&apos;s unique brand.
          </p>
        </AnimatedItem>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {programs.map((program) => (
            <AnimatedItem key={program.title}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/20 hover:shadow-xl hover:shadow-orange-500/5">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                  <div
                    className={`absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${program.color}`}
                  >
                    <program.icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold">{program.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500">{program.description}</p>
                  <div className="mt-4 flex gap-4 text-xs text-zinc-400">
                    <span className="rounded-full bg-zinc-800 px-3 py-1">
                      {program.duration}
                    </span>
                    <span className="rounded-full bg-zinc-800 px-3 py-1">
                      {program.level}
                    </span>
                  </div>
                </div>
              </article>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
