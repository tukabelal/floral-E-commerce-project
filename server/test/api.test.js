import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

// Registered users are written to DATA_DIR, so each test run gets a clean folder.
const dataDir = await mkdtemp(path.join(tmpdir(), "bloom-api-"));
process.env.DATA_DIR = dataDir;
process.env.JWT_SECRET = "test-secret";

const { createApp } = await import("../src/app.js");

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await rm(dataDir, { recursive: true, force: true });
});

async function call(method, url, { body, token } = {}) {
  const response = await fetch(`${baseUrl}${url}`, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: response.status, body: await response.json() };
}

test("health check answers", async () => {
  const { status, body } = await call("GET", "/api/health");
  assert.equal(status, 200);
  assert.equal(body.status, "ok");
});

test("the catalogue has both categories", async () => {
  const { status, body } = await call("GET", "/api/products");
  assert.equal(status, 200);
  assert.equal(body.count, 34);
  assert.deepEqual(
    [...new Set(body.items.map((item) => item.category))].sort(),
    ["plants", "tools"]
  );
});

test("products can be filtered by category", async () => {
  const { body } = await call("GET", "/api/products?category=tools");
  assert.equal(body.count, 18);
  assert.ok(body.items.every((item) => item.category === "tools"));
});

test("search matches names", async () => {
  const { body } = await call("GET", "/api/products?q=monstera");
  assert.equal(body.count, 1);
  assert.equal(body.items[0].name, "Monstera Deliciosa");
});

test("sale and best seller filters work", async () => {
  const sale = await call("GET", "/api/products?onSale=true");
  assert.ok(sale.body.items.length > 0);
  assert.ok(sale.body.items.every((item) => item.onSale));

  const best = await call("GET", "/api/products?bestSeller=true");
  assert.ok(best.body.items.every((item) => item.bestSeller));
});

test("one product can be fetched by id", async () => {
  const { status, body } = await call("GET", "/api/products/104");
  assert.equal(status, 200);
  assert.equal(body.name, "Two-Tone Ridged Pot");
  assert.equal(body.category, "tools");
});

test("unknown and invalid product ids are rejected", async () => {
  const missing = await call("GET", "/api/products/9999");
  assert.equal(missing.status, 404);

  const invalid = await call("GET", "/api/products/banana");
  assert.equal(invalid.status, 400);
});

test("signing up returns a token that identifies the user", async () => {
  const signup = await call("POST", "/api/auth/signup", {
    body: { name: "Tuka", email: "tuka@example.com", password: "supersecret" },
  });
  assert.equal(signup.status, 201);
  assert.ok(signup.body.token);
  assert.equal(signup.body.user.email, "tuka@example.com");
  assert.equal(signup.body.user.passwordHash, undefined);

  const me = await call("GET", "/api/auth/me", { token: signup.body.token });
  assert.equal(me.status, 200);
  assert.equal(me.body.user.name, "Tuka");
});

test("the same email cannot register twice", async () => {
  const { status, body } = await call("POST", "/api/auth/signup", {
    body: { name: "Someone else", email: "tuka@example.com", password: "supersecret" },
  });
  assert.equal(status, 409);
  assert.match(body.error, /already registered/i);
});

test("short passwords and bad emails are rejected", async () => {
  const shortPassword = await call("POST", "/api/auth/signup", {
    body: { name: "Tuka", email: "new@example.com", password: "short" },
  });
  assert.equal(shortPassword.status, 400);

  const badEmail = await call("POST", "/api/auth/signup", {
    body: { name: "Tuka", email: "not-an-email", password: "supersecret" },
  });
  assert.equal(badEmail.status, 400);
});

test("logging in checks the password", async () => {
  const wrong = await call("POST", "/api/auth/login", {
    body: { email: "tuka@example.com", password: "wrong-password" },
  });
  assert.equal(wrong.status, 401);

  const right = await call("POST", "/api/auth/login", {
    body: { email: "tuka@example.com", password: "supersecret" },
  });
  assert.equal(right.status, 200);
  assert.ok(right.body.token);
});

test("protected routes need a token", async () => {
  const me = await call("GET", "/api/auth/me");
  assert.equal(me.status, 401);

  const remove = await call("DELETE", "/api/auth/account");
  assert.equal(remove.status, 401);

  const forged = await call("GET", "/api/auth/me", { token: "not.a.real.token" });
  assert.equal(forged.status, 401);
});

test("deleting an account removes it for good", async () => {
  const login = await call("POST", "/api/auth/login", {
    body: { email: "tuka@example.com", password: "supersecret" },
  });
  const deleted = await call("DELETE", "/api/auth/account", { token: login.body.token });
  assert.equal(deleted.status, 200);
  assert.equal(deleted.body.deleted, true);

  const again = await call("POST", "/api/auth/login", {
    body: { email: "tuka@example.com", password: "supersecret" },
  });
  assert.equal(again.status, 401);
});

test("unknown routes return JSON 404", async () => {
  const { status, body } = await call("GET", "/api/nope");
  assert.equal(status, 404);
  assert.match(body.error, /No route/);
});
