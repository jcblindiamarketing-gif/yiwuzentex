// src/app/blogs/[slug]/page.js
import { PortableText } from 'next-sanity';
import { fetchBlogBySlug } from '../query';
import React from 'react';
import { urlFor } from '@/sanity/lib/image';
import ShareButton from '@/components/ShareButton/ShareButton';
import sanitizeHtml from 'sanitize-html';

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
  const image = blog.mainImage?.asset?.url;

  return {
    // "absolute" stops the site-wide " | Zentrex" suffix, so the 55-60 character meta title stays as written
    title: { absolute: title },
    description,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      title,
      description,
      url: `/blogs/${slug}`,
      siteName: 'Zentrex',
      locale: 'en_US',
      type: 'article',
      ...(image && { images: [{ url: image, alt: blog.mainImage?.alt || blog.title }] }),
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

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return <div className="p-10 text-lg">Blog not found</div>;
  }

  return (
    <div>
      {/* Blog Content */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-12">
        <div className="prose max-w-none">
          <h1 className="text-4xl font-semibold text-center text-[#10797C]">
            {blog.title}
          </h1>
          <p className="text-sm text-gray-600 my-4">
            {new Date(blog.createdAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              timeZone: 'UTC',
            })}
          </p>

          <div className="my-6">
            <img
              src={blog.mainImage.asset.url}
              fetchPriority="high"
              alt={blog.mainImage?.alt || blog.title}
              className="rounded-lg shadow-lg"
            />
          </div>

          <div className="portable-text">
            <PortableText value={blog.description} components={portableTextComponents} />
          </div>
        </div>

        <div className="flex justify-center">
          <ShareButton title={blog.title} />
        </div>
      </section>
    </div>
  );
}