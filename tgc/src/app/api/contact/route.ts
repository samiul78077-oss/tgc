import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const type = String(body.type || "").trim();

    if (!name || !email || !subject || !message || !type) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    // This demo endpoint accepts the submission and logs it server-side.
    // To persist submissions, connect this route to Supabase (insert into a
    // `submissions` table) or send an email/notification.
    console.log("[THAKUR360 contact submission]", {
      name,
      email,
      phone: String(body.phone || "").trim(),
      type,
      subject,
      location: String(body.location || "").trim(),
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 },
    );
  }
}
