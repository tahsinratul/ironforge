import { Role } from "../generated/prisma/client";
import { prisma } from "../src/lib/prisma";

async function main() {
  const email = process.argv[2];
  const role = (process.argv[3] || "ADMIN").toUpperCase() as Role;

  if (!email || !Object.values(Role).includes(role)) {
    throw new Error(
      "Usage: npx tsx prisma/promote-user.ts email@example.com ADMIN|TRAINER|MEMBER",
    );
  }

  const user = await prisma.user.update({
    where: { email },
    data: { role },
  });

  if (role === "MEMBER") {
    await prisma.member.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id },
    });
  }

  if (role === "TRAINER") {
    await prisma.trainer.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id },
    });
  }

  console.log(`Success: ${email} is now ${role}`);
}

main()
  .catch((error) => {
    console.error("Failed to promote user:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
