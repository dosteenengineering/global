import type { Metadata } from "next";
import Index from "@/app/components/client/Amc/Index";
import { amcData } from "@/app/components/client/Amc/data";
import { buildMetadata } from "@/lib/seo/buildMetadata";

// Robots per the SEO doc ("index, follow").
export const metadata: Metadata = {
  ...buildMetadata(amcData.seo, "/amc-services"),
  robots: { index: true, follow: true },
};

// Built from the visible FAQ so the schema and the page always say the same thing.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: amcData.faqSection.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

// "<" is escaped so the JSON can never close the script tag early.
const toJsonLd = (schema: object) => JSON.stringify(schema).replace(/</g, "\\u003c");

const Page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(amcData.seo.breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />
      <Index data={amcData} />
    </>
  );
};

export default Page;
