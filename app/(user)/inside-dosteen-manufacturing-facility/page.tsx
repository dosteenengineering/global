import Index from "@/app/components/client/Manufacturing/Index";
import { manufacturingData } from "@/app/components/client/Manufacturing/data";
import { buildMetadata } from "@/lib/seo/buildMetadata";

const PAGE_PATH = "/inside-dosteen-manufacturing-facility";

// From "Inside Dosteen Page: SEO". Canonical and og:url come from the page path (resolved against BASE_URL,
// https://www.dosteen.com live). Robots tag in the doc: index, follow.
export const metadata = {
  ...buildMetadata(manufacturingData.seo, PAGE_PATH),
  robots: { index: true, follow: true },
};

// "<" is escaped so the JSON can never close the script tag early.
const toJsonLd = (schema: object) => JSON.stringify(schema).replace(/</g, "\\u003c");

// No FAQPage schema: the page has no visible FAQ section, and FAQ markup must match on-page questions and answers.
const Page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(manufacturingData.seo.breadcrumbSchema) }} />
      <Index data={manufacturingData} />
    </>
  );
};

export default Page;
