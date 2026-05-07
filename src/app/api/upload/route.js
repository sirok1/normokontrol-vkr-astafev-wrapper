import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/session";
import { userTargetFolder } from "@/lib/paths";

const allowedExtensions = new Set([".doc", ".docx", ".txt"]);
export const runtime = "nodejs";

function relativeRedirect(location) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: location },
  });
}

export async function POST(request) {
  const sessionUser = getSessionUserFromRequest(request);
  if (!sessionUser) {
    return relativeRedirect("/login");
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!file || typeof file === "string" || !file.name) {
    return relativeRedirect("/upload?error=missing");
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!allowedExtensions.has(ext)) {
    return relativeRedirect("/upload?error=type");
  }

  // Preserve Cyrillic, spaces, and other common characters
  const safeName = file.name.replace(/[^\w\sа-яА-ЯёЁ.-]/g, "_");
  const folder = userTargetFolder(sessionUser.email);
  try {
    fs.mkdirSync(folder, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(folder, safeName), buffer);
  } catch {
    return relativeRedirect("/upload?error=save");
  }

  return relativeRedirect("/upload?success=1");
}