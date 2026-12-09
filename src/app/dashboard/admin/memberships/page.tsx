import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
export default async function Memberships() {
  await requireRole("ADMIN");
  const subs = await prisma.subscription.findMany({
    include: { member: { include: { user: true } }, plan: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return (
    <>
      <h1 className="text-3xl font-black">SUBSCRIPTIONS</h1>
      <div className="mt-6 space-y-3">
        {subs.map((s) => (
          <div key={s.id} className="rounded-xl border border-white/10 p-4">
            <b>{s.member.user.name}</b>
            <p className="text-sm text-zinc-500">
              {s.plan.name} · {s.status} · {s.createdAt.toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
