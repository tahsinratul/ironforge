import Link from "next/link";
import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { checkIn, checkOut } from "@/actions/member";

export const dynamic = "force-dynamic";

export default async function MemberDashboard() {
  const user = await requireRole("MEMBER", "ADMIN");

  let member = await prisma.member.findUnique({
    where: { userId: user.id },
  });

  if (!member) {
    member = await prisma.member.create({
      data: { userId: user.id },
    });
  }

  const [subs, attendance, workouts, open] = await Promise.all([
    prisma.subscription.findMany({
      where: { memberId: member.id },
      include: { plan: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),

    prisma.attendance.count({
      where: { memberId: member.id },
    }),

    prisma.workoutPlan.findMany({
      where: { memberId: member.id },
      include: {
        exercises: true,
        trainer: { include: { user: true } },
      },
      orderBy: { createdAt: "desc" },
    }),

    prisma.attendance.findFirst({
      where: {
        memberId: member.id,
        checkedOutAt: null,
      },
    }),
  ]);

  const active = subs.find((s) => s.status === "ACTIVE");

  return (
    <>
      <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
        Member area
      </p>

      <h1 className="mt-2 text-4xl font-black">
        LET&apos;S GET TO WORK, {user.name.split(" ")[0].toUpperCase()}.
      </h1>

      {/* Membership purchase section */}
      <section className="mt-8 rounded-2xl border border-orange-500/30 bg-orange-500/5 p-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
              Your membership
            </p>

            <h2 className="mt-2 text-2xl font-black">
              {active?.plan.name || "No Active Membership"}
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              {active?.endDate
                ? `Expires on ${active.endDate.toLocaleDateString()}`
                : "Choose a membership plan to get started."}
            </p>
          </div>

          <Link
            href="/membership"
            className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-black uppercase text-black transition hover:bg-orange-400"
          >
            {active ? "View Plans" : "Buy Membership"}
          </Link>
        </div>
      </section>

      {/* Dashboard statistics */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 p-6">
          <p className="text-sm text-zinc-500">Membership</p>
          <b className="mt-2 block text-2xl">
            {active?.plan.name || "No active plan"}
          </b>
          <p className="mt-1 text-xs text-zinc-500">
            {active?.endDate
              ? `Expires ${active.endDate.toLocaleDateString()}`
              : "Choose a plan to activate"}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 p-6">
          <p className="text-sm text-zinc-500">Total visits</p>
          <b className="mt-2 block text-3xl">{attendance}</b>
        </div>

        <div className="rounded-xl border border-white/10 p-6">
          <p className="text-sm text-zinc-500">Assigned workouts</p>
          <b className="mt-2 block text-3xl">{workouts.length}</b>
        </div>
      </div>

      {/* Gym check-in */}
      <section className="mt-8 rounded-xl border border-white/10 p-6">
        <h2 className="text-xl font-bold">Gym check-in</h2>

        <p className="mt-2 text-sm text-zinc-500">
          {open
            ? `Checked in since ${open.checkedInAt.toLocaleString()}`
            : "You are currently checked out."}
        </p>

        <div className="mt-4 flex gap-3">
          {open ? (
            <form
              action={async () => {
                "use server";
                await checkOut();
              }}
            >
              <button className="rounded-lg border border-orange-500 px-5 py-3 font-bold text-orange-400">
                Check out
              </button>
            </form>
          ) : (
            <form
              action={async () => {
                "use server";
                await checkIn();
              }}
            >
              <button className="rounded-lg bg-orange-500 px-5 py-3 font-bold text-black">
                Check in
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Workout plans */}
      <h2 className="mb-4 mt-10 text-xl font-bold">Your workout plan</h2>

      {workouts.length ? (
        workouts.map((w) => (
          <div
            key={w.id}
            className="mb-3 rounded-xl border border-white/10 p-5"
          >
            <b>{w.title}</b>

            <p className="mt-1 text-sm text-zinc-500">
              Coach: {w.trainer.user.name}
            </p>

            <ul className="mt-3 space-y-2 text-sm">
              {w.exercises.map((e) => (
                <li key={e.id}>
                  {e.name} — {e.sets} sets × {e.reps} reps
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p className="text-sm text-zinc-500">
          Your trainer has not assigned a workout yet.
        </p>
      )}
    </>
  );
}
