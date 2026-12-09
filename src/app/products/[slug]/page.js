
import { client } from "@/sanity/lib/client";
import { notFound } from "next/navigation";
import ProductInfo from "./ProductInfo";
import { robotsFor } from "@/lib/robots";

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const data = await client.fetch(
        `*[_type == "product" && slug.current == $slug][0] {
            name,
            description,
            seoIndex,
            metaTitle,
            metaDescription,
            "imageUrl": image.asset->url,
            "imageAlt": image.alt
        }`,
        { slug }
    );

    if (!data) {
        return {
            title: "Product Not Found",
            description: "This product could not be found.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const title = data.metaTitle?.trim() || data.name || "Product";
    const plainDescription = (data.description || "").replace(/\s+/g, " ").trim();
    const autoDescription = plainDescription
        ? plainDescription.length > 160
            ? `${plainDescription.slice(0, 157).trimEnd()}...`
            : plainDescription
        : `Buy ${data.name} from Yiwu ZENTREX - quality products for global buyers. Request a quote today.`;
    const description = data.metaDescription?.trim() || autoDescription;

    const productImage =
        data.imageUrl || "https://www.yiwuzentrex.com/og-image.jpg";

    const imageAlt = data.imageAlt || title;

    const pageUrl =
        `https://www.yiwuzentrex.com/products/${slug}`;

    return {
        title,
        description,

        alternates: {
            canonical: pageUrl,
        },

        // Index / Noindex from Sanity ("Search Engine Visibility")
        robots: robotsFor(data.seoIndex),

        openGraph: {
            title,
            description,
            url: pageUrl,
            siteName: "Zentrex",
            type: "website",
            images: [
                {
                    url: productImage,
                    alt: imageAlt,
                    width: 595,
                    height: 595,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [
                {
                    url: productImage,
                    alt: imageAlt,
                },
            ],
        },
    };
}

export default async function ProductPage({ params }) {
    const { slug } = await params;

    const data = await client.fetch(
        `*[_type == "product" && slug.current == $slug][0] {
            _id,
            name,
            slug,
            category->{ _id, title },
            description,
            image { asset->{ url } },
            otherImages []{ asset->{ url } },
            specifications,
            mainParent->{ _id }
        }`,
        { slug }
    );

    if (!data) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white pt-12 max-md:pt-4 max-md:px-4 px-20">
            <ProductInfo data={data} />
        </div>
    );
}