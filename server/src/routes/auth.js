import { Router } from "express";
import { randomUUID } from "node:crypto";
import { hashPassword, signToken, verifyPassword } from "../auth.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { readUsers, writeUsers } from "../store.js";

const router = Router();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const publicUser = ({ id, name, email, createdAt }) => ({ id, name, email, createdAt });

function checkCredentials(body) {
  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim().toLowerCase();
  const password = String(body?.password || "");

  if (!EMAIL.test(email)) return { error: "Enter a valid email address" };
  if (password.length < MIN_PASSWORD) {
    return { error: `Password must be at least ${MIN_PASSWORD} characters` };
  }
  return { name, email, password };
}

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  const { error, name, email, password } = checkCredentials(req.body);
  if (error) return res.status(400).json({ error });
  if (!name) return res.status(400).json({ error: "Tell us your name" });

  const users = await readUsers();
  if (users.some((user) => user.email === email)) {
    return res.status(409).json({ error: "That email is already registered" });
  }

  const user = {
    id: randomUUID(),
    name,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await writeUsers(users);

  res.status(201).json({ token: signToken({ sub: user.id }), user: publicUser(user) });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  const user = (await readUsers()).find((entry) => entry.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: "Email or password is not correct" });
  }

  res.json({ token: signToken({ sub: user.id }), user: publicUser(user) });
});

// GET /api/auth/me
router.get("/me", requireAuth, async (req, res) => {
  const user = (await readUsers()).find((entry) => entry.id === req.userId);
  if (!user) return res.status(401).json({ error: "That account no longer exists" });

  res.json({ user: publicUser(user) });
});

// DELETE /api/auth/account
router.delete("/account", requireAuth, async (req, res) => {
  const users = await readUsers();
  const remaining = users.filter((entry) => entry.id !== req.userId);
  if (remaining.length === users.length) {
    return res.status(404).json({ error: "That account no longer exists" });
  }

  await writeUsers(remaining);
  res.json({ deleted: true });
});

export default router;
