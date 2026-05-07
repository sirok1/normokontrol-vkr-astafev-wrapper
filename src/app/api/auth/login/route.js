import { NextResponse } from "next/server";
import { authenticateUser } from "@/lib/users";
import { signSession } from "@/lib/session";

export const runtime = "nodejs";

const COOKIE_NAME = "session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function relativeRedirect(location) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: location },
  });
}

export async function POST(request) {
  const formData = await request.formData();
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";

  const user = authenticateUser(email, password);
  if (!user) {
    return relativeRedirect("/login?error=1");
  }

  const response = relativeRedirect("/");
  const token = signSession(user);
  
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = process.env.HTTPS === "true";

  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd && isHttps,
    maxAge: MAX_AGE_SECONDS,
    path: "/",
  });
  
  return response;
}
