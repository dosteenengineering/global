"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import type { Project, ProjectItemProps } from "../data";

import "swiper/css";
import "swiper/css/effect-fade";
import NavButton from "@/app/components/common/NavigationButton";
import { motion } from "framer-motion";
import { moveUp } from "@/app/components/motionVariants";
import { toMediaUrl } from "@/lib/mediaUrl";

export default function ProjectImageSlider({ project }: { project: ProjectItemProps }) {

  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <motion.div variants={moveUp(0.2+0.2)} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative w-full h-[323px] md:h-[400px] lg:h-[600px] 3xl:h-[740px]">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={project.images.length > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="w-full h-full"
      >
        {project.images.map((src, i) => (
          <SwiperSlide key={i}>
            <img
              src={toMediaUrl(src)}
              alt={project.imageAlts?.[i]?.trim() || (i === 0 ? project.firstSection.title : `${project.firstSection.title} image ${i + 1}`)}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {project.images.length > 1 && (
        <div className="absolute top-1/2 -translate-y-1/2 z-20 flex w-full justify-between px-30">
          <NavButton
            borderColor="border-white/20"
            bgColor="bg-white/50"
            hoverBgColor="bg-primary"
            direction="left"
            onClick={() => swiperRef.current?.slidePrev()}
          />
          <NavButton
            borderColor="border-white/20"
            bgColor="bg-white/50"
            hoverBgColor="bg-primary"
            direction="right"
            onClick={() => swiperRef.current?.slideNext()}
          />
        </div>
      )}
    </motion.div>
  );
}
