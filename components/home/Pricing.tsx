"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "49",
    description: "Perfect for boutique gyms getting started.",
    features: [
      "Up to 100 members",
      "Class scheduling",
      "Basic analytics",
      "Email support",
      "Mobile app access",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "99",
    description: "For growing gyms that need more power.",
    features: [
      "Up to 500 members",
      "Advanced analytics",
      "Custom branding",
      "Priority support",
      "Payment processing",
      "Trainer management",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "249",
    description: "Multi-location gyms and franchises.",
    features: [
      "Unlimited members",
      "Multi-location support",
      "API access",
      "Dedicated account manager",
      "Custom integrations",
      "White-label solution",
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <AnimatedSection id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedItem className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Plans That Scale With You
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Transparent pricing with no hidden fees. Start free and upgrade as
            your gym grows.
          </p>
        </AnimatedItem>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <AnimatedItem key={plan.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1",
                  plan.popular
                    ? "border-orange-500/50 bg-gradient-to-b from-orange-500/10 to-surface shadow-xl shadow-orange-500/10"
                    : "border-border bg-surface hover:border-orange-500/20",
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold">${plan.price}</span>
                  <span className="text-zinc-500">/month</span>
                </div>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-orange-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href="/signup"
                  variant={plan.popular ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  Get Started
                </Button>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
