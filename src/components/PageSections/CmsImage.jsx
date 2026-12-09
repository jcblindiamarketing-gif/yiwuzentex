import Image from "next/image";

/**
 * Renders a Sanity image (projected with asset->{url, metadata{dimensions}})
 * exactly like a local static import, or falls back to the given static image.
 */
export function resolveImage(image, fallback) {
  const url = image?.asset?.url;
  if (!url) return fallback || null;
  const { width = 1600, height = 900 } = image.asset.metadata?.dimensions || {};
  return { src: url, width, height };
}

export default function CmsImage({ image, fallback, alt, ...rest }) {
  const resolved = resolveImage(image, fallback);
  if (!resolved) return null;
  return <Image src={resolved} alt={image?.alt || alt || ""} {...rest} />;
}
