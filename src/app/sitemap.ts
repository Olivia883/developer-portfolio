import type { MetadataRoute } from "next";
import { SITE_CONFIG, ROUTES } from "@/lib/constants";
import { projects } from "@/data/projects";

/* ========================================
   WEBSITE SITEMAP
======================================== */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            changeFrequency: "monthly",
            priority: 1.0,
        },
        {
            url: `${baseUrl}${ROUTES.about}/`,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}${ROUTES.projects}/`,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}${ROUTES.skills}/`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.experience}/`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.resume}/`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.contact}/`,
            changeFrequency: "yearly",
            priority: 0.7,
        },
    ];

    const projectPages: MetadataRoute.Sitemap = projects.map(
        (project) => ({
            url: `${baseUrl}${ROUTES.projects}/${project.slug}/`,
            changeFrequency: "monthly",
            priority: project.featured ? 0.8 : 0.7,
        })
    );

    return [...staticPages, ...projectPages];
}