import InnerPageBanner2 from "../../common/InnerPageBanner2";
import BannerNoise from "../../common/noise/BannerNoise";
import type { DynamicResourceHubData, Resource, SecondSectionItem } from "./data";
import GuidesArticles from "./sections/GuidsArticles";
import NewsLetter from "./sections/NewsLetter";
import ResourseTab from "./sections/ResourceTab";
import SpecTools from "./sections/SpecTools";
import CtaSection from "../../common/CtaSection";
import {
  typeToId,
  typeToLabel,
  inferFileType,
  inferBimType,
  fileFormat,
} from "@/lib/resourceEssentials";

function hasResources(item: SecondSectionItem) {
  switch (item.type) {
    case "technicalDocuments":
    case "bimCadFiles":
      return item.columnItems?.some((column) => column.subItems?.length > 0);
    case "videosDemos":
      return item.videoItems?.length > 0;
    case "brochures":
      return item.brochureItems?.length > 0;
    case "certifications":
      return item.certificationItems?.length > 0;
    case "installationMaintenance":
      return item.installItems?.length > 0;
    default:
      return false;
  }
}

const Index = ({ data }: { data: Resource }) => {
  const industryGuidesData = {
    title: data.thirdSection.title,

    items: data.thirdSection.items.map((item, index) => ({
      id: index + 1,
      featured: true,
      audience: item.title,
      type: item.pillText,
      title: item.subTitle,
      image: item.image,
      imageAlt: item.imageAlt,
      link: "#", // replace with actual link field if available
    })),
  };

  const specificationToolsData = {
    title: data.fourthSection.title,

    items: data.fourthSection.items.map((item, index) => ({
      id: index + 1,
      title: item.title,
      desc: item.description,
      buttonText: item.buttonText,
      link: item.buttonLink,
    })),
  };

  const resourcesKnowledgeHubData = {
    sectionTitle: data.secondSection.title,
    sectionDesc: data.secondSection.description,
    tabs: data.secondSection.items.filter(hasResources).map((item) => {
      const base = {
        id: typeToId(item.type),
        label: typeToLabel(item.type),
        icon: item.image,
        iconAlt: item.imageAlt,
        title: item.title,
        ...(item.description && { description: item.description }),
        ...(item.buttonText &&
          item.buttonLink && {
            button: {
              text: item.buttonText.toUpperCase(),
              link: item.buttonLink,
            },
          }),
      };

      switch (item.type) {
        case "technicalDocuments": {
          const filters = ["ALL", ...item.columnItems.map((col) => col.title)];
          const items = Object.fromEntries(
            item.columnItems.map((col, _) => [
              col.title,
              col.subItems.map((sub, i) => ({
                id: i + 1,
                type: inferFileType(sub.tags),
                title: sub.title,
                desc: sub.subTitle || "",
                tags: sub.tags || [],
                download: sub.file || "#",
              })),
            ]),
          );
          return { ...base, filters, items };
        }

        case "bimCadFiles": {
          const filters = ["ALL", ...item.columnItems.map((col) => col.title)];
          const items = Object.fromEntries(
            item.columnItems.map((col) => [
              col.title,
              col.subItems.map((sub, i) => ({
                id: i + 1,
                // Thumbnail label: the uploaded file's format (IFC, RVT, PDF); the column title only if the file has none.
                type: fileFormat(sub.file) || inferBimType(col.title),
                title: sub.title,
                download: sub.file || "#",
              })),
            ]),
          );
          return { ...base, filters, items };
        }

        case "videosDemos":
          return {
            ...base,
            items: item.videoItems.map((vid, i) => ({
              id: i + 1,
              title: vid.title,
              image: vid.image || "",
              imageAlt: vid.imageAlt || "",
              tag: vid.tags || "",
              duration: vid.duration,
              videoLink: vid.videoUrl || "#",
            })),
          };

        case "brochures":
          return {
            ...base,
            items: item.brochureItems.map((br, i) => ({
              id: i + 1,
              type: "PDF",
              title: br.title,
              tags: br.tags,
              download: br.file || "#",
            })),
          };

        case "certifications":
          return {
            ...base,
            items: item.certificationItems.map((cert, i) => ({
              id: i + 1,
              type: cert.badgeText || "CERT",
              title: cert.title,
              desc: cert.description || "",
              download: cert.file || "#",
            })),
          };

        case "installationMaintenance":
          return {
            ...base,
            items: item.installItems.map((inst, i) => ({
              id: i + 1,
              type: inst.fileType || "PDF",
              title: inst.title,
              desc: inst.description || "",
              download: inst.file || "#",
            })),
          };

        default:
          return base;
      }
    }),
  };

  const showResourceHub =
    !data.secondSection.isHidden && resourcesKnowledgeHubData.tabs.length > 0;

  // Sections switched to "Hidden from website" in Admin → Resources → Main Page are left out.
  return (
    <>
      {data.bannerSection?.isHidden ? (
        // Banner hidden: keep the dark strip that banner-less pages use (see InnerPageBanner),
        // so the white site header stays readable over it.
        <div className="relative w-full h-[154px] lg:h-[250px] 3xl:h-[286px]" aria-hidden="true">
          <BannerNoise />
        </div>
      ) : (
        <InnerPageBanner2 {...data.bannerSection} />
      )}
      {showResourceHub && (
        <ResourseTab data={resourcesKnowledgeHubData as DynamicResourceHubData} />
      )}
      {!data.thirdSection?.isHidden && <GuidesArticles data={industryGuidesData} />}
      {/* Without the blue Industry Guides section between them, the white Knowledge Hub and
          Spec Tools sections would run together: separate them with a line. */}
      {data.thirdSection?.isHidden && showResourceHub && !data.fourthSection?.isHidden && (
        <hr className="w-full border-[#c2c2c2]" />
      )}
      {!data.fourthSection?.isHidden && <SpecTools data={specificationToolsData} />}
      {!data.fifthSection?.isHidden && <NewsLetter data={data.fifthSection} />}
      {!data.lastSection?.isHidden && (
        <CtaSection
          {...data.lastSection}
          descriptionWidth="max-w-[70ch]"
          titleWidth="max-w-[20ch]"
        />
      )}
    </>
  );
};


export default Index;
