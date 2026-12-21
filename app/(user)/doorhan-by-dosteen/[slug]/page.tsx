import { notFound } from "next/navigation";
import Index from "@/app/components/client/DoorHanDetails/Index";
import { doorHanDetailsData, type DoorHanDetailsSlug } from "@/app/components/client/DoorHanDetails/data";
import { buildMetadata } from "@/lib/seo/buildMetadata";

type PageProps = { params: Promise<{ slug: string }> };

// Only the slugs in data.ts are built; any other slug returns a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(doorHanDetailsData).map((slug) => ({ slug }));
}

const getData = (slug: string) =>
  Object.hasOwn(doorHanDetailsData, slug) ? doorHanDetailsData[slug as DoorHanDetailsSlug] : null;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = getData(slug);
  if (!data) return {};
  return buildMetadata(data.seo, `/doorhan-by-dosteen/${slug}`);
}

// "<" is escaped so the JSON can never close the script tag early.
const toJsonLd = (schema: object) => JSON.stringify(schema).replace(/</g, "\\u003c");

const Page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const data = getData(slug);
  if (!data) notFound();

  const pageUrl = `https://www.dosteen.com/doorhan-by-dosteen/${slug}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.dosteen.com/" },
      { "@type": "ListItem", position: 2, name: "DoorHan by Dosteen", item: "https://www.dosteen.com/doorhan-by-dosteen" },
      { "@type": "ListItem", position: 3, name: data.name, item: pageUrl },
    ],
  };

  // Built from the visible FAQ, so the schema always matches the page; questions without an answer yet are left out.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqSection.items
      .filter((item) => item.answer)
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />
      <Index data={data} />
    </>
  );
};

export default Page;
