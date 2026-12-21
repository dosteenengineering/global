"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import PrimaryNoise2 from "@/app/components/common/noise/PrimaryNoise2";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";

type Props = {
  data: {
    title: string;
    description: string[];
    buttonText: string;
    buttonLink: string;
    stats: { value: string; label: string }[];
  };
};

// Counts the number in a value such as "20,000+" or "48 Hours" up from 0 once it scrolls into view, keeping the
// text around it (commas, "+", "Hours") as written.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || !match) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 2000, 1);
      setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span ref={ref}>{value}</span>;
  const shown = match[2].includes(",") ? current.toLocaleString("en-US") : String(current);
  return (
    <span ref={ref}>
      {/* Screen readers get the final value, not the running count */}
      <span aria-hidden="true">{match[1]}{shown}{match[3]}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

// Blue band: title with a "View all case studies" button on the right, an indented description (from x=560 at
// 1920), then five figures in a lighter box across the container (240px tall at 1920, 60px side padding, figures
// spread evenly). 150px above the title and below the box.
const DeliveryStats = ({ data }: Props) => {
  return (
    <section className="relative w-full select-none overflow-hidden">
      <PrimaryNoise2 />
      <div className="relative z-10 container py-[50px] md:py-150">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-x-60 gap-y-[20px] mb-[20px] md:mb-50">
          {/* Below 3xl the lines are balanced; from 3xl the design's break ("... Across / UAE & Oman") holds. */}
          <SectionTitle text={data.title} className="section-heading-90 text-white uppercase max-3xl:text-balance" />
          <motion.div variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
            className="shrink-0 lg:-mt-20">
            <BorderButton text={data.buttonText} href={data.buttonLink} iconColor="white" hoverBg="white"
              px="px-[24px] md:px-30 3xl:px-[35px]" className="w-fit" />
          </motion.div>
        </div>

        <motion.div variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
          className="lg:pl-[26.2%] mb-[30px] md:mb-50">
          {data.description.map((paragraph) => (
            <p key={paragraph} className="text-white/85 text-description md:max-w-[47.5em]">{paragraph}</p>
          ))}
        </motion.div>

        {/* Lighter translucent box with a soft glow right of centre, as in the design */}
        <div className="relative grid grid-cols-2 md:grid-cols-3 xl:flex xl:justify-between gap-x-30 gap-y-30 px-[20px] py-[30px] md:px-60 md:py-[69px]
          bg-[radial-gradient(ellipse_at_68%_55%,rgba(255,255,255,0.13),rgba(255,255,255,0.04)_60%)]">
          {data.stats.map((stat, index) => (
            <motion.div key={stat.label} variants={moveUp(0.2 + index * 0.1)} initial="hidden" whileInView="show"
              viewport={{ once: true, amount: 0.4 }}>
              <p className="text-white text-55 font-light leading-[1.1818] tracking-[-0.02em] whitespace-nowrap">
                <CountUp value={stat.value} />
              </p>
              <p className="text-white text-description md:mt-[8px]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliveryStats;
