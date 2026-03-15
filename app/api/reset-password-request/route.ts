import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(request: Request) {
  const { username } = await request.json();
  memoryStore.resetRequests.push({ username, status: "pending" });
  return NextResponse.json({
    ok: true,
    message: "Reset request sent to admin. After approval, new password will be shared via WhatsApp."
  });
}
