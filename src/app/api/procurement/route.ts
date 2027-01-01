import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import {
  create,
  getAdminList,
  removeMany,
} from "@/modules/procurement/actions";

function unauthorized() {
  return NextResponse.json(
    { success: false, status: 401, message: "No autorizado." },
    { status: 401 }
  );
}

export async function GET(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  const result = await getAdminList();
  return NextResponse.json(result, { status: result.status });
}

export async function POST(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  try {
    const result = await create(await request.json(), admin.id);
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  try {
    const body = (await request.json()) as { ids?: unknown };
    const ids = Array.isArray(body.ids)
      ? body.ids.filter((id): id is string => typeof id === "string")
      : [];
    const result = await removeMany(ids);
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}
