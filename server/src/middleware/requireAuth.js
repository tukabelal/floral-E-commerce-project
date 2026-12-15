import { verifyToken } from "../auth.js";

// Reads the bearer token, checks the signature, and puts the user id on the request.
export function requireAuth(req, res, next) {
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length) : "";
  const payload = verifyToken(token);

  if (!payload) return res.status(401).json({ error: "Sign in to continue" });

  req.userId = payload.sub;
  next();
}
