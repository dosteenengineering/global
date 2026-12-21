"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";
import type { DoorHanDetailsData } from "../data";

const AboutSection = ({ data }: { data: DoorHanDetailsData["aboutSection"] }) => {
  return (
    <section className="relative w-full bg-white select-none overflow-hidden">
      {/* Starts 188px above the section at 1920 (188/1151 = 16.33%) */}
      <div className="absolute top-0 right-0 -translate-y-[16.33%] pointer-events-none">
        <Image
          src="/assets/images/doorhan/industrial-doors/about/bg-right.svg"
          alt=""
          aria-hidden="true"
          width={458}
          height={1151}
          className="block w-[180px] md:w-[280px] xl:w-[380px] 3xl:w-[458px] h-auto"
        />
      </div>

      <div className="container relative py-200">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase mb-50" />

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,857fr)_minmax(0,725fr)] min-[1900px]:grid-cols-[857px_minmax(0,1fr)] items-center gap-y-30 gap-x-100">
          <motion.div
            variants={moveUp(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative w-full aspect-[857/540] min-[1900px]:w-[857px] min-[1900px]:h-[540px] min-[1900px]:aspect-auto overflow-hidden"
          >
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              sizes="(min-width: 1900px) 857px, (min-width: 1200px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.p
            variants={moveUp(0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-description text-paragraph"
          >
            {data.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
