"use client";

import Image from "next/image";
import BannerNoise from "./noise/BannerNoise";
import { motion } from "framer-motion";
import { useParallax } from "./animations/useParallax";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { SectionDescription } from "./animations/SectionDescription";
import { moveUp } from "../motionVariants";
import BorderButton from "./BorderButton";
interface InnerPageBannerProps {
  title: string;
  titleMaxWidth?: string;
  description?: string;
  descriptionMaxWidth?: string;
  image?: string;
  imageAlt?: string;
  publishedDate?: string;
  bannerImgHeight?: string;
  // Optional call-to-action shown beside the description (below it on mobile).
  buttonText?: string;
  buttonLink?: string;
  // Title at 90px with 100px line spacing at 1920 (DoorHan and AMC designs) instead of the standard 95px/95px.
  // On smaller desktops the size is also capped at 1/17.5 of the content width, so the design's line breaks hold.
  compactTitle?: boolean;
  // With compactTitle: how many ems of title fit across on smaller desktops (default 17.5). Set it to the design's
  // line width at 1920 (1680px / 90px = 18.67em) or just under, when a title's breaks need more room than 17.5.
  compactTitleFit?: number;
}

export default function InnerPageBanner({
  title,
  titleMaxWidth = "",
  description,
  descriptionMaxWidth = "",
  image,
  imageAlt = "Banner image",
  publishedDate,
  bannerImgHeight = "h-[224px] md:h-[350px] xl:h-[450px] 2xl:h-[550px] 3xl:h-[650px]",
  buttonText,
  buttonLink,
  compactTitle = false,
  compactTitleFit,
}: InnerPageBannerProps) {
  const { ref, parallaxY } = useParallax(10);
  const hasButton = Boolean(buttonText && buttonLink);
  return (
    <div className="w-full bg-white">
      {/* 1. Gradient block — standalone, no content */}
      <div className="w-full h-[154px] lg:h-[250px] 3xl:h-[286px] relative">
        <BannerNoise />
      </div>

      {/* 2. Content — line, title, description */}
      <div className={`container ${compactTitle ? "@container" : ""}`}
        style={compactTitleFit ? ({ "--title-fit": compactTitleFit } as React.CSSProperties) : undefined}>
        <div className="w-full mb-[70px] 2xl:mb-80 ">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
            className="h-px w-full bg-[#c2c2c2] origin-center"
          />
        </div>

        <SectionTitle
          text={title}
          className={`text-secondary ${description || hasButton ? "mb-[20px] md:!mb-7.5 xl:mb-30" : "mb-0"} hero-heading ${compactTitle ? "lg:!text-[length:min(calc(var(--text-95)*18/19),calc(100cqw/var(--title-fit,17.5)))] lg:!leading-[1.1111]" : ""} ${titleMaxWidth} ${publishedDate && "mb-[20px] md:!mb-7.5"}`}
          as="h1"
        />
        {hasButton && (
          <motion.div variants={moveUp(0)} initial="hidden" whileInView="show" className="mb-[50px] md:mb-120 flex flex-col gap-[25px] md:flex-row md:items-end md:justify-between md:gap-50">
            {description && (
              <p className={`text-secondary tracking-[-0.02em] leading-[2.333] md:leading-[1.333333333333333] font-light text-30 ${descriptionMaxWidth}`}>
                {description}
              </p>
            )}
            <BorderButton
              text={buttonText!}
              href={buttonLink}
              px="px-[21px] 3xl:px-[35px]"
              borderColor="black"
              textColor="black"
              iconColor="primary"
              hoverBg="black"
              className="w-fit shrink-0 !gap-[10px] md:!py-[7px] md:h-[61px]"
            />
          </motion.div>
        )}
        {description && !hasButton && (
          // <SectionDescription
          //   text={description}
          //   className={`${descriptionMaxWidth} text-secondary mb-[50px] md:mb-120 tracking-[-0.02em] leading-[2.333]  md:leading-[1.333333333333333] font-light !text-30 `}
          // />
          <motion.p variants={moveUp(0)} initial="hidden" whileInView="show" className={`
           text-secondary mb-[50px] md:mb-120 tracking-[-0.02em] leading-[2.333]  md:leading-[1.333333333333333] font-light text-30 ${descriptionMaxWidth}`}>
            {description}
          </motion.p>
        )}
      </div>

      {/* {publishedDate && (
        <div className="container pt-50 3xl:pt-[65px]">
          <h4 className={`text-paragraph font-light w-fit text-19 mb-10 xl:mb-[33px] tracking-[-0.02em]`} >
            Published &nbsp;&nbsp;
            <span className="font-bold">{new Date(publishedDate).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }).replace(/\//g, '-')}</span>
          </h4>
        </div>
      )} */}
      {/* 3. Image */}
      {image && (
        <div ref={ref} className={`relative w-full ${bannerImgHeight} overflow-hidden`}>
          <Image src={image} alt={imageAlt} fill className="object-cover object-center-top lg:object-top-left" style={{ transform: `scale(${1}) translateY(${parallaxY}vh)`, }} priority />
        </div>
      )}
    </div>
  );
}
