import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const COOKIE_NAME = "session";
const SECRET = process.env.SESSION_SECRET || "change-me";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export function signSession(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      isAdmin: Boolean(user.isAdmin),
    },
    SECRET,
    { expiresIn: "7d" }
  );
}

export function verifySession(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    console.error("verifySession error:", e);
    return null;
  }
}

export async function getSessionUser() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  console.log("getSessionUser token:", token ? "exists" : "missing");
  if (!token) return null;
  return verifySession(token);
}

export function getSessionUserFromRequest(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function setSessionCookie(user) {
  const token = signSession(user);
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = process.env.HTTPS === "true";
  
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd && isHttps,
    maxAge: MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function clearSessionCookie() {
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = process.env.HTTPS === "true";

  const store = await cookies();
  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd && isHttps,
    maxAge: 0,
    path: "/",
  });
}
