import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await requireRole("ADMIN");

  // CREATE MEMBERSHIP PLAN
  async function createPlan(formData: FormData) {
    "use server";

    await requireRole("ADMIN");

    const name = String(formData.get("name") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const price = Number(formData.get("price"));
    const durationDays = Number(formData.get("durationDays"));
    const features = String(formData.get("features") || "");

    if (
      name.length < 2 ||
      description.length < 5 ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(durationDays) ||
      durationDays <= 0
    ) {
      throw new Error("Invalid membership plan details");
    }

    await prisma.membershipPlan.create({
      data: {
        name,
        description,
        price: Math.round(price * 100),
        durationDays,
        features: features
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
      },
    });

    revalidatePath("/dashboard/admin");
    revalidatePath("/membership");
  }

  // CHANGE USER ROLE
  async function changeUserRole(formData: FormData) {
    "use server";

    await requireRole("ADMIN");

    const id = String(formData.get("userId") || "");
    const role = String(formData.get("role") || "");

    if (!id || !["ADMIN", "TRAINER", "MEMBER"].includes(role)) {
      throw new Error("Invalid user role");
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        role: role as "ADMIN" | "TRAINER" | "MEMBER",
      },
    });

    if (role === "MEMBER") {
      await prisma.member.upsert({
        where: { userId: user.id },
        update: {},
        create: { userId: user.id },
      });
    }

    if (role === "TRAINER") {
      await prisma.trainer.upsert({
        where: { userId: user.id },
        update: {},
        create: { userId: user.id },
      });
    }

    revalidatePath("/dashboard/admin");
  }

  const [users, plans, totalSubscriptions] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
      take: 100,
    }),

    prisma.membershipPlan.findMany({
      orderBy: { price: "asc" },
    }),

    prisma.subscription.count(),
  ]);

  const totalMembers = users.filter((u) => u.role === "MEMBER").length;

  const totalTrainers = users.filter((u) => u.role === "TRAINER").length;

  return (
    <main className="min-h-screen bg-[#090909] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[.3em] text-orange-500">
          IRONFORGE / ADMIN
        </p>

        <h1 className="mt-4 text-4xl font-black uppercase md:text-6xl">
          Admin <span className="text-orange-500">Dashboard.</span>
        </h1>

        <p className="mt-3 text-zinc-400">
          Manage your gym, users and memberships.
        </p>

        {/* OVERVIEW */}

        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Users", value: users.length },
            { label: "Members", value: totalMembers },
            { label: "Trainers", value: totalTrainers },
            { label: "Subscriptions", value: totalSubscriptions },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[.035] p-6"
            >
              <p className="text-sm text-zinc-400">{item.label}</p>
              <h2 className="mt-3 text-4xl font-black text-orange-500">
                {item.value}
              </h2>
            </div>
          ))}
        </section>

        {/* ADD PLAN */}

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/[.035] p-6 md:p-8">
          <h2 className="text-2xl font-black uppercase">Add Membership Plan</h2>

          <p className="mt-2 text-sm text-zinc-400">
            Create a new membership package.
          </p>

          <form action={createPlan} className="mt-7 grid gap-5 md:grid-cols-2">
            <input
              name="name"
              required
              minLength={2}
              placeholder="Plan name (Starter, Pro, Elite)"
              className="rounded-xl border border-white/10 bg-black p-4 outline-none focus:border-orange-500"
            />

            <input
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              required
              placeholder="Price in USD (e.g. 29)"
              className="rounded-xl border border-white/10 bg-black p-4 outline-none focus:border-orange-500"
            />

            <input
              name="durationDays"
              type="number"
              min="1"
              required
              placeholder="Duration in days (e.g. 30)"
              className="rounded-xl border border-white/10 bg-black p-4 outline-none focus:border-orange-500"
            />

            <input
              name="description"
              required
              minLength={5}
              placeholder="Plan description"
              className="rounded-xl border border-white/10 bg-black p-4 outline-none focus:border-orange-500"
            />

            <textarea
              name="features"
              required
              placeholder={
                "Features (one per line)\nFull gym access\nLocker access\nTrainer consultation"
              }
              rows={5}
              className="rounded-xl border border-white/10 bg-black p-4 outline-none focus:border-orange-500 md:col-span-2"
            />

            <button
              type="submit"
              className="rounded-xl bg-orange-500 px-7 py-4 font-bold uppercase text-black transition hover:bg-orange-400 md:col-span-2"
            >
              + Create Membership Plan
            </button>
          </form>
        </section>

        {/* EXISTING PLANS */}

        <section className="mt-12">
          <h2 className="text-2xl font-black uppercase">Membership Plans</h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="rounded-2xl border border-white/10 bg-white/[.035] p-6"
              >
                <h3 className="text-xl font-bold text-orange-500">
                  {plan.name}
                </h3>

                <p className="mt-3 text-3xl font-black">
                  ${(plan.price / 100).toFixed(2)}
                </p>

                <p className="mt-2 text-sm text-zinc-400">
                  {plan.durationDays} days
                </p>

                <p className="mt-3 text-sm text-zinc-400">{plan.description}</p>

                <p className="mt-4 text-xs text-zinc-500">
                  {plan.active ? "ACTIVE" : "INACTIVE"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* USER ROLE MANAGEMENT */}

        <section className="mt-12">
          <h2 className="text-2xl font-black uppercase">
            User & Role Management
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Assign Admin, Trainer or Member roles.
          </p>

          <div className="mt-6 space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[.035] p-5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="font-bold">{user.name || "Unnamed User"}</h3>

                  <p className="mt-1 text-sm text-zinc-500">{user.email}</p>

                  <p className="mt-2 text-xs font-bold text-orange-500">
                    CURRENT ROLE: {user.role}
                  </p>
                </div>

                <form action={changeUserRole} className="flex flex-wrap gap-2">
                  <input type="hidden" name="userId" value={user.id} />

                  <select
                    name="role"
                    defaultValue={user.role}
                    className="rounded-lg border border-white/10 bg-black px-4 py-3 text-sm"
                  >
                    <option value="MEMBER">MEMBER</option>
                    <option value="TRAINER">TRAINER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>

                  <button
                    type="submit"
                    className="rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-black hover:bg-orange-400"
                  >
                    Update Role
                  </button>
                </form>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
