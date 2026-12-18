"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";
import { SystemCardsGrid } from "../../Services/CommercialBuildings/Sections/DosteenSystems";
import type { DoorHanData } from "../data";

// Title on the left, description on the right, then the solution cards
// (same cards as the service pages' "Dosteen systems" section, 5 across on desktop).
export default function ExploreSolutions({ data }: { data: DoorHanData["solutionsSection"] }) {
  const systems = data.items.map((item) => ({
    id: item.title, // links can repeat (two cards point to garage doors), titles don't
    title: item.title,
    titlePrefix: data.cardTitlePrefix,
    image: item.image,
    imageAlt: item.imageAlt,
    slug: item.link,
  }));

  // The cards' divider line carries 29px of space below it, so 171px of bottom padding
  // leaves 200px from the line to the next section at 1920 (design).
  return (
    <section className="bg-white w-full relative select-none pb-140 3xl:pb-[171px]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 lg:gap-60 mb-[30px] md:mb-50">
          <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase" />
          {/* Plain fade-up paragraph: SectionDescription splits hyphenated words ("high- cycle"). */}
          <motion.p variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
            className="text-paragraph text-description lg:max-w-[540px] lg:shrink-0">
            {data.description}
          </motion.p>
        </div>

        <SystemCardsGrid
          systems={systems}
          gridClassName="md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-30 gap-y-60"
          imageClassName="h-[332px] md:h-auto md:aspect-[157/187]"
        />
      </div>
    </section>
  );
}
