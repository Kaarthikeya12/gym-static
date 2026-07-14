"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Users, Trophy, Flame } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/AnimatedSection";

const stats = [
  { icon: Users, value: "2,500+", label: "Active Members" },
  { icon: Trophy, value: "98%", label: "Goal Success Rate" },
  { icon: Flame, value: "50+", label: "Weekly Classes" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div className="hero-glow absolute inset-0" />
      <div className="grid-pattern absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 pb-24 pt-16 lg:flex-row lg:gap-12 lg:px-8 lg:pt-24">
        <div className="flex-1 text-center lg:text-left">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-400">
              <Star className="h-3.5 w-3.5 fill-orange-400" />
              #1 Rated Gym Platform Demo
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="font-display text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Transform Your
              <br />
              <span className="gradient-text">Gym Experience</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 lg:text-xl">
              A complete fitness platform for gym owners and members. Manage
              memberships, track workouts, and build a thriving fitness
              community — all in one place.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button href="/signup" size="lg">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button href="/dashboard" variant="secondary" size="lg">
                <Play className="h-4 w-4 fill-current" />
                View Dashboard Demo
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface border border-border">
                    <Icon className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold">{value}</p>
                    <p className="text-xs text-zinc-500">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="relative flex-1">
          <div className="relative mx-auto max-w-lg">
            <motion.div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-orange-500/20 to-red-500/20 blur-2xl"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="gradient-border relative overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                alt="Modern gym interior with equipment"
                width={600}
                height={700}
                className="h-[480px] w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

              <motion.div
                className="glass absolute bottom-6 left-6 right-6 rounded-xl p-4 animate-float"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500">Today&apos;s Workout</p>
                    <p className="font-semibold">Upper Body Strength</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-sm font-bold">
                    85%
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
