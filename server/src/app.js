import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import { readProducts } from "./store.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", uptime: Math.round(process.uptime()) });
  });

  app.get("/api/categories", (req, res) => {
    const products = readProducts();
    res.json({
      items: [
        { slug: "plants", title: "Plants", count: products.filter((p) => p.category === "plants").length },
        { slug: "tools", title: "Tools & Pots", count: products.filter((p) => p.category === "tools").length },
      ],
    });
  });

  app.use("/api/products", productRoutes);
  app.use("/api/auth", authRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
  });

  app.use((error, req, res, _next) => {
    if (error.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Request body must be valid JSON" });
    }
    console.error(error);
    res.status(500).json({ error: "Something went wrong on the server" });
  });

  return app;
}
