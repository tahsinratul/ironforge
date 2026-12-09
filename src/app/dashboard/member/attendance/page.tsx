import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
export default async function AttendancePage() {
  const u = await requireRole("MEMBER", "ADMIN");
  const m = await prisma.member.findUnique({ where: { userId: u.id } });
  const rows = m
    ? await prisma.attendance.findMany({
        where: { memberId: m.id },
        orderBy: { checkedInAt: "desc" },
        take: 50,
      })
    : [];
  return (
    <>
      <h1 className="text-3xl font-black">ATTENDANCE HISTORY</h1>
      <div className="mt-6 space-y-2">
        {rows.map((a) => (
          <div
            key={a.id}
            className="flex justify-between rounded-lg border border-white/10 p-4 text-sm"
          >
            <span>{a.checkedInAt.toLocaleString()}</span>
            <span className="text-zinc-500">
              {a.checkedOutAt
                ? `Out: ${a.checkedOutAt.toLocaleTimeString()}`
                : "Currently checked in"}
            </span>
          </div>
        ))}
      </div>
      {!rows.length && (
        <p className="mt-4 text-zinc-500">No visits recorded yet.</p>
      )}
    </>
  );
}
