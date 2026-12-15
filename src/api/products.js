import { request } from "./client";

export async function fetchProducts({ category, search, onSale, bestSeller } = {}) {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (search) query.set("q", search);
  if (onSale) query.set("onSale", "true");
  if (bestSeller) query.set("bestSeller", "true");

  const suffix = query.toString() ? `?${query}` : "";
  const data = await request("GET", `/products${suffix}`);
  return data.items;
}

export function fetchProduct(id) {
  return request("GET", `/products/${id}`);
}

export async function fetchCategories() {
  const data = await request("GET", "/categories");
  return data.items;
}
