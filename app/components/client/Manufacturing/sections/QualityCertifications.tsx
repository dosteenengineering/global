"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import Reveal from "@/app/components/common/animations/RevealItemsOneByOne";
import { moveUp, moveUpV2 } from "@/app/components/motionVariants";
import { AwardCard, AwardLightbox } from "@/app/components/client/recognitions/Sections/Main";

type Props = {
  data: {
    title: string;
    certificates: { title: string; image: string; imageAlt: string }[];
    buttonText: string;
    buttonLink: string;
  };
};

/** Certificate cards from the Awards & Certifications page (same card, hover fill and lightbox), four across. */
const QualityCertifications = ({ data }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section className="relative w-full bg-white">
      <div className="container pt-140 3xl:pt-200 pb-140 3xl:pb-200">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase max-3xl:text-balance mb-[25px] md:mb-[40px] 3xl:mb-[59px]" />

        {/* Design at 1920: cards 397.5 wide, image area 442 tall sitting on the divider, 17px of hover fill above it */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[15px] md:gap-x-30 gap-y-[30px] md:gap-y-50">
          {data.certificates.map((item, index) => (
            <Reveal key={item.title} variants={moveUpV2} delayRange={index * 0.12}>
              <AwardCard
                image={item.image}
                title={item.title}
                imageAlt={item.imageAlt}
                onClick={() => setSelectedIndex(index)}
                wrapperClassName="pt-[10px] md:pt-[17px]"
                imageClassName="aspect-[398/442]"
                titleClassName="mt-[10px] md:mt-20 3xl:mt-[32px]"
                sizes="(max-width: 1023px) 50vw, 25vw"
              />
            </Reveal>
          ))}
        </div>

        <motion.div variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
          className="mt-[30px] md:mt-50">
          <BorderButton text={data.buttonText} href={data.buttonLink} borderColor="black" textColor="black" hoverBg="black"
            px="px-[24px] md:px-30 3xl:px-[35px]" className="w-fit" />
        </motion.div>
      </div>

      <AwardLightbox items={data.certificates} selectedIndex={selectedIndex} onChange={setSelectedIndex} />
    </section>
  );
};

export default QualityCertifications;
