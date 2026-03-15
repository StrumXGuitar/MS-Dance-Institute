import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(request: Request) {
  const body = await request.json();
  memoryStore.purchases.push(body);
  return NextResponse.json({
    ok: true,
    message: "Payment proof submitted. Admin will verify screenshot and transaction ID for activation."
  });
}
