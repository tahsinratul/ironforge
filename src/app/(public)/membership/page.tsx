import { PlanCard } from "@/components/plan-card";
import { getCurrentUser } from "@/lib/guards";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Membership() {
  const user = await getCurrentUser();
  const plans = await prisma.membershipPlan.findMany({
    where: { active: true },
    orderBy: { price: "asc" },
  });

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-20">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
        Membership
      </p>
      <h1 className="font-display mt-4 max-w-4xl text-6xl font-semibold uppercase leading-[0.9] md:text-8xl">
        Invest in <span className="text-orange-500">yourself.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
        One floor, three commitments. Every plan includes gym access. Longer
        plans add coaching.
      </p>
      {plans.length ? (
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={index === 1 ? "md:-translate-y-3" : undefined}
            >
              <PlanCard plan={plan} signedIn={Boolean(user)} />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-zinc-400">
          Membership plans are being prepared. Please check back soon.
        </p>
      )}
    </main>
  );
}
