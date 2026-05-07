import path from "path";

export function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}

export function emailToFolder(email) {
  const normalized = normalizeEmail(email);
  const safe = normalized.replace(/[^a-z0-9@._-]/g, "_");
  return safe || "user";
}

export function targetBaseDir() {
  const cwd = /* turbopackIgnore: true */ process.cwd();
  return process.env.TARGET_BASE_DIR || path.join(cwd, "target");
}

export function userTargetFolder(email) {
  return path.join(targetBaseDir(), emailToFolder(email));
}
