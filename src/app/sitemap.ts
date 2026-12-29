import type { MetadataRoute } from "next";
import { categories } from "../data/categories";
import { patterns } from "../data/patterns";
import { baseUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const categoryUrls = categories.map((category) => ({
        url: `${baseUrl}/categories/${category.slug}`,
    }))
    const patternUrls= patterns.map((pattern) => ({
        url: `${baseUrl}/cours/${pattern.slug}`
    }))
    return [
        {
            url: baseUrl,
        },
        {
            url: `${baseUrl}/catalogue`,
        },...categoryUrls,...patternUrls
    ];
}