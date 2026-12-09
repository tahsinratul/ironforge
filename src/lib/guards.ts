import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import type { Role } from "../../generated/prisma/client";

export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user as
    | (NonNullable<typeof session>["user"] & { role: Role })
    | undefined;
}

export async function requireRole(...roles: Role[]) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  if (!roles.includes(user.role)) {
    redirect("/dashboard");
  }

  return user;
}
