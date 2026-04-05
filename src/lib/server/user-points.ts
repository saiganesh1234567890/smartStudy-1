import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/server/auth";
import { prisma } from "@/lib/server/prisma";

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

    return record?.totalPoints ?? 0;
  } catch {
    return 0;
  }
}
