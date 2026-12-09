// src/app/blogs/page.js
import { getPageMetadata } from "@/lib/pageSeo";
export async function generateMetadata() {
  return getPageMetadata("blogs", {
    title: "Blogs",
    description:
      "Industry insights, sourcing guides and product news from the Yiwu ZENTREX team.",
    path: "/blogs",
  });
}

import images from '@/assets'
import Breadcrumb from '@/components/BreadCrumb/BreadCrumb'
import BlogCategories from '@/components/BlogCategories/BlogCategories'
import BlogSearch from '@/components/BlogSearch/BlogSearch'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import BlogsClient from './BlogsClient'
import { fetchBlogs, fetchTotalBlogCount, fetchBlogCategories } from './query'

async function BlogPage({ searchParams }) {
    const params = await searchParams;
    const category = typeof params?.category === 'string' ? params.category : '';

    const [blogs, totalCount, allCount, categories] = await Promise.all([
        fetchBlogs(10, category),
        fetchTotalBlogCount(category),
        fetchTotalBlogCount(''),
        fetchBlogCategories(),
    ]);

    // Name of the selected category (or subcategory), for the "Showing" line
    const activeCategory = category
        ? categories
            .flatMap((cat) => [cat, ...(cat.children || [])])
            .find((cat) => cat.slug === category)
        : null;

    return (
        <div>

            <header className='relative w-full max-md:h-[300px]'>
                <Image src={images.AboutHeader} alt="About" className="w-full max-md:h-full" />

                <div className='absolute bottom-10 left-20 max-md:left-5 max-md:bottom-7'>
                    <h1 className='text-6xl max-md:text-3xl font-semibold text-white'>Blogs</h1>
                    <Breadcrumb />
                </div>
            </header>

            <section className="pt-16 px-8 md:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-8">

                    {/* Posts (left) */}
                    <div className="order-2 lg:order-1 min-w-0">
                        {activeCategory && (
                            <div className="mb-6 flex flex-wrap items-center gap-3">
                                <p className="text-gray-700">
                                    Showing posts in{' '}
                                    <span className="font-semibold text-[#10797C]">{activeCategory.title}</span>
                                </p>
                                <Link href="/blogs" className="text-sm text-teal-600 hover:underline">
                                    Clear filter
                                </Link>
                            </div>
                        )}

                        {/* key makes the list reset when the category changes */}
                        <BlogsClient
                            key={category || 'all'}
                            initialBlogs={blogs}
                            totalCount={totalCount}
                            category={category}
                        />
                    </div>

                    {/* Right sidebar: search on top, categories below (on mobile both show above the posts) */}
                    <div className="order-1 lg:order-2 min-w-0 flex flex-col gap-6">
                        <BlogSearch />

                        {/* flex-1 gives the categories box the remaining height, so it can still stay sticky on scroll */}
                        <div className="flex-1 min-h-0">
                            <BlogCategories
                                categories={categories}
                                activeSlug={category}
                                totalCount={allCount}
                            />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default BlogPage