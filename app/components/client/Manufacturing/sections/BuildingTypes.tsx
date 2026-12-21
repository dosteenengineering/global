"use client";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { SectionDescription } from "@/app/components/common/animations/SectionDescription";
import { SystemCardsGrid } from "@/app/components/client/Services/CommercialBuildings/Sections/DosteenSystems";

type Props = {
  data: {
    title: string;
    description: string[];
    items: { title: string; description: string; image: string; imageAlt: string; link: string }[];
  };
};

// Title, an indented description, then the shared system cards (as the AMC systems grid): 4 columns of 397.5px with
// 30px gaps at 1920. Four columns from xl (1200), with card titles scaled to the card below 1680 so they stay on one
// line; two columns below xl. The description starts at the second card's left edge (x=547.5 at 1920) once the grid has
// 4 columns, and at a quarter of the container below that. Card text wraps at about 350px at 1920 (18.5em of 19px),
// not the full card. The card divider keeps 30px under it, so 170px of bottom padding leaves 200px under the lines
// at 1920, matching the 200px above the title.
const BuildingTypes = ({ data }: Props) => {
  return (
    <section className="bg-white w-full relative select-none pt-140 3xl:pt-200 pb-140 3xl:pb-[170px]">
      <div className="container">
        {/* text-balance gives the design's break ("Built to Specification / Across Every Building Type") */}
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase text-balance mb-[25px] md:mb-50" />
        <div className="lg:pl-[25.6%] xl:pl-[calc((100%-90px)/4+30px)] mb-[30px] md:mb-60 3xl:mb-70">
          {data.description.map((paragraph) => (
            <SectionDescription key={paragraph} text={paragraph} className="text-paragraph text-description md:max-w-[46.5em]" />
          ))}
        </div>
        {/* Four across from xl (as at 1920). Each card is a size container so the titles scale with it: the longest,
            "Residential Developments", is 12.67em at the hover weight, so 100cqw/12.9 keeps every title on one line (! because the global .text-30 class is unlayered). */}
        <SystemCardsGrid
          systems={data.items.map((item) => ({
            id: item.title,
            title: item.title,
            description: item.description,
            image: item.image,
            imageAlt: item.imageAlt,
            slug: item.link,
          }))}
          gridClassName="md:grid-cols-2 xl:grid-cols-4 gap-x-30 gap-y-30 [&>*]:@container xl:[&_h3]:!text-[length:min(var(--text-30),calc(100cqw/12.9))]"
          imageClassName="h-[250px] md:h-auto md:aspect-[398/254]"
          descriptionClassName="md:max-w-[18.5em] max-3xl:text-pretty"
        />
      </div>
    </section>
  );
};

export default BuildingTypes;
