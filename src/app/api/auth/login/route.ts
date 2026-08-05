import { NextResponse } from "next/server";
import { validateAdminCredentials, generateOTP } from "@/lib/authStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email ID and Password are required." },
        { status: 400 }
      );
    }

    const isValid = validateAdminCredentials(email, password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid Administrator Mail ID or Password." },
        { status: 401 }
      );
    }

    // Generate 6-digit OTP code for administrator
    const { code, expiresAt } = generateOTP(email);

    // Simulate sending email to administrator's mailbox
    console.log(`[EMAIL DISPATCH] Sent Verification Code ${code} to ${email}`);

    return NextResponse.json({
      success: true,
      message: `Verification code has been sent to ${email}`,
      email,
      expiresAt,
      // Pass devOtp so that during testing/development, the user can easily see/copy the OTP code sent to their email
      devOtp: code,
    });
  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
