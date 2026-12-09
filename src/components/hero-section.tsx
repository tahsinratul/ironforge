"use client";

import Image from "next/image";
import { useRef } from "react";
import type { PointerEvent } from "react";

const images = {
  left: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=90",
  right:
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&q=90",
  bottom:
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1400&q=90",
};

export function HeroSection() {
  const frameRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;

    const frame = frameRef.current;
    if (!frame) return;

    const rect = frame.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const left = frame.querySelector<HTMLElement>(".photo-left");
    const right = frame.querySelector<HTMLElement>(".photo-right");
    const bottom = frame.querySelector<HTMLElement>(".photo-bottom");

    if (left) {
      left.style.transform = `translate(${-x * 14}px, ${-y * 10}px)`;
    }

    if (right) {
      right.style.transform = `translate(${x * 18}px, ${-y * 12}px)`;
    }

    if (bottom) {
      bottom.style.transform = `translate(${-x * 10}px, ${y * 15}px)`;
    }
  };

  const handlePointerLeave = () => {
    const frame = frameRef.current;
    if (!frame) return;

    [".photo-left", ".photo-right", ".photo-bottom"].forEach((selector) => {
      const element = frame.querySelector<HTMLElement>(selector);
      if (element) element.style.transform = "translate(0px, 0px)";
    });
  };

  return (
    <main className="relative isolate flex min-h-[calc(100svh-64px)] w-full overflow-hidden bg-[#050505] px-3 py-2 text-white sm:px-4 lg:px-5">
      {/* AMBIENT BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-700/20 blur-[150px]" />

        <div className="absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-red-900/20 blur-[150px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#050505_90%)]" />
      </div>

      {/* MAIN HERO FRAME */}

      <section
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mb-5 mx-auto flex min-h-[calc(100svh-84px)] w-full max-w-[1700px] flex-1 flex-col overflow-hidden rounded-[24px] border border-white/20 bg-[radial-gradient(ellipse_at_55%_45%,#29140c_0%,#100906_48%,#050505_85%)] shadow-[0_25px_80px_rgba(0,0,0,0.65)] sm:rounded-[30px] lg:rounded-[36px]"
      >
        {/* BACKGROUND PHOTOGRAPHY */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* LEFT IMAGE */}

          <div
            className="photo-left absolute left-[1%] top-[12%] h-[48%] w-[65%] overflow-hidden transition-transform duration-300 ease-out sm:left-[3%] sm:top-[7%] sm:h-[67%] sm:w-[46%]"
            style={{
              clipPath: "polygon(0 12%, 47% 0, 100% 28%, 89% 100%, 12% 82%)",
            }}
          >
            <Image
              src={images.left}
              alt="Gym and strength equipment"
              fill
              sizes="(max-width: 640px) 65vw, 46vw"
              unoptimized
              className="object-cover object-center grayscale contrast-125 brightness-75 transition duration-700 hover:scale-105"
            />
          </div>

          {/* RIGHT IMAGE */}

          <div
            className="photo-right absolute right-0 top-[20%] h-[38%] w-[44%] overflow-hidden transition-transform duration-300 ease-out sm:right-[1%] sm:top-[7%] sm:h-[63%] sm:w-[34%]"
            style={{
              clipPath: "polygon(22% 0, 100% 5%, 100% 83%, 42% 100%, 0 40%)",
            }}
          >
            <Image
              src={images.right}
              alt="Athlete training with weights"
              fill
              sizes="(max-width: 640px) 44vw, 34vw"
              unoptimized
              className="object-cover grayscale contrast-125 brightness-75 transition duration-700"
            />
          </div>

          {/* BOTTOM IMAGE */}

          <div
            className="photo-bottom absolute -bottom-[1%] right-0 h-[35%] w-[76%] overflow-hidden transition-transform duration-300 ease-out sm:-bottom-[5%] sm:right-[12%] sm:h-[66%] sm:w-[49%]"
            style={{
              clipPath: "polygon(22% 0, 100% 12%, 84% 100%, 0 100%, 0 35%)",
            }}
          >
            <Image
              src={images.bottom}
              alt="Athlete performing strength training"
              fill
              sizes="(max-width: 640px) 76vw, 49vw"
              unoptimized
              className="object-cover object-center grayscale-[25%] contrast-125 brightness-90 transition duration-700"
            />
          </div>

          {/* IMAGE DARK OVERLAY */}

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.65),transparent_65%),linear-gradient(0deg,rgba(0,0,0,0.65),transparent_60%),radial-gradient(ellipse_at_center,transparent_10%,rgba(0,0,0,0.25)_100%)]" />
        </div>

        {/* TOP LABEL */}

        <div className="absolute left-[6%] top-[18%] z-20 flex items-center gap-3 sm:left-[3%] sm:top-[20%]">
          <span className="h-px w-7 bg-orange-500" />

          <span className="text-[8px] font-black tracking-[2px] text-orange-500 sm:text-[10px] sm:tracking-[3px]">
            YOUR STRENGTH. YOUR STORY.
          </span>
        </div>

        {/* TOP RIGHT INFORMATION */}

        <div className="absolute right-[6%] top-[23%] z-20 flex flex-col gap-1 sm:right-[8%] sm:top-[17%]">
          <span className="text-lg font-light sm:text-2xl">30 DAYS</span>

          <span className="text-[10px] text-white/60 sm:text-[13px]">
            For a stronger you
          </span>
        </div>

        {/* MAIN HEADLINE */}

        <div className="absolute left-[5%] top-[39%] z-30 w-[92%] sm:left-[6%] sm:top-[34%]">
          <h1 className="text-[clamp(43px,10.5vw,165px)] font-black uppercase leading-[0.83] tracking-[-0.075em] sm:text-[clamp(75px,10.5vw,165px)]">
            <span className="block whitespace-nowrap">
              EVERY <span className="text-orange-500">DAY</span>
            </span>

            <span className="mt-2 block whitespace-nowrap pl-[8%] sm:pl-[24%]">
              MATTERS<span className="text-orange-500">.</span>
            </span>
          </h1>

          {/* DESCRIPTION */}

          <div className="mt-6 flex w-fit flex-col gap-2 pl-[12%] text-center sm:ml-[24%] sm:mt-8 sm:pl-0">
            <span className="text-[9px] font-black tracking-[2px] text-orange-500">
              {"// 01"}
            </span>

            <p className="text-xs leading-6 text-white sm:text-sm">
              Transform your strength.
              <br />
              Redefine your limits.
            </p>
          </div>
        </div>

        {/* SIDE INDICATOR */}

        <div className="absolute left-[3%] top-[43%] z-30 hidden flex-col items-center gap-2 sm:flex">
          <span className="relative h-10 w-[2px] bg-white">
            <span className="absolute -bottom-2 left-[-3px] h-[7px] w-[7px] rounded-full border border-white bg-black" />
          </span>

          <span className="h-5 w-[2px] bg-white/30" />
          <span className="h-5 w-[2px] bg-white/30" />
        </div>

        {/* BOTTOM FOOTER */}

        <footer className="absolute bottom-0 left-0 z-30 flex min-h-[75px] w-full items-center justify-between px-[6%] py-4 sm:min-h-[85px] sm:px-[3%]">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-black text-orange-500 sm:text-sm">
              JOIN THE MOVEMENT
            </span>

            <span className="text-[8px] tracking-wider text-white/60 sm:text-[9px]">
              STRENGTH · DISCIPLINE · PROGRESS
            </span>
          </div>

          <span className="hidden text-[9px] tracking-[3px] text-white/40 sm:block">
            EST. FOR THE STRONG
          </span>
        </footer>

        {/* ORANGE CORNER DETAIL */}

        <div className="absolute right-0 top-0 z-40 h-[90px] w-[4px] bg-orange-600/80" />
      </section>
    </main>
  );
}
