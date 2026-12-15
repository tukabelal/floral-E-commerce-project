// Query keys are grouped by what they fetch, so a component can invalidate
// exactly what changed without guessing the shape of the key.
export const productKeys = {
  all: ["products"],
  list: (filters = {}) => [
    "products",
    "list",
    {
      category: filters.category ?? null,
      search: filters.search ?? null,
      onSale: Boolean(filters.onSale),
      bestSeller: Boolean(filters.bestSeller),
    },
  ],
  detail: (id) => ["products", "detail", String(id)],
};

export const authKeys = {
  all: ["auth"],
  session: () => ["auth", "me"],
};
