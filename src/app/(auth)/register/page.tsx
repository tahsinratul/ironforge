import Link from "next/link";
import Image from "next/image";
import { AuthForm } from "@/components/auth-form";

export default function Register() {
  return (
    <main className="relative flex min-h-screen items-start justify-center overflow-hidden bg-[#080808] px-3 pt-2 pb-4 text-white sm:px-6 sm:pt-3 sm:pb-6 lg:px-8">
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#101010] shadow-2xl sm:rounded-3xl lg:grid-cols-2">
        {/* GYM IMAGE SECTION */}
        <section className="relative h-[clamp(190px,32svh,300px)] overflow-hidden sm:h-[clamp(240px,36svh,360px)] lg:h-auto lg:min-h-[620px]">
          <Image
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1400&q=90"
            alt="Athlete strength training at IRONFORGE"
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
                Start your transformation
              </span>

              <h2 className="text-3xl font-black uppercase leading-[1.05] sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                YOUR
                <span className="block text-orange-500">JOURNEY.</span>
                YOUR
                <span className="block text-orange-500">STRENGTH.</span>
              </h2>

              <p className="mt-3 hidden max-w-md text-sm leading-7 text-zinc-300 sm:block lg:mt-6">
                Greatness starts with a single decision. Join IRONFORGE and
                build a stronger, healthier version of yourself.
              </p>

              {/* Stats */}
              <div className="mt-8 hidden gap-10 border-t border-white/20 pt-6 lg:flex">
                <div>
                  <p className="text-3xl font-black text-orange-400">01</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Start Strong
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-orange-400">02</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Stay Focused
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-orange-400">03</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
                    Get Results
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

        {/* REGISTER FORM SECTION */}
        <section className="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-10 lg:py-10 xl:px-16">
          {/* Back To Home */}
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 8v6M23 11h-6" />
              </svg>
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500 sm:text-xs">
              BECOME A MEMBER
            </p>

            <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
              JOIN THE <span className="text-orange-500">FORGE.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Create your account and start building your stronger self.
            </p>
          </div>

          {/* Registration Form */}
          <AuthForm mode="register" />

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
