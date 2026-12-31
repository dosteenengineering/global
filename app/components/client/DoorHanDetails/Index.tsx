import InnerPageBanner from "@/app/components/common/InnerPageBanner";
import AboutSection from "./sections/AboutSection";
import DiscoverSection from "../GarageDoors/sections/DiscoverSection";
import AdvantagesSection from "./sections/AdvantagesSection";
import SupportSection from "./sections/SupportSection";
import DosteenSystems from "../Services/ResidentialBuildings/Sections/DosteenSystems";
import Faq from "../../common/Faq";
import CtaSection from "../../common/CtaSection";
import type { DoorHanDetailsData } from "./data";

const DoorHanDetailsIndex = ({ data }: { data: DoorHanDetailsData }) => {
  return (
    <>
      <InnerPageBanner {...data.bannerSection} compactTitle />
      <AboutSection data={data.aboutSection} />
      <DiscoverSection data={data.systemsSection} fullHeightDivider wideNav indexAllPanels scrollOnOpen />
      <AdvantagesSection data={data.advantagesSection} />
      <SupportSection data={data.supportSection} />
      <Faq faqData={data.faqSection} questionTag="h3" />
      <DosteenSystems data={data.relatedSection} buttonText="View Solution" imageOverlay={false} hideActiveBorders titleAsHeading={false} />
      <CtaSection {...data.ctaSection} descriptionWidth="md:max-w-[31em]" />
    </>
  );
};

export default DoorHanDetailsIndex; 
