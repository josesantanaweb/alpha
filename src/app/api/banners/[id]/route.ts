import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/admin-auth";
import { getOne, remove, update } from "@/modules/banners/actions";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: RouteParams) {
  const { id } = await params;

  const result = await getOne(id);

  if (!result.success) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json(result.data, { status: result.status });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();

    const result = await update(id, body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.message, errors: result.errors },
        { status: result.status }
      );
    }

    return NextResponse.json(result.data, { status: result.status });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Invalid JSON format";
    return NextResponse.json({ message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const admin = await authenticateAdmin(request);
  if (!admin) {
    return NextResponse.json({ message: "No autorizado." }, { status: 401 });
  }

  try {
    const { id } = await params;

    const result = await remove(id);

    if (!result.success) {
      return NextResponse.json(
        { message: result.message },
        { status: result.status }
      );
    }

    return NextResponse.json(
      { message: result.message },
      { status: result.status }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
