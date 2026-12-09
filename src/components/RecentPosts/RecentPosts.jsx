import Link from "next/link";

// Sidebar list of the latest published blogs (image, title, date).
export default function RecentPosts({ posts = [] }) {
  if (!posts.length) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-base font-semibold text-[#10797C]">
        Recent Posts
      </p>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post._id}>
            <Link href={`/blogs/${post.slug}`} className="group flex gap-3">
              {post.mainImage && (
                <img
                  src={`${post.mainImage}?w=160&h=110&fit=crop&auto=format`}
                  alt={post.mainImageAlt || post.title}
                  width={80}
                  height={55}
                  loading="lazy"
                  className="h-[55px] w-20 flex-shrink-0 rounded object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="line-clamp-2 text-sm font-medium leading-snug text-gray-800 group-hover:text-[#10797C]">
                  {post.title}
                </p>
                {post.date && (
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}