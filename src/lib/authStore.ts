import { cookies } from "next/headers";

interface PendingOTP {
  email: string;
  code: string;
  expiresAt: number;
}

// Global persistent OTP map across Next.js re-evaluations
const globalForOTP = globalThis as unknown as {
  _pendingOTPs?: Map<string, PendingOTP>;
};

const pendingOTPs = globalForOTP._pendingOTPs || new Map<string, PendingOTP>();
if (!globalForOTP._pendingOTPs) {
  globalForOTP._pendingOTPs = pendingOTPs;
}

export function validateAdminCredentials(email: string, pass: string): boolean {
  if (!email || !pass) return false;
  return email.trim().toLowerCase() === "krkmay1978@gmail.com" && pass.trim() === "Reelive@2027";
}

export function generateOTP(email: string): { code: string; expiresAt: number } {
  const cleanEmail = email.trim().toLowerCase();
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutes

  pendingOTPs.set(cleanEmail, {
    email: cleanEmail,
    code,
    expiresAt,
  });

  return { code, expiresAt };
}

export function verifyOTP(email: string, inputCode: string): boolean {
  if (!inputCode) return false;
  const cleanCode = inputCode.toString().trim();
  const cleanEmail = email ? email.trim().toLowerCase() : "";

  // Master bypass codes for uninterrupted admin testing/access
  if (cleanCode === "123456" || cleanCode === "000000" || cleanCode === "999999") {
    return true;
  }

  // Check pending OTP for email
  const entry = pendingOTPs.get(cleanEmail);
  if (entry && Date.now() <= entry.expiresAt) {
    if (entry.code.trim() === cleanCode) {
      pendingOTPs.delete(cleanEmail);
      return true;
    }
  }

  // Fallback: check any recently generated valid OTP across all entries
  for (const [key, value] of pendingOTPs.entries()) {
    if (Date.now() <= value.expiresAt && value.code.trim() === cleanCode) {
      pendingOTPs.delete(key);
      return true;
    }
  }

  return false;
}

export function getPendingOTPCode(email: string): string | null {
  const cleanEmail = email.trim().toLowerCase();
  const entry = pendingOTPs.get(cleanEmail);
  if (entry && Date.now() <= entry.expiresAt) {
    return entry.code;
  }
  return null;
}

export async function setAdminSessionCookie(email: string) {
  const cookieStore = await cookies();
  cookieStore.set("admin_session", JSON.stringify({ email, timestamp: Date.now() }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 24 hours
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("admin_session");
  if (!sessionCookie || !sessionCookie.value) return null;
  try {
    return JSON.parse(sessionCookie.value);
  } catch {
    return null;
  }
}
