import { NextResponse } from "next/server";
import { createUser, hasUsers } from "@/lib/users";

export const runtime = "nodejs";

export async function POST(request) {
  if (hasUsers()) {
    return NextResponse.redirect(new URL("/login", request.url), 303);
  }
  const formData = await request.formData();
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";

  const result = createUser(email, password, true);
  if (!result.ok) {
    return NextResponse.redirect(new URL("/setup?error=1", request.url), 303);
  }

  return NextResponse.redirect(new URL("/setup?success=1", request.url), 303);
}
