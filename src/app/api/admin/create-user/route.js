import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/session";
import { createUser } from "@/lib/users";

export const runtime = "nodejs";

export async function POST(request) {
  const sessionUser = getSessionUserFromRequest(request);
  if (!sessionUser || !sessionUser.isAdmin) {
    return NextResponse.redirect(new URL("/", request.url), 303);
  }

  const formData = await request.formData();
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";
  const isAdmin = formData.get("isAdmin") === "on";

  const result = createUser(email, password, isAdmin);
  if (!result.ok) {
    return NextResponse.redirect(new URL("/admin?error=1", request.url), 303);
  }

  return NextResponse.redirect(new URL("/admin?success=1", request.url), 303);
}
