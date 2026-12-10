import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock3,
  Dumbbell,
  Flame,
  HeartPulse,
  Shield,
  Trophy,
  Waves,
} from "lucide-react";

import { ExerciseArt } from "@/components/exercise-art";
import { GsapReveal } from "@/components/gsap-reveal";
import { HeroSection } from "@/components/hero-section";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const programs = [
  {
    n: "01",
    t: "Strength",
    d: "Squat, press, and pull with progressive loading and a coach in the room.",
    I: Flame,
  },
  {
    n: "02",
    t: "Athletic",
    d: "Power, speed, and conditioning for people who still want to move well.",
    I: Trophy,
  },
  {
    n: "03",
    t: "Rebuild",
    d: "Joint-friendly strength for anyone coming back, starting late, or training around life.",
    I: HeartPulse,
  },
];

const floor = [
  {
    t: "Free weights",
    d: "Platforms, racks, and calibrated plates. No waiting behind a machine circuit.",
  },
  {
    t: "Conditioning",
    d: "Sleds, ropes, bikes, and open floor for the work that raises your heart rate.",
  },
  {
    t: "Recovery",
    d: "Stretch bay, contrast showers, and a quiet corner after the heavy sets.",
  },
  {
    t: "Coaching",
    d: "Plans written for you, then tracked in your member dashboard.",
  },
];

const schedule = [
  {
    day: "Mon",
    items: ["05:30 Strength", "12:15 Engine", "18:00 Hypertrophy"],
  },
  {
    day: "Tue",
    items: ["06:00 Olympic", "12:15 Mobility", "18:30 Conditioning"],
  },
  {
    day: "Wed",
    items: ["05:30 Strength", "12:15 Engine", "18:00 Athletic"],
  },
  {
    day: "Thu",
    items: ["06:00 Olympic", "12:15 Rebuild", "18:30 Hypertrophy"],
  },
  {
    day: "Fri",
    items: ["05:30 Strength", "12:15 Team lift", "17:30 Conditioning"],
  },
  {
    day: "Sat",
    items: ["08:00 Open platform", "10:00 Athletic"],
  },
  {
    day: "Sun",
    items: ["09:00 Mobility", "11:00 Open gym"],
  },
];

const coaches = [
  {
    name: "Maya Chen",
    role: "Head of Strength",
    note: "Strength training, weightlifting and athletic development.",
    image:
      "https://images.prismic.io/worldclass/aXnO5AIvOtkhCBPY_Olga.jpeg?auto=format%2Ccompress",
  },
  {
    name: "Andre Walsh",
    role: "Athletic Performance",
    note: "Muscle development, strength and sports performance.",
    image:
      "https://assets.ekklo.com/ekklo/global/users/cb9e5df2-0794-4509-8916-bb758c268a31/establishment_photo/c215f7f2-3fae-46fb-a8fd-7d25e1f6ac62/upload_7483687134.jpg",
  },
  {
    name: "Lila Okonkwo",
    role: "Rebuild & Recovery",
    note: "Fitness coaching, mobility and strength development.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5fb5d037b982304b3140ad6e/7c2dc5ae-04db-4821-bd56-d4073d5acbb9/JAY05988.jpg?format=2500w",
  },
];

const quotes = [
  {
    q: "I stopped collecting random workouts. The plan is on my phone and the coach actually watches the sets.",
    n: "Jonah P.",
  },
  {
    q: "The floor is serious without the attitude. You can hear plates, not playlists fighting each other.",
    n: "Amira S.",
  },
  {
    q: "Six months in and my squat finally feels like mine. The library made the accessories obvious.",
    n: "Chris D.",
  },
];

export default async function Home() {
  // Keep the existing Prisma workout library query
  const library = await prisma.workoutPlan.findMany({
    where: {
      memberId: null,
      trainer: {
        user: {
          email: "coach@ironforge.gym",
        },
      },
    },
    include: {
      exercises: {
        orderBy: {
          name: "asc",
        },
      },
    },
    orderBy: {
      title: "asc",
    },
  });

  return (
    <main className="overflow-hidden">
      {/* 01. IRONFORGE HERO */}
      <HeroSection />

      {/* 02. GYM STATISTICS */}
      <section className="border-b border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {[
            ["3", "Coaches on the floor"],
            ["19", "Coached sessions a week"],
            ["28", "Movements in the library"],
            ["5–23", "Open on weekdays"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-white/10 px-6 py-8 odd:border-r md:border-r md:last:border-r-0"
            >
              <p className="font-display text-4xl font-semibold text-orange-500 md:text-5xl">
                {value}
              </p>
              <p className="mt-2 text-sm text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03. TRAINING PROGRAMS */}
      <section id="programs" className="mx-auto max-w-7xl px-6 py-24">
        <GsapReveal>
          <div className="reveal-item mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
                Built for the work
              </p>
              <h2 className="font-display mt-4 text-5xl font-semibold uppercase leading-none md:text-7xl">
                Train with <span className="text-orange-500">intention.</span>
              </h2>
            </div>
            <p className="max-w-sm text-zinc-400">
              Three ways onto the floor. Same iron, different emphasis. Your
              coach picks the lane with you.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {programs.map((item) => (
              <article
                key={item.n}
                className="reveal-item rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:border-orange-500/50"
              >
                <item.I className="text-orange-500" size={28} />
                <p className="mt-10 font-display text-sm tracking-[0.25em] text-zinc-600">
                  {item.n}
                </p>
                <h3 className="font-display mt-2 text-3xl font-semibold uppercase">
                  {item.t}
                </h3>
                <p className="mt-3 leading-7 text-zinc-400">{item.d}</p>
              </article>
            ))}
          </div>
        </GsapReveal>
      </section>

      {/* 04. WORKOUT LIBRARY */}
      <section
        id="library"
        className="border-y border-white/10 bg-[#101010] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
                From the database
              </p>
              <h2 className="font-display mt-4 text-5xl font-semibold uppercase leading-none md:text-7xl">
                The <span className="text-orange-500">library.</span>
              </h2>
            </div>
            <p className="flex max-w-sm items-start gap-3 text-zinc-400">
              <Dumbbell className="mt-1 shrink-0 text-orange-500" size={18} />
              Template sessions coaches assign. Every movement below is stored
              with sets and reps.
            </p>
          </div>

          {library.length ? (
            <div className="space-y-8">
              {library.map((plan) => (
                <article
                  key={plan.id}
                  className="rounded-[2rem] border border-white/10 bg-[#090909] p-5 md:p-7"
                >
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-4xl font-semibold uppercase">
                        {plan.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                        {plan.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-orange-500/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-400">
                      {plan.exercises.length}
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {plan.exercises.map((exercise) => (
                      <li
                        key={exercise.id}
                        className="overflow-hidden rounded-2xl border border-white/10 bg-[#100e0c]"
                      >
                        <div className="relative aspect-[3/2]">
                          <ExerciseArt name={exercise.name} />

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3.5 pb-3 pt-10">
                            <p className="text-sm font-semibold leading-5 text-white">
                              {exercise.name}
                            </p>
                            <p className="mt-1 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em]">
                              <span className="text-zinc-400">
                                {exercise.notes}
                              </span>
                              <span className="font-display text-sm tracking-wide text-orange-400">
                                {exercise.sets} × {exercise.reps}
                              </span>
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-3xl border border-dashed border-white/15 px-6 py-10 text-zinc-500">
              The exercise library is empty. Run the database seed to load the
              template sessions.
            </p>
          )}
        </div>
      </section>

      {/* 05. GYM FLOOR */}
      <section id="floor" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
          The room
        </p>

        <h2 className="font-display mt-4 max-w-3xl text-5xl font-semibold uppercase leading-none md:text-7xl">
          A floor built around the <span className="text-orange-500">bar.</span>
        </h2>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
          {floor.map((item, index) => (
            <article key={item.t} className="bg-[#090909] p-8 md:p-10">
              <p className="font-display text-sm tracking-[0.25em] text-zinc-600">
                0{index + 1}
              </p>
              <h3 className="font-display mt-4 text-3xl font-semibold uppercase">
                {item.t}
              </h3>
              <p className="mt-3 max-w-md leading-7 text-zinc-400">{item.d}</p>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            {
              I: Shield,
              t: "Platforms that stay put",
              d: "Bolted racks and deadlift space with room to miss a lift safely.",
            },
            {
              I: Waves,
              t: "Air and light",
              d: "High ceilings, real ventilation, and no mirrored maze.",
            },
            {
              I: Clock3,
              t: "Hours that fit training",
              d: "Early opens for shift workers. Last class leaves time to get home.",
            },
          ].map((item) => (
            <article
              key={item.t}
              className="rounded-3xl border border-white/10 p-6"
            >
              <item.I className="text-orange-500" size={22} />
              <h3 className="mt-5 text-lg font-semibold">{item.t}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-500">{item.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 06. WEEKLY SCHEDULE */}
      <section
        id="schedule"
        className="border-y border-white/10 bg-[#101010] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
                This week
              </p>
              <h2 className="font-display mt-4 text-5xl font-semibold uppercase leading-none md:text-7xl">
                The <span className="text-orange-500">schedule.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-500">
              Open gym runs alongside classes. Members can drop in; coached
              hours are marked below.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {schedule.map((day) => (
              <article
                key={day.day}
                className="rounded-2xl border border-white/10 bg-[#090909] p-4"
              >
                <p className="font-display text-xl font-semibold uppercase text-orange-400">
                  {day.day}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                  {day.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-white/10 pt-3 leading-5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 07. COACHES */}
      <section id="coaches" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
          On the floor
        </p>

        <h2 className="font-display mt-4 text-5xl font-semibold uppercase leading-none md:text-7xl">
          Coaches who <span className="text-orange-500">stay.</span>
        </h2>

        {/* Coach Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {coaches.map((coach) => (
            <article
              key={coach.name}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#101010] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/50"
            >
              {/* Coach Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={coach.image}
                  alt={`${coach.name} - ${coach.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Coach Information */}
              <div className="p-7">
                <h3 className="text-2xl font-semibold">{coach.name}</h3>

                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
                  {coach.role}
                </p>

                <p className="mt-4 leading-7 text-zinc-400">{coach.note}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {quotes.map((quote) => (
            <blockquote
              key={quote.n}
              className="rounded-3xl bg-white/[0.03] p-7"
            >
              <p className="leading-7 text-zinc-300">“{quote.q}”</p>
              <footer className="mt-6 text-sm font-semibold text-orange-400">
                {quote.n}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* 08. MEMBERSHIP CTA */}
        <div
          id="join"
          className="mt-8 flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-orange-500/30 bg-gradient-to-br from-orange-500/15 to-transparent p-8 md:flex-row md:items-end md:p-12"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
              Start this week
            </p>

            <h2 className="font-display mt-4 text-5xl font-semibold uppercase leading-none md:text-7xl">
              Stop waiting.
              <span className="block text-orange-500">Start forging.</span>
            </h2>
          </div>

          <Link
            href="/membership"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-4 font-bold text-black transition hover:bg-orange-400"
          >
            Find your membership <ArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
