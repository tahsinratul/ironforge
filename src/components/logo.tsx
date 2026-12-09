import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-md bg-orange-500 text-black shadow-[0_0_24px_rgba(249,115,22,0.35)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
          <rect x="1.5" y="6.5" width="4.2" height="11" rx="1" fill="currentColor" />
          <rect x="18.3" y="6.5" width="4.2" height="11" rx="1" fill="currentColor" />
          <rect x="6.2" y="7.8" width="2.4" height="8.4" rx="0.4" fill="currentColor" opacity="0.55" />
          <rect x="15.4" y="7.8" width="2.4" height="8.4" rx="0.4" fill="currentColor" opacity="0.55" />
          <rect x="5" y="10.3" width="14" height="3.4" rx="1" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-[0.16em]">
        IRON<span className="text-orange-500">FORGE</span>
      </span>
    </Link>
  );
}
