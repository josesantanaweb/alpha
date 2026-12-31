import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { applyCatalogPricing } from "@/modules/pricing-calculator/actions";

export async function POST(request: NextRequest) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json(
      { success: false, status: 401, message: "No autorizado." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, status: 400, message: "Formato JSON inválido." },
      { status: 400 }
    );
  }

  const result = await applyCatalogPricing(body);
  return NextResponse.json(result, { status: result.status });
}
