export function getHeroImage(url) {
  if (!url) {
    // Fallback image
    return "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";
  }
  // Use relative path for proxy, Vite will forward to backend
  return `/img?url=${encodeURIComponent(url)}`;
}

