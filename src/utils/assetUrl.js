// Images in public/ are served from the site root, which is a sub-path on
// GitHub Pages, so every image path goes through here.
export function assetUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}
