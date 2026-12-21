"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import Reveal from "@/app/components/common/animations/RevealItemsOneByOne";
import { moveUp, moveUpV2 } from "@/app/components/motionVariants";

type Props = {
  data: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    items: { title: string; image: string; imageAlt: string }[];
  };
};

// Grey textured band (as the Coordination section): title with "View More" on the right, an indented description,
// then captioned photos three across (the Gallery page's card: photo with a soft zoom on hover, text-30 caption).
const CloserLook = ({ data }: Props) => {
  return (
    <section className="relative w-full select-none">
      <SecondaryNoise />
      <div className="container relative py-12.5 md:py-140 3xl:py-150">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-x-60 gap-y-[20px] mb-[20px] md:mb-[48px]">
          {/* Below 3xl the lines are balanced; from 3xl the design's break (after "Inside") holds. */}
          <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase max-3xl:text-balance 3xl:max-w-[12.5em]" />
          <motion.div variants={moveUp(0.15)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
            className="shrink-0 lg:-mt-[7px]">
            <BorderButton text={data.buttonText} href={data.buttonLink} borderColor="black" textColor="black" hoverBg="black"
              px="px-[24px] md:px-30 3xl:px-[35px]" className="w-fit" />
          </motion.div>
        </div>

        <motion.p variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
          className="lg:pl-[25.6%] mb-[30px] md:mb-50 3xl:mb-[53px] text-secondary text-19 md:text-30 font-light leading-[1.526] md:leading-[1.333] tracking-[-0.02em] md:max-w-[calc(25.6%+29.6em)]">
          {data.description}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-30 gap-y-[30px] md:gap-y-50">
          {data.items.map((item, index) => (
            <Reveal key={item.title} variants={moveUpV2} delayRange={(index % 3) * 0.12}>
              <div className="group">
                <div className="relative w-full aspect-[540/337] overflow-hidden">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out" />
                </div>
                {/* Caption, not a heading: the SEO heading structure has no h3s in this section. */}
                <p className="mt-[15px] md:mt-30 text-secondary text-30 font-light leading-[1.333] tracking-[-0.02em]">
                  {item.title}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CloserLook;
