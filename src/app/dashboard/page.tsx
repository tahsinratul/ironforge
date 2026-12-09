import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/guards";
export default async function DashboardIndex() {
  const u = await getCurrentUser();
  if (!u) redirect("/login");
  redirect(
    u.role === "ADMIN"
      ? "/dashboard/admin"
      : u.role === "TRAINER"
        ? "/dashboard/trainer"
        : "/dashboard/member",
  );
}
