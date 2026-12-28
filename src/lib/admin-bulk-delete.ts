import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import type { ApiResult } from "@/modules/shared/types";
import { BulkDeleteSchema } from "@/modules/admin/schema";

type RemoveMany = (ids: string[]) => Promise<ApiResult<null>>;

export async function handleAdminBulkDelete(
  request: NextRequest,
  removeMany: RemoveMany
) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json(
      { success: false, status: 401, message: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const parsed = BulkDeleteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          status: 400,
          message: "Selecciona al menos un registro válido.",
        },
        { status: 400 }
      );
    }

    const result = await removeMany(parsed.data.ids);
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}
