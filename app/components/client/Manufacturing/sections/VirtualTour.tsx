"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import PrimaryNoise2 from "@/app/components/common/noise/PrimaryNoise2";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { SectionDescription } from "@/app/components/common/animations/SectionDescription";
import { moveUp } from "@/app/components/motionVariants";
import { useParallax } from "@/app/components/common/animations/useParallax";

type Props = {
  data: { title: string; description: string; buttonText: string; buttonLink: string };
};

// Cube on a 360° orbit, drawn at its 1920 size (30x27). Strokes follow the button text (white, dark on hover).
// The negative margin lets it overhang the padding, so the button keeps the standard height (about 60px) as in the design.
const TourIcon = () => (
  <svg width="30" height="27" viewBox="0 0 30 27" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    className="block w-[24px] h-auto md:w-[30px] md:-my-[2px] text-white group-hover:text-secondary transition-colors duration-300">
    <path d="M15 1 22 5v7.5l-7 4-7-4V5z" />
    <path d="m8 5 7 4 7-4M15 9v7.5" />
    <path d="M4 11.8A14.2 7 0 0 0 10.8 22.9" />
    <path d="M26 11.8A14.2 7 0 0 1 19.6 22.85" />
    <path d="M11.6 20.6 16 23.2l-4.4 2.6z" />
  </svg>
);

// Blue band with the content indented past a line graphic on the left. At 1920: 150px above and below, content
// from x=550 (25.6% into the 1680px container), title > description 30px > button 40px.
const VirtualTour = ({ data }: Props) => {
  // Same scroll parallax as the page banner's photo (±5vh).
  const { ref, parallaxY } = useParallax(10);
  return (
    <section className="relative w-full select-none overflow-hidden">
      <PrimaryNoise2 />

      {/* Decorative lines (the design's 375x671 shape, static), spanning the section height on the left (375px wide at
          1920). The file adds 120 units above and below the design frame so the parallax shows the lines' real ends,
          not a cut edge: the img is 911/671 of the frame, starting 120/671 above it. */}
      <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ transform: `translateY(${parallaxY}vh)` }}>
          <div className="absolute left-0 top-0 h-full aspect-[375/671]">
            <Image src="/assets/icons/bg-svg/virtual-tour-lines.svg" alt="" width={375} height={911}
              className="absolute left-0 w-full max-w-none top-[-17.884%] h-[135.77%]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 container py-[50px] md:py-150">
        <div className="lg:pl-[25.6%]">
          {/* Below 3xl the lines are balanced ("Take a Virtual Tour / of Dosteen"); from 3xl the design's break holds. */}
          <SectionTitle text={data.title} className="section-heading-90 text-white uppercase max-3xl:text-balance mb-[15px] md:mb-30" />
          <SectionDescription text={data.description}
            className="text-white !text-30 !leading-[1.333] !font-light tracking-[-0.02em] text-pretty mb-[25px] md:mb-[30px] lg:mb-40" />
          <motion.div variants={moveUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
            <BorderButton text={data.buttonText} href={data.buttonLink || undefined} icon={<TourIcon />}
              px="px-[24px] md:px-30 3xl:px-[35px]" hoverBg="white" className="w-fit" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;
