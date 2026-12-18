
import type { MetadataRoute } from "next";

import clientPromise from "@/lib/mongodb";
import type { Insight } from "@/lib/insights";

const DATABASE_NAME = "test";
const COLLECTION_NAME = "articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://agrosyne.com"
  ).replace(/\/$/, "");

  /*
   * Static public pages
   */

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors`,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // Agriculture
    {
      url: `${baseUrl}/sectors/agriculture`,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // Rice
    {
      url: `${baseUrl}/sectors/agriculture/rice`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors/agriculture/rice/basmati-rice`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/agriculture/rice/non-basmati-rice`,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // Sugar
    {
      url: `${baseUrl}/sectors/agriculture/sugar`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors/agriculture/sugar/white-sugar`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/agriculture/sugar/brown-sugar`,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // Oil Seeds
    {
      url: `${baseUrl}/sectors/agriculture/oil-seeds`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors/agriculture/oil-seeds/sunflower-oil`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/agriculture/oil-seeds/soybean-oil`,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // Oil & Gas
    {
      url: `${baseUrl}/sectors/oil-gas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Metals & Scrap
    {
      url: `${baseUrl}/sectors/metals-scrap`,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // Copper category
    {
      url: `${baseUrl}/sectors/metals-scrap/copper`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/copper/copper-cathode`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/copper/copper-scrap`,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // Aluminium category
    {
      url: `${baseUrl}/sectors/metals-scrap/aluminium`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/aluminium/aluminium-ingot`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/aluminium/aluminium-wheels`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/aluminium/aluminium-ubc`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sectors/metals-scrap/aluminium/aluminium-engine-block`,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // Other sectors
    {
      url: `${baseUrl}/sectors/fertilizers`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Other public pages
    {
      url: `${baseUrl}/tradesolutions`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/insights`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  /*
   * Published Insight articles
   *
   * Draft articles and noIndex articles are excluded.
   */

  try {
    const client = await clientPromise;
    const db = client.db(DATABASE_NAME);

    const articles = await db
      .collection<Insight>(COLLECTION_NAME)
      .find({
        status: "published",
        noIndex: {
          $ne: true,
        },
      })
      .project({
        _id: 0,
        slug: 1,
        publishedAt: 1,
      })
      .sort({
        publishedAt: -1,
      })
      .toArray();

    const insightPages: MetadataRoute.Sitemap =
      articles
        .filter((article) => Boolean(article.slug))
        .map((article) => ({
          url: `${baseUrl}/insights/${article.slug}`,
          lastModified: article.publishedAt
            ? new Date(article.publishedAt)
            : undefined,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }));

    return [
      ...staticPages,
      ...insightPages,
    ];
  } catch (error) {
    console.error(
      "Failed to generate sitemap:",
      error
    );

    // Keep static pages available if MongoDB is unavailable.
    return staticPages;
  }
}
