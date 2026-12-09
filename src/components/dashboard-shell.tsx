import Link from "next/link";
import {
  Dumbbell,
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { SignOutButton } from "@/components/sign-out";
export function DashboardShell({
  children,
  role,
  name,
}: {
  children: React.ReactNode;
  role: string;
  name: string;
}) {
  const links =
    role === "ADMIN"
      ? [
          ["Overview", "/dashboard/admin", LayoutDashboard],
          ["Members", "/dashboard/admin/members", Users],
          ["Memberships", "/dashboard/admin/memberships", ClipboardList],
        ]
      : role === "TRAINER"
        ? [
            ["Overview", "/dashboard/trainer", LayoutDashboard],
            ["Members", "/dashboard/trainer/members", Users],
          ]
        : [
            ["Overview", "/dashboard/member", LayoutDashboard],
            ["Workouts", "/dashboard/member/workouts", Dumbbell],
            ["Attendance", "/dashboard/member/attendance", CalendarCheck],
          ];
  return (
    <div className="min-h-screen bg-[#090909] md:flex">
      <aside className="border-b border-white/10 p-5 md:min-h-screen md:w-64 md:border-r md:border-b-0">
        <Logo />
        <div className="mt-10">
          <p className="text-xs uppercase tracking-widest text-zinc-600">
            Workspace
          </p>
          <nav className="mt-4 space-y-2">
            {links.map(([label, href, Icon]) => {
              const I = Icon as typeof LayoutDashboard;
              return (
                <Link
                  key={String(href)}
                  href={String(href)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-orange-400"
                >
                  <I size={17} />
                  {String(label)}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-10 border-t border-white/10 pt-5">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-orange-400">{role}</p>
          <div className="mt-3">
            <SignOutButton />
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
