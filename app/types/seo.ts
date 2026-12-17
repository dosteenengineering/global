// types/seo.ts
export interface SeoFormValues {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt?: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  twitterImageAlt?: string;
  schema:string;
}

// Any page form that wants SEO fields just extends/includes this
export interface WithSeo {
  seo: SeoFormValues;
}