import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { normalizeEmail } from "./paths";

const cwd = /* turbopackIgnore: true */ process.cwd();
const dataPath =
  process.env.USERS_DB_PATH || path.join(cwd, "data", "users.json");

function ensureStore() {
  const dir = path.dirname(dataPath);
  if (dir && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify({ users: [] }, null, 2));
  }
}

function readStore() {
  ensureStore();
  try {
    const raw = fs.readFileSync(dataPath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.users) ? parsed.users : [];
  } catch {
    return [];
  }
}

function writeStore(users) {
  ensureStore();
  fs.writeFileSync(dataPath, JSON.stringify({ users }, null, 2));
}

export function listUsers() {
  return readStore();
}

export function hasUsers() {
  return readStore().length > 0;
}

export function findUserByEmail(email) {
  const normalized = normalizeEmail(email);
  return readStore().find((u) => u.email === normalized) || null;
}

export function createUser(email, password, isAdmin = false) {
  const normalized = normalizeEmail(email);
  if (!normalized || !password) {
    return { ok: false, message: "Укажите email и пароль" };
  }
  const users = readStore();
  if (users.some((u) => u.email === normalized)) {
    return { ok: false, message: "Пользователь с таким email уже существует" };
  }
  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser = {
    id: Date.now().toString(36),
    email: normalized,
    passwordHash,
    isAdmin: Boolean(isAdmin),
    createdAt: new Date().toISOString(),
  };
  users.unshift(newUser);
  writeStore(users);
  return { ok: true, user: newUser };
}

export function authenticateUser(email, password) {
  const user = findUserByEmail(email);
  if (!user) return null;
  if (!bcrypt.compareSync(password || "", user.passwordHash)) {
    return null;
  }
  return user;
}
