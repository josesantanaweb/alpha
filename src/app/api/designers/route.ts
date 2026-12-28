import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { handleAdminBulkDelete } from "@/lib/admin-bulk-delete";
import { parsePaginationParams } from "@/lib/pagination";
import { create, getAll, removeMany } from "@/modules/designers/actions";

export async function GET(request: NextRequest) {
  const result = await getAll(
    parsePaginationParams(request.nextUrl.searchParams)
  );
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
    const body = await request.json();

    const result = await create(body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.message, errors: result.errors },
        { status: result.status }
      );
    }

    return NextResponse.json(result.data, { status: result.status });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Formato JSON inválido.";
    return NextResponse.json({ message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  return handleAdminBulkDelete(request, removeMany);
}
