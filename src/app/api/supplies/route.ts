import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { create, getAdminList, removeMany } from "@/modules/supplies/actions";

export async function GET(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  const result = await getAdminList();
  if (!result.success) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json(result.data, { status: result.status });
}

export async function POST(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  try {
    const result = await create(await request.json());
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

export async function DELETE(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { ids?: unknown };
    const result = await removeMany(
      Array.isArray(body.ids)
        ? body.ids.filter((id) => typeof id === "string")
        : []
    );
    if (!result.success) {
      return NextResponse.json(
        { message: result.message, errors: result.errors },
        { status: result.status }
      );
    }

    return NextResponse.json(
      { message: result.message ?? "Insumos eliminados correctamente." },
      { status: result.status }
    );
  } catch {
    return NextResponse.json(
      { message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}
