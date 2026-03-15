import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(request: Request) {
  const body = await request.json();
  memoryStore.notices.push(body);
  return NextResponse.json({ ok: true, message: "Notice scheduled for students and teachers." });
}
