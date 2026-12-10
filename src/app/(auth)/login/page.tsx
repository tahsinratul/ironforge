import Link from "next/link";
import Image from "next/image";
import { AuthForm } from "@/components/auth-form";

export default function Login() {
  return (
    <main className="relative flex min-h-screen items-start justify-center overflow-hidden bg-[#080808] px-3 pt-2 pb-4 text-white sm:px-6 sm:pt-3 sm:pb-6 lg:px-8">
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#101010] shadow-2xl sm:rounded-3xl lg:grid-cols-2">
        {/* GYM IMAGE SECTION */}
        <section className="relative h-[clamp(190px,32svh,300px)] overflow-hidden sm:h-[clamp(240px,36svh,360px)] lg:h-auto lg:min-h-[620px]">
          <Image
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=90"
            alt="IRONFORGE gym interior"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10 xl:p-14">
            {/* Brand */}
            <Link
              href="/"
              className="w-fit text-lg font-black tracking-widest text-orange-400 sm:text-xl"
            >
              IRON<span className="text-white">FORGE.</span>
            </Link>

            {/* Hero Content */}
            <div className="max-w-xl">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-orange-400 sm:mb-5 sm:px-4 sm:py-2 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                Your journey starts here
              </span>

              <h2 className="text-3xl font-black uppercase leading-[1.05] sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                BUILD YOUR
                <span className="block text-orange-500">STRENGTH.</span>
                <span className="hidden sm:inline">OWN YOUR LEGACY.</span>
                <span className="sm:hidden">
                  OWN YOUR
                  <span className="block">LEGACY.</span>
                </span>
              </h2>

              <p className="mt-3 hidden max-w-md text-sm leading-7 text-zinc-300 sm:block lg:mt-6">
                Every rep counts. Every drop of sweat matters. Get back to work
                and become stronger than yesterday.
              </p>

              {/* Stats */}
              <div className="mt-8 hidden gap-10 border-t border-white/20 pt-6 lg:flex">
                <div>
                  <p className="text-3xl font-black text-orange-400">01</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Show Up
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-orange-400">02</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Work Hard
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-orange-400">03</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Rise Strong
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Text */}
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-400 lg:block">
              DISCIPLINE · DEDICATION · RESULTS
            </p>
          </div>
        </section>

        {/* LOGIN FORM SECTION */}
        <section className="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-10 lg:py-10 xl:px-16">
          {/* Back To Home Button */}
          <Link
            href="/"
            className="group mb-8 inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-400 transition-all duration-300 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400 sm:mb-10"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Back to Home
          </Link>

          {/* Heading */}
          <div className="mb-7 sm:mb-10">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 sm:mb-6 sm:h-12 sm:w-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-orange-400"
              >
                <path d="M6.5 6.5h11v11h-11z" />
                <path d="M3 9v6M21 9v6M6.5 12h11" />
              </svg>
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500 sm:text-xs">
              BACK TO THE GRIND
            </p>

            <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
              WELCOME <span className="text-orange-500">BACK.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Your next level is waiting. Log in to your training space.
            </p>
          </div>

          {/* Authentication Form */}
          <AuthForm mode="login" />

          {/* Bottom Message */}
          <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10">
            <p className="text-center text-[10px] leading-6 text-zinc-600 sm:text-xs">
              NO EXCUSES. NO LIMITS. JUST PROGRESS.
            </p>
          </div>

          {/* Copyright */}
          <p className="mt-6 text-center text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-700">
            © {new Date().getFullYear()} IRONFORGE FITNESS
          </p>
        </section>
      </div>
    </main>
  );
}
