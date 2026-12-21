"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";

type Props = {
  data: { title: string; description: string; image: string; imageAlt: string };
};

// Title above a photo with a paragraph beside it, centred on the photo. At 1920: photo 857x539 (51% of the
// content width), 100px gap, paragraph in the remaining ~724px. Line decoration in the top-right corner.
const OperationOverview = ({ data }: Props) => {
  return (
    <section className="bg-white w-full relative select-none overflow-hidden pt-120 pb-140 3xl:pb-200">
      {/* Decorative lines (the About section's graphic, mirrored to the top-right) */}
      {/* 897px at 3xl, offset by a third of its height and ~47% of its width (300px / 420px at 1920); smaller below
          so it stays in the corner, clear of the paragraph. */}
      <div className="hidden lg:block absolute top-0 right-0 -translate-y-[33.5%] translate-x-[46.8%] pointer-events-none" aria-hidden="true">
        <Image src="/assets/icons/bg-svg/top-left-about-1.svg" alt="" width={897} height={896}
          className="w-[420px] xl:w-[560px] 2xl:w-[680px] 3xl:w-[897px] h-auto -scale-x-100" />
      </div>

      <div className="container relative">
        {/* Below 3xl the lines are balanced so no word sits alone ("Solution" at 1280-1360); from 3xl the design's break holds. */}
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase max-3xl:text-balance mb-[30px] md:mb-50" />

        <div className="grid gap-y-[25px] md:gap-y-40 lg:grid-cols-[51%_1fr] lg:gap-x-60 xl:gap-x-100 lg:items-center">
          <motion.div variants={moveUp(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
            className="relative w-full aspect-[857/539] overflow-hidden">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 51vw, 100vw" className="object-cover" />
          </motion.div>
          <motion.p variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
            className="text-paragraph text-description text-pretty">
            {data.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default OperationOverview;
