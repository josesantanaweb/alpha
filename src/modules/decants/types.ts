import type { Prisma } from "@prisma/client";

export type DecantWithPerfume = Prisma.DecantGetPayload<{
  include: { perfume: true };
}>;
