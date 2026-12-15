import catalogue from "../../server/data/products.json";
import { getDemoUser, setDemoUser, getToken } from "./token";

// The static demo on GitHub Pages has no server behind it. This module answers
// the same requests as server/src, from the same catalogue, so the pages behave
// the same way. Sign-in is a stub: any email with an 8+ character password
// works and no password is ever stored.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const nameFromEmail = (email) => {
  const handle = email.split("@")[0].replace(/[._-]+/g, " ").trim();
  return handle ? handle.replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Plant lover";
};

function findProducts(url) {
  let items = catalogue;
  const category = url.searchParams.get("category");
  const q = url.searchParams.get("q");

  if (category) items = items.filter((product) => product.category === category);
  if (url.searchParams.get("onSale") === "true") items = items.filter((product) => product.onSale);
  if (url.searchParams.get("bestSeller") === "true") items = items.filter((product) => product.bestSeller);
  if (q) {
    const needle = q.trim().toLowerCase();
    items = items.filter((product) =>
      `${product.name} ${product.description}`.toLowerCase().includes(needle)
    );
  }
  return items;
}

export async function demoRequest(method, path, body) {
  await wait(120);
  const url = new URL(path, window.location.origin);

  if (url.pathname === "/products") {
    const items = findProducts(url);
    return { count: items.length, items };
  }

  const single = url.pathname.match(/^\/products\/(\d+)$/);
  if (single) {
    const product = catalogue.find((item) => item.id === Number(single[1]));
    if (!product) throw new Error(`No product with id ${single[1]}`);
    return product;
  }

  if (url.pathname === "/categories") {
    return {
      items: [
        { slug: "plants", title: "Plants", count: catalogue.filter((p) => p.category === "plants").length },
        { slug: "tools", title: "Tools & Pots", count: catalogue.filter((p) => p.category === "tools").length },
      ],
    };
  }

  if (url.pathname === "/auth/signup" && method === "POST") {
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    if (!name) throw new Error("Tell us your name");
    if (!email.includes("@")) throw new Error("Enter a valid email address");
    if (String(body?.password || "").length < 8) throw new Error("Password must be at least 8 characters");

    const user = { id: "demo-user", name, email, createdAt: new Date().toISOString() };
    setDemoUser(user);
    return { token: "demo-token", user };
  }

  if (url.pathname === "/auth/login" && method === "POST") {
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");
    if (!email.includes("@") || password.length < 8) {
      throw new Error("Email or password is not correct");
    }

    const user = { id: "demo-user", name: nameFromEmail(email), email };
    setDemoUser(user);
    return { token: "demo-token", user };
  }

  if (url.pathname === "/auth/me") {
    const user = getToken() && getDemoUser();
    if (!user) throw new Error("Sign in to continue");
    return { user };
  }

  if (url.pathname === "/auth/account" && method === "DELETE") {
    setDemoUser(null);
    return { deleted: true };
  }

  throw new Error(`No route for ${method} ${path}`);
}
