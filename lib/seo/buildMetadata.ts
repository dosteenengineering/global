// lib/seo/buildMetadata.ts
import type { Metadata } from "next";
import { toMediaUrl } from "@/lib/mediaUrl";

interface SeoInput {
  metaTitle: string;
  metaDescription: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage: string;
  ogImageAlt?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage: string;
  twitterImageAlt?: string;
}

export function buildMetadata(seo: SeoInput, url: string): Metadata {
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates:{
      canonical:url
    },
    openGraph: {
      title: seo.ogTitle || seo.metaTitle,
      description: seo.ogDescription || seo.metaDescription,
      images: {
        url:toMediaUrl(seo.ogImage),
        alt: seo.ogImageAlt?.trim() || seo.ogTitle
      },
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle || seo.metaTitle,
      description: seo.twitterDescription || seo.metaDescription,
      images: seo.twitterImage
        ? [seo.twitterImageAlt?.trim()
            ? { url: toMediaUrl(seo.twitterImage), alt: seo.twitterImageAlt.trim() }
            : toMediaUrl(seo.twitterImage)]
        : [],
    },
  };
}