"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";

export async function checkIn() {
  const user = await requireRole("MEMBER", "ADMIN");

  // Find existing member or create a new one
  const member = await prisma.member.upsert({
    where: {
      userId: user.id,
    },
    update: {},
    create: {
      userId: user.id,
    },
  });

  // Check whether the member is already checked in
  const openAttendance = await prisma.attendance.findFirst({
    where: {
      memberId: member.id,
      checkedOutAt: null,
    },
  });

  if (openAttendance) {
    throw new Error("You are already checked in");
  }

  // Create attendance record
  await prisma.attendance.create({
    data: {
      memberId: member.id,
    },
  });

  revalidatePath("/dashboard/member");

  return {
    success: true,
    message: "Checked in successfully",
  };
}

export async function checkOut() {
  const user = await requireRole("MEMBER", "ADMIN");

  // Find member profile
  const member = await prisma.member.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (!member) {
    throw new Error("Member profile not found");
  }

  // Find active attendance
  const openAttendance = await prisma.attendance.findFirst({
    where: {
      memberId: member.id,
      checkedOutAt: null,
    },
    orderBy: {
      checkedInAt: "desc",
    },
  });

  if (!openAttendance) {
    throw new Error("No active check-in");
  }

  // Update checkout time
  await prisma.attendance.update({
    where: {
      id: openAttendance.id,
    },
    data: {
      checkedOutAt: new Date(),
    },
  });

  revalidatePath("/dashboard/member");

  return {
    success: true,
    message: "Checked out successfully",
  };
}
