import InnerPageBanner from "@/app/components/common/InnerPageBanner";
import AboutDetails from "../About/Sections/AboutDetails";
import ExploreSolutions from "./sections/ExploreSolutions";
import BimCapabilitiesStats from "../Bim/Sections/BimCapabilitiesStats";
import FeaturedProjectsSection from "../Home/Sections/FeaturedProjects";
import Faq from "../../common/Faq";
import CtaSection from "../../common/CtaSection";
import type { AllProjectData } from "../ProjectDetails/data";
import type { DoorHanData } from "./data";

const DoorHanIndex = ({ data, relatedProjects }: { data: DoorHanData; relatedProjects: AllProjectData["projects"] }) => {
  return (
    <>
      <InnerPageBanner {...data.bannerSection} descriptionMaxWidth="max-w-[66ch]" compactTitle />
      <AboutDetails data={data.aboutSection} showDivider topPaddingClassName="pt-70 md:pt-120" />
      <ExploreSolutions data={data.solutionsSection} />
      <BimCapabilitiesStats data={data.deliverySection} />
      {relatedProjects.length > 0 && (
        <FeaturedProjectsSection
          featuredProjectsData={relatedProjects}
          sectionTitle={data.relatedSection.title}
          buttonText={data.relatedSection.buttonText}
          noiseBackground
        />
      )}
      <Faq faqData={data.faqSection} questionTag="h3" />
      <CtaSection {...data.ctaSection} />
    </>
  );
};

export default DoorHanIndex;
