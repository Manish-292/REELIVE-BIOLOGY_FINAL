import { NextResponse } from "next/server";
import { clearAdminSessionCookie } from "@/lib/authStore";

export async function POST() {
  await clearAdminSessionCookie();
  return NextResponse.json({ success: true, message: "Logged out successfully." });
}
