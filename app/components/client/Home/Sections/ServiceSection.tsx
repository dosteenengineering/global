"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import PrimaryNoise from "@/app/components/common/noise/PrimaryNoise";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";
import { useInView } from "framer-motion";
import AnimatedServiceIcon from "./AnimatedServiceIcon";
import { SectionDescription } from "@/app/components/common/animations/SectionDescription";

type SvgPath = {
  d: string;
  len: number;
  delay: number;
};

type ServiceTab = {
  key: string;
  label: string;
  image: string;
  imageAlt?: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  svgPaths: SvgPath[];
};

type ServicesData = {
  title: string;
  topRightSvg: string;
  tabs: ServiceTab[];
};

export default function ServicesSection({servicesData}:{servicesData:ServicesData}) {

  // console.log(servicesData)
  const [activeTab, setActiveTab] = useState<string>(servicesData.tabs[1] ? servicesData.tabs[1].key : servicesData.tabs[0].key );
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const activeData =
    servicesData.tabs.find((tab) => tab.key === activeTab) ??
    servicesData.tabs[0];

  const [reloadKeys, setReloadKeys] = useState<Record<string, number>>({});

  const handleActivate = (key: string) => {
    if (key === activeTab) return;
    setActiveTab(key);
    setReloadKeys((prev) => ({
      ...prev,
      [key]: (prev[key] ?? 0) + 1,
    }));
  };

  return (
    <section ref={ref} className="relative w-full overflow-hidden">
      <PrimaryNoise />
      <div className="absolute top-[-32%] md:-top-85 lg:top-0 lg:top-[-300px] xl:top-[-120px]  3xl:top-0 right-[-20%] md:-right-88 lg:-right-[440px] xl:-right-[420px]  2xl:-right-[420px] 3xl:-right-[320px] w-[250px] h-[350px] md:w-[1062px] md:h-[513px] pointer-events-none">
        <Image src="/assets/icons/bg-svg/top-right-animated.svg" alt="" fill className="object-contain" />
      </div>

      <div className="relative z-10 container py-12.5 md:py-140 3xl:py-150">
        <SectionTitle text={servicesData.title} className="section-heading-90 leading-[1.11] text-white uppercase font-helvetica text-left lg:text-center 3xl:-ml-[67px]" />
        {/* ===== Desktop (lg and up) ==== */}
        <motion.div initial="hidden" whileInView="show" variants={moveUp(0.2)} viewport={{ once: true }} className="hidden lg:flex items-stretch gap-0 pt-80" >
          <div className="w-px bg-[#76A7FF] shrink-0" />
          <div className="flex flex-col justify-start">
            {servicesData.tabs.map((tab: ServiceTab, index: number) => {
              const isActive = tab.key === activeTab;
              return (
                <motion.button key={tab.key} initial="hidden" whileInView="show" variants={moveUp(index * 0.4)} viewport={{ once: true }} onClick={() => setActiveTab(tab.key)}
                  className="group flex items-center gap-9 pl-9 pr-10 xl:pr-20 2xl:pr-150 3xl:pr-[195px] text-left cursor-pointer"
                >
                  {/* Arrow — space always reserved, fills in on active */}
                  <span
                    className="mb-14 2xl:mb-[72px] w-[31px] shrink-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.span key="arrow" initial={{ width: 0 }} animate={{ width: 31 }} exit={{ width: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                         className="block overflow-hidden" style={{ width: 0 }}>
                          <Image src="/assets/icons/arrow-right.svg" alt="arrow" width={31} height={20} className="block" style={{ minWidth: 31 }} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>

                  <h3 className={`text-30 font-poppins leading-[1.33] font-[300] -tracking-[2%] transition-all duration-300 mb-14 2xl:mb-[72px] min-w-[260px] 2xl:min-w-[275px] 3xl:min-w-[285px] ${isActive ? "font-[600] text-white" : "text-white/60"} transition-all duration-300`} >
                    {tab.label}
                  </h3>
                </motion.button>
              );
            })}
          </div>

          <div className="w-px bg-[#76A7FF] shrink-0" />

          <div className="flex-1 pl-20 2xl:pl-140 3xl:pl-150 flex flex-col min-h-[400px]">
            <div className="relative w-full h-[150px] xl:h-[200px] mb-[70px] 2xl:px-3 3xl:w-fit 3xl:h-[200px]">
              {/* <Image
                key={activeData.key}
                src={activeData.image}
                alt={activeData.label}
                fill
                className="object-contain object-left"
              /> */}
              <AnimatedServiceIcon
                src={activeData.image}
                alt={activeData.imageAlt}
                trigger={`${activeTab}-${reloadKeys[activeTab] ?? 0}`}  // same ?v= idea, as a string
                className="w-full h-full"
              />
            </div>

            {/* <SectionTitle
              key={activeTab}
              text={activeData.description}
              className="text-55 text-white leading-[1.18] font-light font-poppins -tracking-[2%] max-w-[855px]"
            /> */}
            <p className="!text-40 text-white !leading-[1.2] font-light font-poppins -tracking-[2%] max-w-[855px]">
              {activeData.description}
            </p>
            {/* <SectionDescription
              key={activeTab}
              text={activeData.description}
              className="!text-40 text-white !leading-[1.2] font-light font-poppins -tracking-[2%] max-w-[855px]"
            /> */}
            <motion.div
              initial="hidden"
              whileInView="show"
              variants={moveUp(0.7)}
              viewport={{ once: true }}
              className="w-fit mt-50 xl:mb-70 3xl:mb-[71px]"
            >
              {/* <BorderButton
                text="Read More"
                iconColor="white"
                px="px-30 3xl:px-[35px]"
                hoverBg="white"
              /> */}
            </motion.div>
          </div>
        </motion.div>

        {/* ===== Mobile / Tablet ======= */}
        <div className="lg:hidden pt-[28px] md:pt-50">
          <Swiper
            spaceBetween={44}
            slidesPerView="auto"
            // onSlideChange={(swiper) =>
            //   setActiveTab(servicesData.tabs[swiper.activeIndex].key)
            // }
            onSlideChange={(swiper) => handleActivate(servicesData.tabs[swiper.activeIndex].key)}
          >
            {servicesData.tabs.map((tab: ServiceTab, index: number) => {
              const isActive = tab.key === activeTab;
              return (
                <SwiperSlide key={tab.key} className="!w-fit">
                  <motion.button
                    initial="hidden"
                    animate={isInView ? "show" : "hidden"}
                    variants={moveUp(index * 0.15)}
                    // onClick={() => setActiveTab(tab.key)}
                    onClick={() => handleActivate(tab.key)}
                    className="w-full text-left pb-[10px]"
                  >
                    <h3
                      className={`text-30 transition-all duration-300 pb-[10px]  ${isActive ? "font-semibold text-white border-b-1 border-white" : "text-white font-light"}`}
                    >
                      {tab.label}
                    </h3>
                  </motion.button>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <div className="h-[1px] bg-[#76A7FF] mb-[30px] md:mb-6 md:mb-14 relative bottom-[1px]" />
          <div>
            <div className="relative w-auto h-[120px] sm:h-[180px] mb-30 md:mb-12">
        
           
              <AnimatedServiceIcon
                src={activeData.image}
                alt={activeData.imageAlt}
                trigger={`${activeTab}-${reloadKeys[activeTab] ?? 0}`}  // same ?v= idea, as a string
                className="w-full h-full"
              />
            </div>

            <SectionTitle
              key={activeTab}
              text={activeData.description}
              className="text-[24px] lg:text-55 text-white leading-[1.18] font-light font-poppins -tracking-[2%] max-w-[680px] lg:max-w-[855px]"
            />

            <motion.div
              initial="hidden"
              whileInView="show"
              variants={moveUp(0.6)}
              viewport={{ once: true }}
              className="w-fit mt-20 md:mt-12"
            >
              {/* <BorderButton text="Read More" iconColor="white" hoverBg="white" px="px-[23px] lg:px-[35px]" /> */}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
