import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(request: Request) {
  const body = await request.json();
  memoryStore.signups.push(body);
  return NextResponse.json({
    ok: true,
    message: "Signup request submitted. You will receive notification once admin approves your account."
  });
}
