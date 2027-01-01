import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { updateStatus } from "@/modules/procurement/actions";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json(
      { success: false, status: 401, message: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const { id } = await params;
    const result = await updateStatus(id, await request.json());
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }
}
