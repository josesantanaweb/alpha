import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { remove, update } from "@/modules/supplies/actions";

type RouteParams = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const result = await update(id, await request.json());
    if (!result.success) {
      return NextResponse.json(
        { message: result.message, errors: result.errors },
        { status: result.status }
      );
    }

    return NextResponse.json(result.data, { status: result.status });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Formato JSON inválido.",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  const { id } = await params;
  const result = await remove(id);
  if (!result.success) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json({ message: "Insumo eliminado correctamente." });
}
