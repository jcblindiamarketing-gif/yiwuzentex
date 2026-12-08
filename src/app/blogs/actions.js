"use server";

import { fetchBlogs } from "./query";

// Runs on the server, so "Load More" does not call Sanity directly from the visitor's browser.
export async function loadMoreBlogs(limit, category = "") {
  return fetchBlogs(limit, category);
}
