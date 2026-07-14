"use client";

import { Quote, Star } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    quote:
      "IronForge transformed how we manage our gym. Member retention is up 40% since we launched the platform.",
    author: "David Park",
    role: "Owner, Apex Fitness Studio",
    rating: 5,
  },
  {
    quote:
      "The dashboard is intuitive and our members love booking classes from their phones. Best investment we've made.",
    author: "Lisa Thompson",
    role: "Manager, FitLife Gym",
    rating: 5,
  },
  {
    quote:
      "Setup took less than a day. The analytics alone have helped us optimize class schedules and staffing.",
    author: "Mike Johnson",
    role: "Owner, Iron Valley CrossFit",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <AnimatedSection className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Loved by Gym Owners
          </h2>
        </AnimatedItem>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <AnimatedItem key={item.author}>
              <div className="gradient-border flex h-full flex-col rounded-2xl p-8">
                <Quote className="h-8 w-8 text-orange-500/50" />
                <p className="mt-4 flex-1 text-zinc-300 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-semibold">{item.author}</p>
                  <p className="text-sm text-zinc-500">{item.role}</p>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
