/**
 * G1ASS Authentication Configuration
 * Supports: Google, Facebook, Phone (OTP) via NextAuth.js / Clerk
 */

export interface AuthConfig {
  providers: AuthProvider[];
  sessionStrategy: "jwt" | "database";
  otpLength: number;
  otpExpirySeconds: number;
}

export type AuthProvider = "google" | "facebook" | "phone_otp";

export const authConfig: AuthConfig = {
  providers: ["google", "facebook", "phone_otp"],
  sessionStrategy: "jwt",
  otpLength: 6,
  otpExpirySeconds: 300,
};

// TODO: NextAuth.js / Clerk integration
// TODO: Phone OTP via Twilio or Firebase Auth
// TODO: VIP membership tier verification middleware
