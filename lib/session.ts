import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { StaffRole } from "./types";

export const STAFF_COOKIE = "nalavane_staff";

export interface StaffSession {
  role: StaffRole;
}

export function isRole(value: string): value is StaffRole {
  return value === "admin" || value === "publisher" || value === "reviewer";
}

export function passwordMatches(input: string, expected: string): boolean {
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

export function signSession(role: StaffRole, secret: string): string {
  const mac = createHmac("sha256", secret).update(role).digest("base64url");
  return `${role}.${mac}`;
}

export function readSessionToken(token: string, secret: string): StaffRole | null {
  const splitAt = token.indexOf(".");
  if (splitAt <= 0) return null;
  const role = token.slice(0, splitAt);
  const mac = token.slice(splitAt + 1);
  if (!isRole(role)) return null;
  const expected = createHmac("sha256", secret).update(role).digest("base64url");
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  return role;
}

export function staffSecret(): string | undefined {
  const value = process.env.STAFF_PASSWORD;
  return value && value.trim() ? value : undefined;
}

export async function getSession(): Promise<StaffSession | null> {
  const secret = staffSecret();
  if (!secret) return null;
  const jar = await cookies();
  const token = jar.get(STAFF_COOKIE)?.value;
  if (!token) return null;
  const role = readSessionToken(token, secret);
  if (!role) return null;
  return { role };
}

export async function requireSession(): Promise<StaffSession> {
  const session = await getSession();
  if (!session) redirect("/staff/login");
  return session;
}

export function canPublish(role: StaffRole): boolean {
  return role === "admin" || role === "publisher";
}
