import { NextResponse } from "next/server";

const COOKIE_NAME = "session";

export async function GET(request) {
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: "/login" },
  });
  
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = process.env.HTTPS === "true";

  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd && isHttps,
    maxAge: 0,
    path: "/",
  });
  
  return response;
}
