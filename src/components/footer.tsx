import Link from "next/link";
import { Logo } from "@/components/logo";

const explore = [
  { href: "/#programs", label: "Programs" },
  { href: "/#library", label: "Exercise library" },
  { href: "/#floor", label: "The floor" },
  { href: "/#schedule", label: "Class schedule" },
  { href: "/membership", label: "Membership" },
];

const hours = [
  ["Weekdays", "5:00 – 23:00"],
  ["Saturday", "6:00 – 20:00"],
  ["Sunday", "7:00 – 18:00"],
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070707]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-7 text-zinc-500">
            A strength floor for people who train with intention. Iron, coaching,
            and a schedule that respects the work.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-400">
            Explore
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-400">
            {explore.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-400">
            Visit
          </p>
          <p className="mt-5 text-sm leading-7 text-zinc-400">
            Level 2, 18 Foundry Lane
            <br />
            hello@ironforge.gym
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-400">
            Hours
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-400">
            {hours.map(([day, time]) => (
              <li key={day} className="flex justify-between gap-6">
                <span>{day}</span>
                <span className="text-zinc-200">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs tracking-wide text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IRONFORGE. All rights reserved.</p>
          <p>Built for the people who stay after the easy sets.</p>
        </div>
      </div>
    </footer>
  );
}
