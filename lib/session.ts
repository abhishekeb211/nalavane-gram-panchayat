import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { StaffRole } from "./types";

export const STAFF_COOKIE = "nalavane_staff";
export const STAFF_COOKIE_MAX_AGE = 60 * 60 * 8;

export interface StaffSession {
  role: StaffRole;
}

export type IssuedRole = Exclude<StaffRole, "admin">;

export function isRole(value: string): value is StaffRole {
  return value === "admin" || value === "publisher" || value === "reviewer";
}

export function passwordMatches(input: string, expected: string): boolean {
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

export function signSession(role: IssuedRole, secret: string): string {
  const mac = createHmac("sha256", secret).update(role).digest("base64url");
  return `${role}.${mac}`;
}

function nonemptyEnv(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim() ? value : undefined;
}

export function staffSecret(): string | undefined {
  return nonemptyEnv("STAFF_PASSWORD");
}

/** Publish secret only when it is set and different from the reviewer password. */
export function publishSecret(): string | undefined {
  const reviewer = staffSecret();
  const publish = nonemptyEnv("STAFF_PUBLISH_PASSWORD");
  if (!reviewer || !publish || publish === reviewer) return undefined;
  return publish;
}

/**
 * Role comes from the secret that matched, never from the client.
 * The same string for both env vars is reviewer, so one shared password cannot publish.
 * Publisher cookies are signed with the publish password so the reviewer password cannot mint them.
 */
export function roleFromPassword(password: string): IssuedRole | null {
  const reviewer = staffSecret();
  if (!reviewer) return null;
  const publish = publishSecret();
  if (publish && passwordMatches(password, publish)) return "publisher";
  if (passwordMatches(password, reviewer)) return "reviewer";
  return null;
}

export function readSessionToken(
  token: string,
  reviewerSecret: string,
  publishSecretValue?: string,
): StaffRole | null {
  const splitAt = token.indexOf(".");
  if (splitAt <= 0) return null;
  const role = token.slice(0, splitAt);
  const mac = token.slice(splitAt + 1);
  if (!isRole(role) || role === "admin") return null;
  const secret = role === "publisher" ? publishSecretValue : reviewerSecret;
  if (!secret || (role === "publisher" && secret === reviewerSecret)) return null;
  const expected = createHmac("sha256", secret).update(role).digest("base64url");
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  return role;
}

export function staffCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}

export async function getSession(): Promise<StaffSession | null> {
  const secret = staffSecret();
  if (!secret) return null;
  const jar = await cookies();
  const token = jar.get(STAFF_COOKIE)?.value;
  if (!token) return null;
  const role = readSessionToken(token, secret, publishSecret());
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
