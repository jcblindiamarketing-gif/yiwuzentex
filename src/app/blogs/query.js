import { client } from "@/sanity/lib/client";

// Published posts with a slug. $category is "" for all posts, or a category/subcategory slug.
// Drafts are skipped so they are not counted or shown twice.
const POST_FILTER = `
  _type == "post"
  && defined(slug.current)
  && !(_id in path("drafts.**"))
  && (
    $category == ""
    || blogCategory->slug.current == $category
    || blogSubcategory->slug.current == $category
    || blogCategory._ref == $category
    || blogSubcategory._ref == $category
  )
`;

// _id is a tie-breaker so the order never shuffles between "Load More" clicks.
export const BLOGS_QUERY = `
  *[${POST_FILTER}] | order(_createdAt desc, _id desc)[0...$limit] {
    _id,
    title,
    "slug": slug.current,
    "mainImage": mainImage.asset->url,
    "mainImageAlt": mainImage.alt,
    _createdAt
  }
`;

const BLOG_COUNT_QUERY = `count(*[${POST_FILTER}])`;

// Main categories with their subcategories and how many published posts each has.
const CATEGORIES_QUERY = `
  *[_type == "blogCategory" && !defined(parent) && !(_id in path("drafts.**"))] | order(coalesce(title, name) asc) {
    _id,
    "title": coalesce(title, name),
    "slug": coalesce(slug.current, _id),
    "count": count(*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && blogCategory._ref == ^._id]),
    "children": *[_type == "blogCategory" && parent._ref == ^._id && !(_id in path("drafts.**"))] | order(coalesce(title, name) asc) {
      _id,
      "title": coalesce(title, name),
      "slug": coalesce(slug.current, _id),
      "count": count(*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && blogSubcategory._ref == ^._id])
    }
  }
`;

// Lists, counts and categories share one cache time, so they always agree.
const CACHE = { next: { revalidate: 3600 } };

export async function fetchBlogs(limit = 10, category = "") {
  return client.fetch(BLOGS_QUERY, { limit, category }, CACHE);
}

export async function fetchTotalBlogCount(category = "") {
  return client.fetch(BLOG_COUNT_QUERY, { category }, CACHE);
}

export async function fetchBlogCategories() {
  return client.fetch(CATEGORIES_QUERY, {}, CACHE);
}

export async function fetchBlogBySlug(slug) {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    metaTitle,
    metaDescription,
    mainImage {
      alt,
      asset-> {
        url
      }
    },
    createdAt,
    description,
    slug,
    excerpt
  }`;

  const result = await client.fetch(query, { slug });

  return result;
}