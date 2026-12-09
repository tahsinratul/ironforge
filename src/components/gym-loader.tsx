"use client";

export function GymLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] text-white">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[130px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_75%)]" />
      </div>

      {/* Loader content */}
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-8">
        {/* Logo */}
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600 shadow-[0_0_25px_rgba(234,88,12,0.4)]">
            <span className="text-xl font-black text-black">I</span>
          </div>

          <span className="text-xl font-black tracking-[3px]">
            IRON<span className="text-orange-500">FORGE</span>
          </span>
        </div>

        {/* Animated barbell */}
        <div className="relative mb-12 flex h-24 w-64 items-center justify-center">
          {/* Left outer plate */}
          <div className="relative z-20 h-20 w-5 rounded-md border-2 border-orange-500 bg-orange-600 shadow-[0_0_22px_rgba(234,88,12,0.45)] animate-pulse" />

          {/* Left inner plate */}
          <div className="relative z-20 -ml-1 h-14 w-4 rounded-sm bg-zinc-700" />

          {/* Bar */}
          <div className="relative z-10 -mx-1 h-2 flex-1 rounded-full bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-800 shadow-[0_0_15px_rgba(255,255,255,0.2)]" />

          {/* Right inner plate */}
          <div className="relative z-20 -mr-1 h-14 w-4 rounded-sm bg-zinc-700" />

          {/* Right outer plate */}
          <div className="relative z-20 h-20 w-5 rounded-md border-2 border-orange-500 bg-orange-600 shadow-[0_0_22px_rgba(234,88,12,0.45)] animate-pulse" />

          {/* Floor glow */}
          <div className="absolute bottom-0 left-1/2 h-3 w-40 -translate-x-1/2 rounded-full bg-orange-600/20 blur-xl" />
        </div>

        {/* Loading title */}
        <h2 className="text-sm font-black tracking-[5px] text-white">
          FORGING YOUR EXPERIENCE
        </h2>

        <p className="mt-3 text-[10px] font-medium tracking-[3px] text-zinc-500">
          PREPARING THE FLOOR
        </p>

        {/* Progress line */}
        <div className="mt-9 h-[3px] w-56 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full w-1/3 rounded-full bg-orange-500 animate-[loading_1.5s_ease-in-out_infinite]" />
        </div>

        {/* Bottom label */}
        <div className="mt-5 flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
          <span className="text-[9px] tracking-[3px] text-zinc-600">
            STRENGTH · DISCIPLINE · PROGRESS
          </span>
        </div>
      </div>
    </div>
  );
}
