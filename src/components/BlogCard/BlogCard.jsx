// components/BlogCard.jsx
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-white shadow-md rounded overflow-hidden">
      <Link href={`/blogs/${blog.slug}`} className="block">
        {/* Box has the same shape as the blog images (16:10), so the image is not cut off */}
        <div className="relative w-full aspect-[16/10] bg-gray-100">
          {blog.mainImage && (
            <Image
              src={blog.mainImage}
              alt={blog.mainImageAlt || blog.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/blogs/${blog.slug}`}>
          <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
        </Link>
        <p className="text-sm text-gray-500 mb-4">
          {/* Fixed format and time zone, so server and browser show the same date (e.g. 8 Dec 2026) */}
          {new Date(blog._createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          })}
        </p>
        <Link href={`/blogs/${blog.slug}`}>
          <p className="text-teal-600 hover:underline">Read More</p>
        </Link>
      </div>
    </div>
  );
}