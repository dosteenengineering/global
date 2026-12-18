"use client";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { SystemCardsGrid } from "@/app/components/client/Services/CommercialBuildings/Sections/DosteenSystems";

type Props = {
  data: {
    title: string;
    items: { title: string; description: string; image: string; imageAlt: string; link: string }[];
  };
};

// Same cards as the Commercial Buildings systems grid (4 columns of 398px at 1920), with a short description under each title.
// Rows are 30px apart: the card's divider already has 30px of space below it, so lines sit 60px above the next row's images.
// The same 29px under the last row's divider plus 171px of bottom padding leaves 200px to the process section at 1920 (design).
const SystemsWeMaintain = ({ data }: Props) => {
  return (
    <section className="bg-white w-full relative select-none pb-140 3xl:pb-[171px]">
      <div className="container">
        {/* text-balance: where the title wraps (about 1850px and up), it splits evenly instead of leaving "AMC" alone. */}
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase text-balance mb-[30px] md:mb-60" />
        <SystemCardsGrid
          systems={data.items.map((item) => ({
            id: item.title,
            title: item.title,
            description: item.description,
            image: item.image,
            imageAlt: item.imageAlt,
            slug: item.link,
          }))}
          gridClassName="md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 gap-x-30 gap-y-30"
          imageClassName="h-[250px] md:h-auto md:aspect-[398/254]"
        />
      </div>
    </section>
  );
};

export default SystemsWeMaintain;
