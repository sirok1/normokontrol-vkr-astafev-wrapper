import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/session";
import { userTargetFolder } from "@/lib/paths";

const allowedExtensions = new Set([".doc", ".docx", ".txt"]);
export const runtime = "nodejs";

export async function POST(request) {
  const sessionUser = getSessionUserFromRequest(request);
  if (!sessionUser) {
    return NextResponse.redirect(new URL("/login", request.url), 303);
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!file || typeof file === "string" || !file.name) {
    return NextResponse.redirect(new URL("/upload?error=missing", request.url), 303);
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!allowedExtensions.has(ext)) {
    return NextResponse.redirect(new URL("/upload?error=type", request.url), 303);
  }

  // Preserve Cyrillic, spaces, and other common characters
  const safeName = file.name.replace(/[^\w\sа-яА-ЯёЁ.-]/g, "_");
  const folder = userTargetFolder(sessionUser.email);
  try {
    fs.mkdirSync(folder, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(folder, safeName), buffer);
  } catch {
    return NextResponse.redirect(new URL("/upload?error=save", request.url), 303);
  }

  return NextResponse.redirect(new URL("/upload?success=1", request.url), 303);
}