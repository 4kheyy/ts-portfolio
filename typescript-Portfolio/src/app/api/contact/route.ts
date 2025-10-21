import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 }
    );
  }

  console.log("📩 New contact message:", { name, email, message });

  return NextResponse.json({ message: "Message received!" }, { status: 200 });
}
