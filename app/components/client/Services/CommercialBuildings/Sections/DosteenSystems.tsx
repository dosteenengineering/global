"use client";

import "swiper/css";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/app/components/common/animations/SectionTitle";

import { motion } from "framer-motion";
import { moveUp, moveUpV2 } from "@/app/components/motionVariants";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import NavButton from "@/app/components/common/NavigationButton";
import { SectionDescription } from "@/app/components/common/animations/SectionDescription";
import Reveal from "@/app/components/common/animations/RevealItemsOneByOne";

export type SystemCardItem = {
  id: number | string;
  title: string;
  image: string;
  imageAlt?: string;
  // Optional: without it the card is not a link and shows no hover arrow (AMC "Systems Covered").
  // "#" is a placeholder: the card keeps its hover arrow but does not navigate (DoorHan "Explore" cards).
  slug?: string;
  // Optional short text under the title (AMC page).
  description?: string;
  // Optional words that complete the heading for search engines and screen readers but are not shown (DoorHan SEO h3s).
  titlePrefix?: string;
};

interface IDosteenSystemsProps {
  data: {
    description: string;
    title: string;
    systems: SystemCardItem[];
  };
}

const DEFAULT_IMAGE_SIZE = "h-[332px] md:h-[400px] xl:h-[455px]";
const DEFAULT_GRID = "md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 gap-x-30 gap-y-80";

function SystemCard({
  system,
  imageClassName = DEFAULT_IMAGE_SIZE,
  descriptionClassName = "",
  headingTag = "h3",
}: {
  system: SystemCardItem;
  imageClassName?: string;
  descriptionClassName?: string;
  // The mobile slider repeats every card, so its copies use "p" (with heading semantics for screen readers) and
  // the page keeps a single set of h3s for search engines.
  headingTag?: "h3" | "p";
}) {
  const Title = headingTag;
  const titleA11y = headingTag === "p" ? { role: "heading", "aria-level": 3 } : {};
  const content = (
      <div className="flex flex-col h-full">
        <div className={`relative ${imageClassName} overflow-hidden order-2 md:order-1`}>
          {/* Image */}
          <Image src={system.image} alt={system.imageAlt?.trim() || system.title} fill className="object-cover " />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {/* Arrow — top right, visible on hover (linked cards only) */}
            {system.slug && (
            <div className="absolute top-30 right-30 xl:opacity-0 -translate-x-20 translate-y-20 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20">
              <Image src="/assets/icons/arrow-right-top-small.svg" alt="arrow" width={100} height={100} className="w-10 h-10 xl:w-15 xl:h-15 object-contain" />
            </div>
            )}
          </div>

        {/* Title */}
        <Title {...titleA11y} className={`${system.description ? "mb-4 xl:mb-[22px]" : "mb-4 xl:mb-30"} mt-0 lg:mt-[30px] text-30 font-medium md:font-light text-secondary md:group-hover:font-medium transition-all duration-300 order-1 md:order-3 md:max-lg:line-clamp-1 md:max-lg:break-all`}>
          {system.titlePrefix && <span className="sr-only">{system.titlePrefix} </span>}
          {system.title}
        </Title>

        {system.description && (
          <p className={`text-paragraph text-description order-3 md:order-4 mt-4 md:mt-0 lg:mb-[36px] ${descriptionClassName}`}>{system.description}</p>
        )}

        <div className="relative w-full h-[2px] pt-2 xl:pt-30 mt-auto hidden lg:block order-5">
          <div className="absolute inset-0 bg-[#C2C2C2] h-px" />
          <div className="absolute inset-0 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out h-[2px]" />
        </div>
      </div>
  );

  return system.slug && system.slug !== "#" ? (
    <Link href={system.slug} className="group block h-full">{content}</Link>
  ) : (
    <div className="group block h-full">{content}</div>
  );
}

// System cards: a grid from md up, a slider with counter and arrows on mobile.
// Shared with the DoorHan page, which passes its own columns and image size.
export function SystemCardsGrid({
  systems,
  gridClassName = DEFAULT_GRID,
  imageClassName = DEFAULT_IMAGE_SIZE,
  descriptionClassName,
}: {
  systems: SystemCardItem[];
  gridClassName?: string;
  imageClassName?: string;
  // Extra classes for the card descriptions (e.g. a narrower measure than the card).
  descriptionClassName?: string;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  const [isEnd, setIsEnd] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);

  function updateState(swiper: SwiperType) {
    setActiveIndex(swiper.activeIndex);
    setIsEnd(swiper.isEnd);
    setIsBeginning(swiper.isBeginning);
    setSlidesPerView(
      typeof swiper.params.slidesPerView === "number"
        ? swiper.params.slidesPerView
        : 1,
    );
  }

  const dotCount = systems.length - slidesPerView + 1;
  const showPagination = dotCount > 1;

  const total = systems.length;
  const counterPill = (
    <div className="flex items-center justify-center border   text-paragraph font-poppins font-[300] leading-[0.5] border-primary rounded-full px-[16px] text-15 w-[55px] md:w-[78px] h-[26px] md:h-[31px] py-[3px]">
      <span className="font-[600]">
        {String(activeIndex + 1).padStart(2, "0")}
      </span>
      <span>/</span>
      <span>{String(total).padStart(2, "0")}</span>
    </div>
  );
  return (
    <>
        <div className={`w-full hidden md:grid ${gridClassName}`}>
          {systems.map((system, index) => (
            <Reveal key={system.id} variants={moveUpV2} delayRange={index * 0.12} className="h-full">
              <SystemCard system={system} imageClassName={imageClassName} descriptionClassName={descriptionClassName} />
            </Reveal>
          ))}
        </div>
        {/* ── MOBILE: Swiper slider (< 768px) ── */}
        <div className="md:hidden w-full">
          <motion.div
            variants={moveUp(0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex items-center justify-between mb-[30px]"
          >
            <motion.div
              variants={moveUp(0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {counterPill}
            </motion.div>
            <motion.div
              variants={moveUp(0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex items-center gap-[10px] md:gap-[15px]"
            >
              <NavButton
                onClick={() => {
                  const s = swiperRef.current;
                  if (s && !s.destroyed) s.slidePrev();
                }}
                direction="left"
                disabled={isBeginning}
                ariaLabel="Previous"
                borderColor="border-[#161616]"
                disableMode="dark"
              />
              <NavButton
                onClick={() => {
                  const s = swiperRef.current;
                  if (s && !s.destroyed) s.slideNext();
                }}
                direction="right"
                disabled={isEnd}
                ariaLabel="Next"
                borderColor="border-[#161616]"
                disableMode="dark"
              />
            </motion.div>
          </motion.div>
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateState(swiper);
            }}
            onSlideChange={updateState}
            slidesPerView={1}
            spaceBetween={20}
            className="w-full"
          >
            {systems.map((system, index) => (
              <SwiperSlide key={system.id}>
                <Reveal variants={moveUpV2} delayRange={index * 0.12}>
                  <SystemCard system={system} imageClassName={imageClassName} descriptionClassName={descriptionClassName} headingTag="p" />
                </Reveal>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
    </>
  );
}

export default function DosteenSystems({ data }: IDosteenSystemsProps) {
  return (
    <section className="bg-white w-full relative select-none overflow-hidden">
      <div className="absolute -top-49 md:top-[-40%] xl:top-[-45%] 3xl:top-[-36%] left-[-131px] md:left-[-3%] 3xl:left-[-0.9%] pointer-events-none h-full">
        <Image
          src="/assets/images/services/bg-common-service.svg"
          alt="decorative lines"
          width={600}
          height={500}
          className="object-contain xl:w-[350px] 2xl:w-[400px] 3xl:w-[650px] h-full hidden lg:block"
        />
        <Image
          src="/assets/icons/bg-svg/top-left-animated.svg"
          alt="decorative lines"
          width={600}
          height={500}
          className="object-contain w-[280px]  2xl:w-[500px] 3xl:w-[600px] lg:hidden"
        />
      </div>

      <div className="absolute top-[2%] lg:top-[-39%] left-[-131px] lg:left-[-0.9%] pointer-events-none h-full">
        <Image
          src="/assets/icons/bg-svg/top-left-animated.svg"
          alt="decorative lines"
          width={600}
          height={500}
          className="object-contain w-[280px]  2xl:w-[500px] 3xl:w-[600px] lg:hidden"
        />
      </div>

      <div className="container px-[16px] lg:pl-[21%] 3xl:pl-[23.1%] pt-120">
        {/* <div
          className="text-paragraph text-description max-w-[1110px] mb-60"
          dangerouslySetInnerHTML={{ __html: data.description }}
          suppressHydrationWarning
        /> */}
        <SectionDescription
          className="text-paragraph text-description   mb-60 "
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        <div className="w-full h-px bg-[#c2c2c2] mb-120 3xl:mb-150" />

        <div className="px-[15px] lg:px-0 container w-full border-b lg:border-b-0 border-[#c2c2c2] pb-5 lg:pb-0 mb-5 lg:mb-50   ">
          <SectionTitle
            text={data.title}
            className="section-heading-90 text-secondary uppercase  max-w-[1538px]"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="container ">
        <SystemCardsGrid systems={data.systems} />
      </div>
    </section>
  );
}
