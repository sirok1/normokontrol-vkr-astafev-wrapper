import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/session";
import { createUser } from "@/lib/users";

export const runtime = "nodejs";

function relativeRedirect(location) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: location },
  });
}

export async function POST(request) {
  const sessionUser = getSessionUserFromRequest(request);
  if (!sessionUser || !sessionUser.isAdmin) {
    return relativeRedirect("/");
  }

  const formData = await request.formData();
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";
  const isAdmin = formData.get("isAdmin") === "on";

  const result = createUser(email, password, isAdmin);
  if (!result.ok) {
    return relativeRedirect("/admin?error=1");
  }

  return relativeRedirect("/admin?success=1");
}
