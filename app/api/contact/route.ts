import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // Parse the incoming data (works if you send JSON)
    const data = await request.json();

    // Log the received form data in your VS Code / local terminal
    console.log("Local contact form received:", data);

    // Optional: Simulate a 1-second network delay to test loading spinners
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json(
      { success: true, message: "Message received locally!" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 400 },
    );
  }
}
