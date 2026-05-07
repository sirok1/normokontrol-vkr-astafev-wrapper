import { NextResponse } from "next/server";
import { createUser, hasUsers } from "@/lib/users";

export const runtime = "nodejs";

function relativeRedirect(location) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: location },
  });
}

export async function POST(request) {
  if (hasUsers()) {
    return relativeRedirect("/login");
  }
  const formData = await request.formData();
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";

  const result = createUser(email, password, true);
  if (!result.ok) {
    return relativeRedirect("/setup?error=1");
  }

  return relativeRedirect("/setup?success=1");
}
