import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/server/auth";
import { prisma } from "@/lib/server/prisma";
import { addStoredUserPoints, getStoredUserPoints } from "@/lib/server/user-points-store";

export async function getCurrentUserTotalPoints() {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;

    if (!userId) {
      return 0;
    }

    const record = await prisma.userTotalPoints.findUnique({
      where: { userId }
    });

    if (record) {
      return record.totalPoints;
    }

    return await getStoredUserPoints(userId);
  } catch {
    try {
      const session = await getServerSession(authOptions);
      const userId = session?.user?.id;
      if (!userId) {
        return 0;
      }

      return await getStoredUserPoints(userId);
    } catch {
      return 0;
    }
  }
}

export async function addToUserTotalPoints(userId: string, amount: number) {
  try {
    const record = await prisma.userTotalPoints.upsert({
      where: { userId },
      update: {
        totalPoints: {
          increment: Math.round(amount)
        }
      },
      create: {
        userId,
        totalPoints: Math.round(amount)
      }
    });

    return record.totalPoints;
  } catch {
    return addStoredUserPoints(userId, amount);
  }
}
