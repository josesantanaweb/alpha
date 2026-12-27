import { NextRequest, NextResponse } from "next/server";
import { setAuthSessionCookie } from "@/lib/auth-cookie";
import { register } from "@/modules/auth/actions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await register(body);

    if (!result.success || !result.data) {
      return NextResponse.json(
        {
          message: result.message,
          errors: "errors" in result ? result.errors : undefined,
        },
        { status: result.status }
      );
    }

    const response = NextResponse.json(result.data, {
      status: result.status,
    });
    setAuthSessionCookie(response, result.data.token);
    return response;
  } catch {
    return NextResponse.json({ message: "JSON inválido" }, { status: 400 });
  }
}
