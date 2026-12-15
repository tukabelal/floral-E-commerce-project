import { Router } from "express";
import { readProducts } from "../store.js";

const router = Router();

// GET /api/products?category=plants&q=monstera&onSale=true&bestSeller=true
router.get("/", (req, res) => {
  const { category, q, onSale, bestSeller } = req.query;
  let items = readProducts();

  if (category) items = items.filter((product) => product.category === category);
  if (onSale === "true") items = items.filter((product) => product.onSale);
  if (bestSeller === "true") items = items.filter((product) => product.bestSeller);

  if (q) {
    const needle = String(q).trim().toLowerCase();
    items = items.filter((product) =>
      `${product.name} ${product.description}`.toLowerCase().includes(needle)
    );
  }

  res.json({ count: items.length, items });
});

// GET /api/products/104
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Product id must be a whole number" });
  }

  const product = readProducts().find((item) => item.id === id);
  if (!product) return res.status(404).json({ error: `No product with id ${id}` });

  res.json(product);
});

export default router;
