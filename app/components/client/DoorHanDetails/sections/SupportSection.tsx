"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";
import type { DoorHanDetailsData } from "../data";

// The design's 1px gradient outline, sliced at 1px so each edge stretches without distorting.
const CARD_BORDER = "url(/assets/images/doorhan/industrial-doors/card-border.svg) 1 stretch";
// CSS gradients can't be transitioned, so each state is a layer faded in and out with opacity.
const ACTIVE_CARD = "linear-gradient(360deg, #1853D6 0%, #022E9E 100%)";
const ACTIVE_TOP = "linear-gradient(180deg, #1853D6 0%, #022E9E 100%)";
const IDLE_TOP = "linear-gradient(270deg, rgba(24, 83, 214, 0.08) 0%, rgba(24, 83, 214, 0) 100%)";

// The active card stays active until another card is hovered (or tapped).
const SupportSection = ({ data }: { data: DoorHanDetailsData["supportSection"] }) => {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="relative w-full bg-white pt-[70px] md:pt-120 3xl:pt-200">
      <div className="container">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase mb-[30px] md:mb-60" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[15px] md:gap-30">
          {data.items.map((item, index) => {
            const isActive = activeIndex === index;
            const fade = `transition-opacity duration-500 ease-in-out ${isActive ? "opacity-100" : "opacity-0"}`;
            return (
              <motion.div
                key={item.title}
                variants={moveUp(0.2 + index * 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className="relative flex flex-col bg-white border border-solid cursor-pointer"
                style={{ borderImage: CARD_BORDER }}
              >
                <div className={`absolute -inset-px pointer-events-none ${fade}`} style={{ background: ACTIVE_CARD }} />

                <div className="relative p-20 md:p-40 3xl:h-[234px] border-b border-[#626262]/20">
                  <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${isActive ? "opacity-0" : "opacity-100"}`} style={{ background: IDLE_TOP }} />
                  <div className={`absolute inset-0 pointer-events-none ${fade}`} style={{ background: ACTIVE_TOP }} />

                  <div className="relative">
                    <span
                      className={`inline-flex items-center justify-center min-w-[56px] h-[32px] 3xl:min-w-[72px] 3xl:h-[40px] px-20 3xl:px-[30px] rounded-full border
                        text-15 3xl:text-19 font-light transition-colors duration-500
                        ${isActive ? "bg-white border-white text-[#1853D6]" : "bg-transparent border-[#1853D6] text-[#1853D6]"}`}
                    >
                      {index + 1}
                    </span>
                    <h3
                      className={`mt-20 md:mt-40 text-[20px] md:text-30 font-light leading-[1.333] tracking-[-0.02em] transition-colors duration-500
                        ${isActive ? "text-white" : "text-secondary"}`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className={`relative px-20 md:px-40 pt-20 md:pt-30 pb-30 md:pb-50 text-description transition-colors duration-500 ${isActive ? "text-white" : "text-paragraph"}`}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Separator before the next section (same line as the page banner) */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          className="h-px w-full bg-[#c2c2c2] origin-center mt-[70px] md:mt-120 3xl:mt-200"
        />
      </div>
    </section>
  );
};

export default SupportSection;
