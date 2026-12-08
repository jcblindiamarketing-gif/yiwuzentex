// components/BlogCategories/BlogCategories.jsx
import React from "react";
import Link from "next/link";

const linkFor = (slug) =>
  slug ? `/blogs?category=${encodeURIComponent(slug)}` : "/blogs";

// Hide categories (and subcategories) that have no published posts yet
const withPosts = (categories = []) =>
  categories
    .map((cat) => ({
      ...cat,
      children: (cat.children || []).filter((c) => c.count > 0),
    }))
    .filter((cat) => cat.count > 0 || cat.children.length > 0);

const CountBadge = ({ count, active }) => (
  <span
    className={`ml-3 shrink-0 min-w-[28px] text-center text-xs font-semibold px-2 py-0.5 rounded-full ${
      active ? "bg-white text-[#10797C]" : "bg-[#e6f4f4] text-[#10797C]"
    }`}
  >
    {count}
  </span>
);

export default function BlogCategories({ categories, activeSlug = "", totalCount = 0 }) {
  const list = withPosts(categories);

  const rowClass = (active) =>
    `flex items-center justify-between rounded-md px-3 py-2 transition-colors duration-200 ${
      active
        ? "bg-[#10797C] text-white"
        : "text-gray-700 hover:bg-[#f0f8f8] hover:text-[#10797C]"
    }`;

  return (
    <>
      {/* Mobile and tablet: scrollable category chips above the posts */}
      <nav aria-label="Blog categories" className="lg:hidden -mx-1 mb-6 overflow-x-auto">
        <ul className="flex gap-2 px-1 pb-2 w-max">
          <li>
            <Link
              href="/blogs"
              className={`block whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
                !activeSlug
                  ? "bg-[#10797C] border-[#10797C] text-white"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              All Posts
            </Link>
          </li>
          {list.flatMap((cat) => [cat, ...cat.children]).map((item) => (
            <li key={item._id}>
              <Link
                href={linkFor(item.slug)}
                className={`block whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
                  activeSlug === item.slug
                    ? "bg-[#10797C] border-[#10797C] text-white"
                    : "border-gray-300 text-gray-700"
                }`}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop: sidebar box on the right. h-full lets the box stay fixed while scrolling */}
      <aside className="hidden lg:block h-full">
        <div className="sticky top-28 bg-white shadow-md rounded-lg overflow-hidden">
          <h2 className="text-lg font-semibold text-white bg-[#10797C] px-5 py-3">
            Categories
          </h2>
          <nav aria-label="Blog categories" className="p-3">
            <ul className="space-y-1">
              <li>
                <Link href="/blogs" className={rowClass(!activeSlug)}>
                  <span className="font-medium">All Posts</span>
                  <CountBadge count={totalCount} active={!activeSlug} />
                </Link>
              </li>

              {list.map((cat) => (
                <li key={cat._id}>
                  <Link href={linkFor(cat.slug)} className={rowClass(activeSlug === cat.slug)}>
                    <span className="font-medium">{cat.title}</span>
                    <CountBadge count={cat.count} active={activeSlug === cat.slug} />
                  </Link>

                  {cat.children.length > 0 && (
                    <ul className="mt-1 ml-3 pl-3 border-l-2 border-[#e6f4f4] space-y-1">
                      {cat.children.map((sub) => (
                        <li key={sub._id}>
                          <Link
                            href={linkFor(sub.slug)}
                            className={`${rowClass(activeSlug === sub.slug)} text-sm`}
                          >
                            <span>{sub.title}</span>
                            <CountBadge count={sub.count} active={activeSlug === sub.slug} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}