import { useQuery } from "@tanstack/react-query";
import { fetchProduct, fetchProducts } from "../api/products";
import { productKeys } from "../api/queryKeys";

// Reads the catalogue through TanStack Query, so every list page shares the
// same cache entry for the same filters.
export function useProducts(filters = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => fetchProducts(filters),
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProduct(id),
    enabled: Boolean(id),
  });
}
