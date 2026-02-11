import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { completed } = await request.json();
  await query("UPDATE todos SET completed = ? WHERE id = ?", [
    completed,
    params.id,
  ]);
  return NextResponse.json({ success: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  await query("DELETE FROM todos WHERE id = ?", [params.id]);
  return NextResponse.json({ success: true });
}