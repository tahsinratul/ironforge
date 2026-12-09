"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type Plan = {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
};

export function PlanCard({
  plan,
  signedIn = false,
}: {
  plan: Plan;
  signedIn?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function checkout() {
    if (loading) return;

    if (!signedIn) {
      router.push("/login?next=/membership");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          planId: plan.id,
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        router.push("/login?next=/membership");
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Unable to start checkout.");
      }

      if (!data.url) {
        throw new Error("Stripe checkout URL was not received.");
      }

      window.location.assign(data.url);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.035] p-7 transition hover:border-orange-500/40">
      <p className="text-xs font-bold uppercase tracking-[.25em] text-orange-400">
        {plan.name}
      </p>

      <h3 className="mt-4 text-4xl font-black">
        ${(plan.price / 100).toFixed(2)}
        <span className="text-sm font-normal text-zinc-500">
          {" "}
          / {plan.durationDays} days
        </span>
      </h3>

      <p className="mt-3 min-h-12 text-sm text-zinc-400">{plan.description}</p>

      <ul className="my-7 flex-1 space-y-3 text-sm text-zinc-300">
        {plan.features.map((feature, index) => (
          <li key={`${index}-${feature}`}>✓ {feature}</li>
        ))}
      </ul>

      <Button
        type="button"
        onClick={checkout}
        disabled={loading}
        className="mt-auto w-full"
      >
        {loading ? "Redirecting…" : "Choose plan"}
      </Button>
    </article>
  );
}
