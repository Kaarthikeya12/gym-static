"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const trainers = [
  {
    name: "James Rodriguez",
    role: "Mobility Coach",
    specialty: "Recovery & Flexibility",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
    rating: 4.8,
    clients: 80,
  },
  {
    name: "Emily Watson",
    role: "Nutrition Coach",
    specialty: "Meal Plans & Wellness",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",
    rating: 4.9,
    clients: 110,
  },
];

export function Trainers() {
  return (
    <AnimatedSection id="trainers" className="bg-surface/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Trainers
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Meet Your Expert Team
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Certified professionals dedicated to helping every member reach their
            fitness goals.
          </p>
        </AnimatedItem>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <AnimatedItem key={trainer.name}>
              <div className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/20">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                  <a
                    href="#"
                    aria-label={`${trainer.name} on Instagram`}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-orange-500"
                  >
                    <InstagramIcon />
                  </a>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{trainer.name}</h3>
                  <p className="text-sm text-orange-500">{trainer.role}</p>
                  <p className="mt-1 text-xs text-zinc-500">{trainer.specialty}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {trainer.rating}
                    </span>
                    <span>{trainer.clients} clients</span>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
