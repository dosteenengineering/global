"use client";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import { moveUp } from "@/app/components/motionVariants";

type Props = {
  data: {
    title: string;
    items: { label: string; description: string }[];
  };
};

// Grey textured band with four columns: a pill label (same pill as the blog categories), a short statement and a
// divider kept level across columns. On hover the pill fills blue and the divider turns blue, as on the design's
// second column. 330px columns with 120px gaps at 1920; four columns only from 3xl (1680), where the longest pill
// (about 300px) still fits on one line, two columns below that.
const EngineeringCapability = ({ data }: Props) => {
  return (
    <section className="relative w-full select-none">
      <SecondaryNoise />
      <div className="container relative py-12.5 md:py-140 3xl:py-150">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase mb-[30px] md:mb-50" />

        <div className="grid sm:grid-cols-2 3xl:grid-cols-4 gap-x-30 lg:gap-x-60 3xl:gap-x-120 gap-y-40 md:gap-y-60">
          {data.items.map((item, index) => (
            <motion.div key={item.label} variants={moveUp(0.2 + index * 0.1)} initial="hidden" whileInView="show"
              viewport={{ once: true, amount: 0.3 }} className="group flex flex-col h-full">
              {/* Not a heading: the SEO heading structure has no h3s in this section. */}
              <p className="w-fit mb-20 md:mb-30 py-[3px] px-[14px] xl:px-[18px] rounded-full border border-bdr-gray text-[12px] md:text-15 leading-[1.6667]
                font-light uppercase text-paragraph transition-colors duration-500 group-hover:bg-primary group-hover:border-primary group-hover:text-white">
                {item.label}
              </p>
              <p className="text-[18px] md:text-30 font-light leading-[1.333] tracking-[-0.02em] text-secondary mb-20 md:mb-40">
                {item.description}
              </p>
              {/* Divider: dark line, overdrawn in blue from the left on hover */}
              <div className="relative mt-auto h-px w-full bg-secondary overflow-hidden">
                <span className="absolute inset-0 bg-primary origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringCapability;
