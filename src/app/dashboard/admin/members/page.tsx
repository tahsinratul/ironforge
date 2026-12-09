import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
export default async function Members() {
  await requireRole("ADMIN");
  const members = await prisma.member.findMany({
    include: {
      user: true,
      subscriptions: {
        include: { plan: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });
  return (
    <>
      <h1 className="text-3xl font-black">MEMBERS</h1>
      <div className="mt-6 space-y-3">
        {members.map((m) => (
          <div key={m.id} className="rounded-xl border border-white/10 p-4">
            <b>{m.user.name}</b>
            <p className="text-sm text-zinc-500">
              {m.user.email} · {m.subscriptions[0]?.plan.name || "No plan"} ·{" "}
              {m.subscriptions[0]?.status || "No subscription"}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
