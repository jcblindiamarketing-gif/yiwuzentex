// app/blogs/BlogsClient
"use client";

import React, { useState } from "react";
import BlogCard from "@/components/BlogCard/BlogCard";
import { loadMoreBlogs } from "./actions";
import { FaSpinner } from "react-icons/fa";

const PAGE_SIZE = 10;

export default function BlogsClient({ initialBlogs, totalCount, category = "" }) {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadMore = async () => {
    setLoading(true);
    setError(false);
    try {
      const moreBlogs = await loadMoreBlogs(blogs.length + PAGE_SIZE, category);
      setBlogs(moreBlogs);
    } catch (e) {
      setError(true);
    } finally {
      // Button always comes back, even if loading fails
      setLoading(false);
    }
  };

  const hasMore = blogs.length < totalCount;

  if (blogs.length === 0) {
    return (
      <div className="bg-white shadow-md rounded p-8 text-center text-gray-600">
        No blog posts in this category yet.
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <FaSpinner className="animate-spin h-5 w-5" />
            ) : (
              "Load More"
            )}
          </button>
          {error && (
            <p className="text-sm text-red-600">
              Could not load more posts. Please try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
}