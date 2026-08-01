import { NextRequest, NextResponse } from "next/server";
import { sanityWriteClient } from "@/lib/sanityWriteClient";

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

  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error("SANITY_API_WRITE_TOKEN is not set — contact submission was not saved.");
    return NextResponse.json(
      { error: "Contact form isn't fully configured yet. Please email us directly." },
      { status: 503 }
    );
  }

  try {
    await sanityWriteClient.create({
      _type: "message",
      name,
      email,
      service: service || "Not specified",
      message,
    });
  } catch (err) {
    console.error("Failed to save contact message to Sanity:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
