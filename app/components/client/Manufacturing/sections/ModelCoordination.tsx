"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import { moveUp } from "@/app/components/motionVariants";

type Props = {
  data: {
    title: string;
    description: string[];
    image: string;
    imageAlt: string;
    capabilities: { label: string; description: string }[];
    processTitle: string;
    steps: { title: string; description: string }[];
  };
};

const Divider = () => <div className="h-px w-full bg-bdr-gray" aria-hidden="true" />;

// Grey textured band in three parts split by full-width lines: a photo with text beside it (the Operation section's
// layout: 857x540 photo, paragraph from x=1077 at 1920), four capability columns with a pill label (360px columns,
// 80px gaps at 1920) and five process steps (280px columns, 70px gaps). Text wraps at the column width, as in the
// design. On hover a capability's pill fills blue, as on the design's second column.
const ModelCoordination = ({ data }: Props) => {
  return (
    <section className="relative w-full select-none">
      <SecondaryNoise />
      <div className="container relative py-12.5 md:py-140 3xl:py-150">
        {/* Below 3xl the lines are balanced; from 3xl the design's break holds. */}
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase max-3xl:text-balance mb-[25px] md:mb-[48px]" />
        <Divider />

        <div className="grid gap-y-[25px] md:gap-y-40 lg:grid-cols-[51%_1fr] lg:gap-x-60 xl:gap-x-100 lg:items-center my-[30px] md:my-50">
          <motion.div variants={moveUp(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
            className="relative w-full aspect-[857/540] overflow-hidden">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 51vw, 100vw" className="object-cover" />
          </motion.div>
          <motion.div variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {data.description.map((paragraph) => (
              <p key={paragraph} className="text-paragraph text-description text-pretty">{paragraph}</p>
            ))}
          </motion.div>
        </div>
        <Divider />

        <div className="grid sm:grid-cols-2 3xl:grid-cols-4 gap-x-30 lg:gap-x-60 3xl:gap-x-80 gap-y-30 md:gap-y-50 my-[30px] md:my-50">
          {data.capabilities.map((item, index) => (
            <motion.div key={item.label} variants={moveUp(0.2 + index * 0.1)} initial="hidden" whileInView="show"
              viewport={{ once: true, amount: 0.3 }} className="group">
              {/* Pill as on the AMC capability section, with blue text here. From 3xl the text is the design's 18px with
                  0.5px tracking at 1920 (pills up to about 369px, overhanging the 360px column into the gap as designed),
                  scaled with the viewport so they still fit at 1680. h3 per the SEO heading structure. */}
              <h3 className="w-fit mb-[15px] md:mb-20 3xl:mb-[17px] py-[3px] px-[14px] xl:px-[18px] rounded-full border border-bdr-gray text-[12px] md:text-15 leading-[1.6667]
                3xl:text-[length:min(18px,0.9375vw)] 3xl:leading-[1.47] 3xl:tracking-[0.028em] 3xl:whitespace-nowrap
                font-light uppercase text-primary transition-colors duration-500 group-hover:bg-primary group-hover:border-primary group-hover:text-white">
                {item.label}
              </h3>
              <p className="text-secondary text-description">{item.description}</p>
            </motion.div>
          ))}
        </div>
        <Divider />

        {/* SEO heading structure: the process title is an h2 and each step an h3 (styles unchanged). */}
        <h2 className="text-secondary text-30 font-normal leading-[1.333] tracking-[-0.02em] mt-[30px] md:mt-50 mb-20 md:mb-40">
          {data.processTitle}
        </h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-5 gap-x-30 lg:gap-x-60 3xl:gap-x-70 gap-y-30 md:gap-y-50">
          {data.steps.map((step, index) => (
            <motion.li key={step.title} variants={moveUp(0.2 + index * 0.1)} initial="hidden" whileInView="show"
              viewport={{ once: true, amount: 0.3 }}>
              <span className="flex items-center justify-center w-[48px] h-[34px] md:w-[56px] md:h-[41px] rounded-full border border-primary text-primary text-15 md:text-19 font-light mb-20 md:mb-[23px]" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="text-secondary text-30 font-light leading-[1.333] tracking-[-0.02em] mb-[10px] md:mb-20">{step.title}</h3>
              <p className="text-paragraph text-description">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ModelCoordination;
