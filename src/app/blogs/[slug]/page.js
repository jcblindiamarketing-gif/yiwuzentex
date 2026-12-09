// src/app/blogs/[slug]/page.js
import { PortableText } from 'next-sanity';
import { fetchBlogBySlug, fetchRecentBlogs } from '../query';
import React from 'react';
import { urlFor } from '@/sanity/lib/image';
import ShareButton from '@/components/ShareButton/ShareButton';
import sanitizeHtml from 'sanitize-html';
import { robotsFor } from '@/lib/robots';
import BlogToc from '@/components/BlogToc/BlogToc';
import BlogSearch from '@/components/BlogSearch/BlogSearch';
import RecentPosts from '@/components/RecentPosts/RecentPosts';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: 'Blog not found',
      description: 'This blog post could not be found.',
    };
  }

  const title = blog.metaTitle || blog.title;
  const description = blog.metaDescription || blog.excerpt || 'Read the full blog post';
  const imageAsset = blog.mainImage?.asset;
  const image = imageAsset?.url;
  const imageAlt = blog.mainImage?.alt || blog.title;

  // Dates for article:published_time / article:modified_time
  const publishedTime = blog.createdAt || blog._createdAt;
  const modifiedTime = blog._updatedAt || publishedTime;

  return {
    // "absolute" stops the site-wide " | Zentrex" suffix, so the 55-60 character meta title stays as written
    title: { absolute: title },
    description,
    alternates: { canonical: `/blogs/${slug}` },
    // Index / Noindex from Sanity ("Search Engine Visibility")
    robots: robotsFor(blog.seoIndex),
    openGraph: {
      title,
      description,
      url: `/blogs/${slug}`,
      siteName: 'Zentrex',
      locale: 'en_US',
      type: 'article',
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(image && {
        images: [
          {
            url: image,
            alt: imageAlt,
            ...(imageAsset?.width && { width: imageAsset.width }),
            ...(imageAsset?.height && { height: imageAsset.height }),
            ...(imageAsset?.mimeType && { type: imageAsset.mimeType }),
          },
        ],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

// Cleans HTML so it is safe to display.
// <style> blocks are now allowed so the blog's own CSS (cards, tables, FAQ boxes) works.
// Only trusted editors should have Sanity Studio access, because <style> can change page design.
const cleanHtml = (html = '') =>
  sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      'style', 'img', 'h1', 'h2', 'iframe', 'figure', 'figcaption', 'span',
    ]),
    allowVulnerableTags: true,
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      '*': ['class', 'style', 'id'],
      img: ['src', 'alt', 'width', 'height', 'loading'],
      a: ['href', 'target', 'rel'],
      iframe: ['src', 'width', 'height', 'allowfullscreen'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
    },
    allowedIframeHostnames: ['www.youtube.com', 'player.vimeo.com'],
  });

// Pulls FAQ schema (<script type="application/ld+json">) out of the HTML,
// checks it is valid JSON, and returns it separately so it can be output safely.
const extractJsonLd = (html = '') => {
  const schemas = [];
  const rest = html.replace(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    (_, json) => {
      try {
        const parsed = JSON.parse(json.trim());
        schemas.push(JSON.stringify(parsed).replace(/</g, '\\u003c'));
      } catch (e) {
        // Invalid JSON is skipped so it cannot break the page
      }
      return '';
    }
  );
  return { rest, schemas };
};

// Renders an HTML string: page content + any FAQ schema found in it
const HtmlContent = ({ html }) => {
  const { rest, schemas } = extractJsonLd(html || '');
  return (
    <>
      {schemas.map((json, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
      <div
        className="blog-html"
        dangerouslySetInnerHTML={{ __html: cleanHtml(rest) }}
      />
    </>
  );
};

// ---------- Table of contents (built from the H2 headings) ----------

const decodeEntities = (s = '') =>
  s
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');

const slugify = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Gives every H2 an id (so the TOC can link to it) and returns the TOC list.
function buildToc(description = []) {
  const toc = [];
  const used = new Set();

  const makeId = (text) => {
    const base = slugify(text) || 'section';
    let id = base;
    let n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    return id;
  };

  const addIdsToHtml = (html = '') =>
    html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (match, attrs = '', inner) => {
      const text = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      if (!text) return match;

      const existing = attrs.match(/\sid=["']([^"']+)["']/i);
      let id;
      if (existing) {
        id = existing[1];
        used.add(id);
      } else {
        id = makeId(text);
        attrs = `${attrs} id="${id}"`;
      }

      toc.push({ id, text });
      return `<h2${attrs}>${inner}</h2>`;
    });

  const content = (description || []).map((block) => {
    // "HTML Block" from Sanity
    if (block?._type === 'htmlBlock' && block.html) {
      return { ...block, html: addIdsToHtml(block.html) };
    }

    if (block?._type === 'block') {
      // Old posts where HTML was typed as normal text
      const text = (block.children || []).map((c) => c.text || '').join('').trim();
      if (block.style === 'normal' && text.startsWith('<') && text.endsWith('>')) {
        return { _type: 'htmlBlock', _key: block._key, html: addIdsToHtml(text) };
      }

      // Normal Sanity H2 heading
      if (block.style === 'h2' && text) {
        const id = makeId(text);
        toc.push({ id, text });
        return { ...block, _tocId: id };
      }
    }

    return block;
  });

  return { content, toc };
}

const portableTextComponents = {
  types: {
    image: ({ value }) => (
      <div className="blog-image-container">
        <img
          src={urlFor(value.asset).url()}
          alt={value.alt || 'Blog Image'}
          className="blog-image"
          loading="lazy"
        />
      </div>
    ),

    // "HTML Block" from Sanity: paste the full blog HTML here
    htmlBlock: ({ value }) => <HtmlContent html={value?.html} />,
  },

  block: {
    // Sanity H2 headings get an id so the table of contents can link to them
    h2: ({ value, children }) => <h2 id={value?._tocId}>{children}</h2>,

    // Old posts where HTML was typed as normal text
    normal: ({ value, children }) => {
      const text = (value?.children || [])
        .map((c) => c.text || '')
        .join('')
        .trim();

      if (text.startsWith('<') && text.endsWith('>')) {
        return <HtmlContent html={text} />;
      }

      return <p>{children}</p>;
    },
  },
};

// ---------- Article schema (WebPage + BreadcrumbList + BlogPosting) ----------
// Built from Sanity data for every blog. Organization and WebSite come from
// layout.js (src/lib/siteSchema.js) and are only linked here by @id.

const SITE_URL = 'https://www.yiwuzentrex.com';

function buildArticleSchema(blog, slug) {
  const pageUrl = `${SITE_URL}/blogs/${slug}`;
  const orgId = `${SITE_URL}/#organization`;
  const headline = blog.metaTitle || blog.title;
  const description = blog.metaDescription || blog.excerpt || undefined;
  const datePublished = blog.createdAt || blog._createdAt;
  const dateModified = blog._updatedAt || datePublished;
  const asset = blog.mainImage?.asset;

  const image = asset?.url
    ? {
        '@type': 'ImageObject',
        '@id': `${pageUrl}#primaryimage`,
        url: asset.url,
        contentUrl: asset.url,
        ...(asset.width && { width: asset.width }),
        ...(asset.height && { height: asset.height }),
        caption: blog.mainImage?.alt || blog.title,
      }
    : undefined;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: headline,
        ...(description && { description }),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        ...(image && { primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` } }),
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        ...(datePublished && { datePublished }),
        ...(dateModified && { dateModified }),
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs` },
          { '@type': 'ListItem', position: 3, name: blog.title, item: pageUrl },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        headline,
        ...(description && { description }),
        ...(image && { image }),
        ...(datePublished && { datePublished }),
        ...(dateModified && { dateModified }),
                author: {
          '@type': 'Organization',
          '@id': orgId,
          name: 'Yiwu ZENTREX',
          url: `${SITE_URL}/`,
        },
        publisher: { '@id': orgId },
        isPartOf: { '@id': `${pageUrl}#webpage` },
        inLanguage: 'en',
      },
    ],
  };

  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const [blog, recentPosts] = await Promise.all([
    fetchBlogBySlug(slug),
    fetchRecentBlogs(slug, 5),
  ]);

  if (!blog) {
    return <div className="p-10 text-lg">Blog not found</div>;
  }

  const { content, toc } = buildToc(blog.description);
  const articleSchemaJson = buildArticleSchema(blog, slug);

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-12">
      {/* WebPage + BreadcrumbList + BlogPosting schema for this blog */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleSchemaJson }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)_300px] gap-8">
        {/* Left: table of contents (desktop) */}
        <aside className="hidden lg:block h-full">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <BlogToc items={toc} />
          </div>
        </aside>

        {/* Middle: blog content */}
        <article className="min-w-0">
          <div className="prose max-w-none">
            <h1 className="text-3xl md:text-4xl font-semibold text-[#10797C]">
              {blog.title}
            </h1>
            <p className="text-sm text-gray-600 my-4">
              {new Date(blog.createdAt || blog._createdAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                timeZone: 'UTC',
              })}
            </p>

            {/* Featured image: lower height, served as a lighter file */}
            {blog.mainImage?.asset?.url && (
              <div className="my-6">
                <img
                  src={`${blog.mainImage.asset.url}?w=1200&fit=max&auto=format`}
                  width={blog.mainImage.asset.width}
                  height={blog.mainImage.asset.height}
                  fetchPriority="high"
                  alt={blog.mainImage?.alt || blog.title}
                  className="mx-auto w-auto max-w-full h-auto max-h-[360px] rounded-lg shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Table of contents (mobile and tablet) */}
          {toc.length > 0 && (
            <div className="lg:hidden mb-6">
              <BlogToc items={toc} collapsible />
            </div>
          )}

          <div className="prose max-w-none">
            {/* scroll-mt keeps headings clear of the sticky navbar when jumping from the TOC */}
            <div className="portable-text [&_h2]:scroll-mt-28">
              <PortableText value={content} components={portableTextComponents} />
            </div>
          </div>

          <div className="flex justify-center">
            <ShareButton title={blog.title} />
          </div>
        </article>

        {/* Right: search + recent posts */}
        <aside className="h-full lg:col-span-2 xl:col-span-1">
          <div className="xl:sticky xl:top-28 space-y-6">
            <BlogSearch />
            <RecentPosts posts={recentPosts} />
          </div>
        </aside>
      </div>
    </div>
  );
}