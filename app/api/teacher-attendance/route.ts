import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(request: Request) {
  const body = await request.json();
  memoryStore.attendance.push(body);
  return NextResponse.json({ ok: true, message: "Attendance recorded." });
}
