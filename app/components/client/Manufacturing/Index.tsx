import InnerPageBanner from "@/app/components/common/InnerPageBanner";
import OperationOverview from "./sections/OperationOverview";
import VirtualTour from "./sections/VirtualTour";
import BuildingTypes from "./sections/BuildingTypes";
import ModelCoordination from "./sections/ModelCoordination";
import DeliveryStats from "./sections/DeliveryStats";
import QualityCertifications from "./sections/QualityCertifications";
import CloserLook from "./sections/CloserLook";
import CtaSection from "@/app/components/common/CtaSection";
import type { ManufacturingData } from "./data";

const ManufacturingIndex = ({ data }: { data: ManufacturingData }) => {
  return (
    <>
      {/* 90px title with 100px lines (as DoorHan and AMC). The design's first line ("Inside Dosteen: Manufacturing") is
          17.84em, so 18.1em across keeps the design's breaks on every desktop; below lg the lines are balanced so no
          word sits alone. 28em keeps the description's break after "every" (about 790px of text at 1920). */}
      <InnerPageBanner {...data.bannerSection} titleMaxWidth="max-lg:text-balance" compactTitle compactTitleFit={18.1}
        descriptionMaxWidth="md:max-w-[28em] max-md:text-pretty" />
      <OperationOverview data={data.operationSection} />
      <VirtualTour data={data.virtualTourSection} />
      <BuildingTypes data={data.buildingTypesSection} />
      <ModelCoordination data={data.coordinationSection} />
      <DeliveryStats data={data.deliverySection} />
      <QualityCertifications data={data.qualitySection} />
      <CloserLook data={data.closerLookSection} />
      <CtaSection {...data.ctaSection} titleWidth="max-3xl:text-balance" />
    </>
  );
};

export default ManufacturingIndex;
