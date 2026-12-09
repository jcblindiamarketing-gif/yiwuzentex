"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchBlogs } from "@/app/blogs/searchAction";

// Search box for the blog sidebar. Shows matching blog titles as you type.
export default function BlogSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const requestId = useRef(0);

  useEffect(() => {
    const term = query.trim();

    if (term.length < 2) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const currentRequest = ++requestId.current;

    // Wait until the user stops typing for a moment
    const timer = setTimeout(async () => {
      try {
        const data = await searchBlogs(term);
        if (currentRequest === requestId.current) setResults(data || []);
      } catch (error) {
        if (currentRequest === requestId.current) setResults([]);
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
          setSearched(true);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <label
        htmlFor="blog-search"
        className="mb-2 block text-base font-semibold text-[#10797C]"
      >
        Search Blogs
      </label>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          autoComplete="off"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#10797C] focus:ring-1 focus:ring-[#10797C]"
        />
      </form>

      {loading && <p className="mt-3 text-sm text-gray-500">Searching...</p>}

      {!loading && searched && results.length === 0 && (
        <p className="mt-3 text-sm text-gray-500">No articles found.</p>
      )}

      {!loading && results.length > 0 && (
        <ul className="mt-3 divide-y divide-gray-100">
          {results.map((post) => (
            <li key={post._id}>
              <Link
                href={`/blogs/${post.slug}`}
                className="block py-2 text-sm text-gray-700 hover:text-[#10797C]"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}