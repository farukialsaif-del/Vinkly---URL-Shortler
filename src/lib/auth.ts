import {
  createHmac,
  randomBytes,
  randomUUID,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { BRAND } from "@/lib/brand";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
}

interface StoredUser extends PublicUser {
  passwordHash: string;
  createdAt: number;
}

interface SessionPayload extends PublicUser {
  exp: number;
}

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const SESSION_COOKIE_NAME = `${BRAND.storagePrefix}-session`;

const globalForAuth = globalThis as unknown as {
  __vinklyUserStore?: Map<string, StoredUser>;
};

const userStore: Map<string, StoredUser> =
  globalForAuth.__vinklyUserStore ?? new Map<string, StoredUser>();

if (!globalForAuth.__vinklyUserStore) {
  globalForAuth.__vinklyUserStore = userStore;
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET?.trim() ||
    `${BRAND.storagePrefix}-session-secret-change-in-production`
  );
}

/**
 * Hashes a plain-text password with a random 16-byte salt using scrypt.
 */
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

/**
 * Verifies a plain-text password against a stored salt:hash string in constant time.
 */
function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const keyBuffer = Buffer.from(keyHex, "hex");
  const derivedBuffer = scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return timingSafeEqual(keyBuffer, derivedBuffer);
}

function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

/**
 * Registers a new user account. Throws an Error with code "EMAIL_EXISTS" on duplicate email.
 */
export function registerUser(input: {
  name: string;
  email: string;
  password: string;
}): PublicUser {
  const normalizedEmail = input.email.trim().toLowerCase();
  if (userStore.has(normalizedEmail)) {
    const err = new Error("An account with this email already exists.");
    (err as Error & { code?: string }).code = "EMAIL_EXISTS";
    throw err;
  }

  const user: StoredUser = {
    id: randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(input.password),
    createdAt: Date.now(),
  };

  userStore.set(normalizedEmail, user);
  return toPublicUser(user);
}

/**
 * Authenticates an email/password pair, returning the public user or null.
 */
export function authenticateUser(
  email: string,
  password: string
): PublicUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const user = userStore.get(normalizedEmail);
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;
  return toPublicUser(user);
}

/**
 * Signs a stateless HMAC-SHA256 session token for the given user.
 */
export function signSessionToken(user: PublicUser): string {
  const payload: SessionPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url"
  );
  const signature = createHmac("sha256", getAuthSecret())
    .update(encodedPayload)
    .digest("base64url");
  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies a signed session token and returns the user payload or null if invalid/expired.
 */
export function verifySessionToken(token: string): PublicUser | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSig = createHmac("sha256", getAuthSecret())
    .update(encodedPayload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;
    if (
      typeof parsed.id !== "string" ||
      typeof parsed.name !== "string" ||
      typeof parsed.email !== "string" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: parsed.id,
      name: parsed.name,
      email: parsed.email,
    };
  } catch {
    return null;
  }
}

/**
 * Extracts and verifies the authenticated user from a NextRequest's session cookie.
 */
export function getSessionUser(request: NextRequest): PublicUser | null {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

function isSecureRequest(request?: NextRequest): boolean {
  if (!request) return process.env.NODE_ENV === "production";
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (forwardedProto) return forwardedProto === "https";
  return request.nextUrl.protocol === "https:";
}

/**
 * Attaches an HTTP-only signed session cookie to a NextResponse.
 */
export function setSessionCookie(
  response: NextResponse,
  user: PublicUser,
  request?: NextRequest
): void {
  const token = signSessionToken(user);
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

/**
 * Clears the authentication session cookie on a NextResponse.
 */
export function clearSessionCookie(
  response: NextResponse,
  request?: NextRequest
): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: 0,
  });
}
