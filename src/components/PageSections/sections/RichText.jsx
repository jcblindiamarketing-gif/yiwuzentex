import { PortableText } from "next-sanity";
import sanitizeHtml from "sanitize-html";

const cleanHtml = (html = "") =>
  sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img", "h1", "h2", "iframe", "figure", "figcaption", "span",
    ]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      "*": ["class", "style"],
      img: ["src", "alt", "width", "height"],
      a: ["href", "target", "rel"],
      iframe: ["src", "width", "height", "allowfullscreen"],
    },
    allowedIframeHostnames: ["www.youtube.com", "player.vimeo.com"],
  });

const components = {
  types: {
    image: ({ value }) =>
      value?.asset?.url ? (
        <img src={value.asset.url} alt={value.alt || ""} loading="lazy" className="rounded-lg" />
      ) : null,
    htmlBlock: ({ value }) => (
      <div className="blog-html" dangerouslySetInnerHTML={{ __html: cleanHtml(value?.html) }} />
    ),
  },
};

export default function RichText({ heading, body }) {
  return (
    <section className="app__container mt-16">
      {heading && (
        <h2 className="accent-sec text-5xl max-md:text-3xl font-medium text-center">{heading}</h2>
      )}
      {body?.length > 0 && (
        <div className="portable-text">
          <PortableText value={body} components={components} />
        </div>
      )}
    </section>
  );
}
