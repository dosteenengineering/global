import InnerPageBanner from "@/app/components/common/InnerPageBanner";
import AboutDetails from "../About/Sections/AboutDetails";
import SystemsWeMaintain from "./sections/SystemsWeMaintain";
import BimProcess from "../Bim/Sections/BimProcess";
import SectorServices from "./sections/SectorServices";
import EngineeringCapability from "./sections/EngineeringCapability";
import Faq from "../../common/Faq";
import CtaSection from "../../common/CtaSection";
import type { AmcData } from "./data";

const AmcIndex = ({ data }: { data: AmcData }) => {
  return (
    <>
      {/* Below lg the title lines are balanced so no single word ("Oman" at 768) sits alone; from lg the design's breaks hold. */}
      <InnerPageBanner {...data.bannerSection} titleMaxWidth="lg:max-w-[17.5em] max-lg:text-balance" descriptionMaxWidth="max-w-[44ch]" compactTitle />
      <AboutDetails data={data.scopeSection} showDivider wideTitle descriptionMaxWidth="md:max-w-[1108px]" />
      <SystemsWeMaintain data={data.systemsSection} />
      {/* Title kept on one line (12.5em leaves room for the title's own line measuring); column and spacing per the AMC design. */}
      <BimProcess
        data={data.processSection}
        titleClassName="uppercase lg:w-[12.5em] md:!mb-80"
        containerClassName="max-w-[660px] 3xl:max-w-[858px]"
        stepSpacing="pb-60"
        lastStepSpacing="pb-20"
      />
      <SectorServices data={data.sectorSection} />
      <EngineeringCapability data={data.capabilitySection} />
      <Faq faqData={data.faqSection} questionTag="h3" />
      {/* 31em keeps the design's break after "with our team" (about 900px of text at 1920). */}
      <CtaSection {...data.ctaSection} descriptionWidth="md:max-w-[31em]" />
    </>
  );
};

export default AmcIndex;
