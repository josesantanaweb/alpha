import { NextResponse } from "next/server";
import { validateCoupon } from "@/modules/coupons/actions";

export async function POST(request: Request) {
  try {
    const result = await validateCoupon(await request.json());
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
