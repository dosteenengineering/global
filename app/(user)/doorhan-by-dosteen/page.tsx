import Index from "@/app/components/client/DoorHan/Index";
import { doorHanData } from "@/app/components/client/DoorHan/data";
import type { AllProjectData } from "@/app/components/client/ProjectDetails/data";
import { buildMetadata } from "@/lib/seo/buildMetadata";

export const metadata = buildMetadata(doorHanData.seo, "/doorhan-by-dosteen");

// Built from the visible FAQ so the schema and the page always say the same thing.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: doorHanData.faqSection.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

// "<" is escaped so the JSON can never close the script tag early.
const toJsonLd = (schema: object) => JSON.stringify(schema).replace(/</g, "\\u003c");

// Case studies for the "Related Case Studies" slider, in the order listed in data.ts.
async function getRelatedProjects(): Promise<AllProjectData["projects"]> {
  try {
    const response = await fetch(`${process.env.BASE_URL}/api/admin/project`, { next: { revalidate: 60 } });
    const { data } = (await response.json()) as { data?: AllProjectData };
    const projects = data?.projects ?? []; // the public API already leaves out hidden case studies
    return doorHanData.relatedSection.projectSlugs
      .map((slug) => projects.find((project) => project.slug === slug))
      .filter((project): project is AllProjectData["projects"][number] => Boolean(project));
  } catch {
    return [];
  }
}

const Page = async () => {
  const relatedProjects = await getRelatedProjects();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(doorHanData.seo.breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />
      <Index data={doorHanData} relatedProjects={relatedProjects} />
    </>
  );
};

export default Page;
