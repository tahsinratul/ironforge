"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";

const planSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(5),
  price: z.coerce.number().int().positive(),
  durationDays: z.coerce.number().int().positive(),
  features: z.string().min(1),
});

export async function createPlan(formData: FormData) {
  await requireRole("ADMIN");

  const parsed = planSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    throw new Error("Invalid membership plan details");
  }

  const d = parsed.data;

  await prisma.membershipPlan.create({
    data: {
      name: d.name,
      description: d.description,
      price: d.price * 100,
      durationDays: d.durationDays,
      features: d.features
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
    },
  });

  revalidatePath("/dashboard/admin");
  revalidatePath("/membership");
}

export async function changeUserRole(formData: FormData) {
  await requireRole("ADMIN");

  const id = String(formData.get("userId"));
  const role = String(formData.get("role"));

  if (!["ADMIN", "TRAINER", "MEMBER"].includes(role)) {
    throw new Error("Invalid role");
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
