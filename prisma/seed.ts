import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const plans = [
  {
    name: "Starter",
    description: "Build a consistent training habit.",
    price: 2900,
    durationDays: 30,
    features: ["Full gym access", "Locker access", "Fitness assessment"],
  },
  {
    name: "Pro",
    description: "More coaching, more progress.",
    price: 6900,
    durationDays: 90,
    features: ["Everything in Starter", "Trainer consultation", "Monthly progress review"],
  },
  {
    name: "Elite",
    description: "The complete IRONFORGE experience.",
    price: 14900,
    durationDays: 180,
    features: [
      "Everything in Pro",
      "Priority trainer booking",
      "Nutrition consultation",
      "Guest passes",
    ],
  },
];

const library = [
  {
    title: "Push",
    description: "Horizontal and overhead pressing, plus the arm work that finishes the session.",
    exercises: [
      { name: "Barbell Bench Press", sets: 4, reps: "6–8", notes: "Chest" },
      { name: "Incline Dumbbell Press", sets: 3, reps: "8–10", notes: "Chest" },
      { name: "Overhead Press", sets: 4, reps: "5–6", notes: "Shoulders" },
      { name: "Weighted Dip", sets: 3, reps: "8–12", notes: "Chest" },
      { name: "Cable Fly", sets: 3, reps: "12–15", notes: "Chest" },
      { name: "Lateral Raise", sets: 3, reps: "12–15", notes: "Shoulders" },
      { name: "Triceps Pushdown", sets: 3, reps: "10–12", notes: "Arms" },
    ],
  },
  {
    title: "Pull",
    description: "A heavy hinge, then rows and pulldowns so the back does the work.",
    exercises: [
      { name: "Conventional Deadlift", sets: 4, reps: "5", notes: "Posterior" },
      { name: "Pull-Up", sets: 4, reps: "6–10", notes: "Back" },
      { name: "Barbell Row", sets: 4, reps: "8", notes: "Back" },
      { name: "Chest-Supported Row", sets: 3, reps: "10–12", notes: "Back" },
      { name: "Face Pull", sets: 3, reps: "15", notes: "Shoulders" },
      { name: "Barbell Curl", sets: 3, reps: "10", notes: "Arms" },
      { name: "Hammer Curl", sets: 3, reps: "12", notes: "Arms" },
    ],
  },
  {
    title: "Lower",
    description: "Squat pattern first, then unilateral work and the posterior chain.",
    exercises: [
      { name: "Back Squat", sets: 4, reps: "5–6", notes: "Quads" },
      { name: "Romanian Deadlift", sets: 3, reps: "8", notes: "Posterior" },
      { name: "Walking Lunge", sets: 3, reps: "10 / leg", notes: "Quads" },
      { name: "Leg Press", sets: 3, reps: "12", notes: "Quads" },
      { name: "Lying Leg Curl", sets: 3, reps: "12", notes: "Hamstrings" },
      { name: "Standing Calf Raise", sets: 4, reps: "10–12", notes: "Calves" },
      { name: "Hanging Leg Raise", sets: 3, reps: "10–15", notes: "Core" },
    ],
  },
  {
    title: "Conditioning",
    description: "Short, hard pieces that keep strength days honest.",
    exercises: [
      { name: "Kettlebell Swing", sets: 4, reps: "15", notes: "Engine" },
      { name: "Assault Bike", sets: 6, reps: "20s on / 40s off", notes: "Engine" },
      { name: "Farmer Carry", sets: 4, reps: "40 m", notes: "Grip" },
      { name: "Box Jump", sets: 4, reps: "6", notes: "Power" },
      { name: "Battle Rope", sets: 4, reps: "20s", notes: "Engine" },
      { name: "Sled Push", sets: 6, reps: "20 m", notes: "Legs" },
      { name: "Plank", sets: 3, reps: "45s", notes: "Core" },
    ],
  },
];

async function main() {
  for (const plan of plans) {
    const id = plan.name.toLowerCase();
    await prisma.membershipPlan.upsert({
      where: { id },
      update: {},
      create: { id, ...plan },
    });
  }

  const coach = await prisma.user.upsert({
    where: { email: "coach@ironforge.gym" },
    update: { name: "Ironforge Coaching", role: "TRAINER" },
    create: {
      id: "seed-coach",
      name: "Ironforge Coaching",
      email: "coach@ironforge.gym",
      emailVerified: true,
      role: "TRAINER",
    },
  });

  const trainer = await prisma.trainer.upsert({
    where: { userId: coach.id },
    update: {
      specialty: "Strength & conditioning",
      bio: "House programs for the IRONFORGE floor.",
    },
    create: {
      userId: coach.id,
      specialty: "Strength & conditioning",
      bio: "House programs for the IRONFORGE floor.",
    },
  });

  for (const plan of library) {
    const existing = await prisma.workoutPlan.findFirst({
      where: { trainerId: trainer.id, title: plan.title, memberId: null },
      include: { exercises: true },
    });

    if (existing?.exercises.length) continue;

    if (existing) {
      await prisma.exercise.createMany({
        data: plan.exercises.map((exercise) => ({
          ...exercise,
          workoutPlanId: existing.id,
        })),
      });
      continue;
    }

    await prisma.workoutPlan.create({
      data: {
        title: plan.title,
        description: plan.description,
        trainerId: trainer.id,
        exercises: { create: plan.exercises },
      },
    });
  }

  const count = await prisma.exercise.count({
    where: { workoutPlan: { trainerId: trainer.id, memberId: null } },
  });
  console.log(`Seeded membership plans and ${count} library exercises.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
