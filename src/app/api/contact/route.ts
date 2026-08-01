import { NextRequest, NextResponse } from "next/server";
import { createMessage } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, service, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
  }

  const saved = createMessage({
    id: crypto.randomUUID(),
    name,
    email,
    service: service || "Not specified",
    message,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, message: saved }, { status: 201 });
}
