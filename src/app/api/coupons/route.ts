import { NextResponse, type NextRequest } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { handleAdminBulkDelete } from "@/lib/admin-bulk-delete";
import { parsePaginationParams } from "@/lib/pagination";
import { create, getAll, removeMany } from "@/modules/coupons/actions";

export async function GET(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json(
      { success: false, status: 401, message: "No autorizado." },
      { status: 401 }
    );
  }

  const result = await getAll(
    parsePaginationParams(request.nextUrl.searchParams)
  );
  return NextResponse.json(result, { status: result.status });
}

export async function POST(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json(
      { success: false, status: 401, message: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const result = await create(await request.json());
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        status: 400,
        message: "Formato JSON inválido.",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  return handleAdminBulkDelete(request, removeMany);
}
