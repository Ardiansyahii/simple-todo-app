import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const todos = await query("SELECT * FROM todos ORDER BY created_at DESC");
  return NextResponse.json({ success: true, data: todos });
}

export async function POST(request: Request) {
  const { title, description } = await request.json();

  if (!title) {
    return NextResponse.json(
      { success: false, error: "Title is required" },
      { status: 400 },
    );
  }

  const result = await query(
    "INSERT INTO todos (title, description) VALUES (?, ?)",
    [title, description],
  );

  return NextResponse.json({
    success: true,
    data: { id: (result as any).insertId, title, description },
  });
}