import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { getById, remove, update } from "@/modules/procurement/actions";

type RouteParams = { params: Promise<{ id: string }> };

function unauthorized() {
  return NextResponse.json(
    { success: false, status: 401, message: "No autorizado." },
    { status: 401 }
  );
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  const { id } = await params;
  const result = await getById(id);
  return NextResponse.json(result, { status: result.status });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  try {
    const { id } = await params;
    const result = await update(id, await request.json());
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) return unauthorized();

  const { id } = await params;
  const result = await remove(id);
  return NextResponse.json(result, { status: result.status });
}
