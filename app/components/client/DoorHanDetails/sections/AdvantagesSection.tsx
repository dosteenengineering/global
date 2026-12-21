"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import { moveUp } from "@/app/components/motionVariants";
import type { DoorHanDetailsData } from "../data";

const AdvantagesSection = ({ data }: { data: DoorHanDetailsData["advantagesSection"] }) => {
  return (
    <section className="relative w-full select-none py-12.5 md:py-140 3xl:py-150">
      <SecondaryNoise />
      <div className="container relative">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase mb-[30px] md:mb-60" />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-30 md:gap-x-60 3xl:gap-x-80 gap-y-40 md:gap-y-60">
          {data.items.map((item, index) => (
            <motion.div
              key={item.title}
              variants={moveUp(0.2 + index * 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="group flex flex-col"
            >
              <div className="relative w-[43px] h-[43px] md:w-15 md:h-15 mb-20 md:mb-40">
                <Image src={item.image} alt={item.imageAlt} fill className="object-contain" />
              </div>
              <h3 className="text-[18px] md:text-30 font-light leading-[1.556] md:leading-[1.333] tracking-[-0.02em] text-secondary pb-[10px] md:pb-20">
                {item.title}
              </h3>
              {/* Light divider, overdrawn in primary from the left on hover */}
              <div className="relative h-px w-full bg-[#c2c2c2] overflow-hidden">
                <span className="absolute inset-0 bg-primary origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </div>
              <p className="text-description text-paragraph mt-[10px] md:mt-20">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
