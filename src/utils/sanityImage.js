// Normalise Sanity CDN images: consistent size, square/landscape frame,
// white padding for transparent/odd-ratio images, served as WebP/AVIF.
export function sanityImg(url, { w = 600, h = 600, fit = "fill" } = {}) {
  if (!url || !url.includes("cdn.sanity.io")) return url;
  const params = new URLSearchParams({
    w: String(w),
    h: String(h),
    fit,
    bg: "ffffff",
    auto: "format",
    q: "80",
  });
  return `${url.split("?")[0]}?${params.toString()}`;
}
