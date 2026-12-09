"use client";

import { useEffect, useState } from "react";

// Table of contents built from the blog's H2 headings.
// Highlights the section currently on screen. On mobile it shows as a collapsible box.
export default function BlogToc({ items = [], collapsible = false }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (!items.length) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  const list = (
    <ol className="space-y-1 text-sm">
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`block border-l-2 py-1.5 pl-3 leading-snug transition-colors ${
                isActive
                  ? "border-[#10797C] font-semibold text-[#10797C]"
                  : "border-gray-200 text-gray-600 hover:border-[#10797C] hover:text-[#10797C]"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (collapsible) {
    return (
      <details className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <summary className="cursor-pointer font-semibold text-[#10797C]">
          Table of Contents
        </summary>
        <nav aria-label="Table of contents" className="mt-3">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
    >
      <p className="mb-3 text-base font-semibold text-[#10797C]">
        Table of Contents
      </p>
      {list}
    </nav>
  );
}