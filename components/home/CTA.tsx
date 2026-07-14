"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

export function CTA() {
  return (
    <AnimatedSection className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem>
          <div className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-surface to-red-500/10 px-8 py-16 text-center lg:px-16">
            <motion.div
              className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-red-500/20 blur-3xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="relative">
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Ready to Elevate Your Gym?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
                Join hundreds of gym owners who trust IronForge to power their
                fitness business. Start your free trial today.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/signup" size="lg">
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button href="/login" variant="secondary" size="lg">
                  Sign In to Dashboard
                </Button>
              </div>
            </div>
          </div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
