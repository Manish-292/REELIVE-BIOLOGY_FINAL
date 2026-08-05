import { NextResponse } from "next/server";
import { verifyOTP, setAdminSessionCookie } from "@/lib/authStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, otp } = body;

    if (!email || !otp) {
      return NextResponse.json(
        { error: "Email ID and OTP verification code are required." },
        { status: 400 }
      );
    }

    const isValid = verifyOTP(email, otp);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid or expired OTP verification code. Please request a new code." },
        { status: 401 }
      );
    }

    // Set secure administrator session cookie
    await setAdminSessionCookie(email);

    return NextResponse.json({
      success: true,
      message: "Administrator authenticated successfully.",
      user: { email, role: "administrator" },
    });
  } catch (error) {
    console.error("Verify OTP API Error:", error);
    return NextResponse.json(
      { error: "An error occurred during verification." },
      { status: 500 }
    );
  }
}
