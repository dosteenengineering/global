"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import BorderButton from "@/app/components/common/BorderButton";
import { motion } from "framer-motion";
import { moveUp } from "@/app/components/motionVariants";

// type DownloadItem = (typeof downloadData.sections)[0];

interface DownloadItem {
  id: number;
  title: string;
  division: string;
  section: string;
  icon: string;
  iconAlt?: string;
  link: string;
}

interface DownloadData {
  sectionTitle: string;
  sections: DownloadItem[];
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

interface CellProps {
  item: DownloadItem;
  isTopRow: boolean;
  isFirstSlide: boolean;
  fixedHeight?: number;
  onRef: (el: HTMLDivElement | null) => void;
  delay?: number;
}

function Cell({ item, isTopRow, isFirstSlide, fixedHeight, onRef, delay = 0 }: CellProps) {
  return (
    <motion.div variants={moveUp(delay)} initial="hidden" whileInView={"show"} viewport={{once:true}} ref={onRef}
    style={fixedHeight != null ? { height: fixedHeight } : undefined}

      className={[ "group flex flex-col lg:p-6 transition-colors duration-300  hover:bg-[#F3F5FB] 2xl:p-50 2xl:pr-30", "lg:border-r lg:border-b border-[#c2c2c2]",
        isTopRow ? "lg:border-t border-[#c2c2c2]" : "",
        isFirstSlide ? "lg:border-l border-[#c2c2c2]" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mb-50">
        {/* Decorative unless the admin gave the icon alt text */}
        <Image src={item.icon} alt={item.iconAlt?.trim() || "icon"} aria-hidden={item.iconAlt?.trim() ? undefined : true} width={100} height={100}
          className="h-10 w-10 object-contain transition-all duration-300 group-hover:scale-110 2xl:h-12 2xl:w-12 3xl:h-15 3xl:w-15"
          onError={(event) => {
            event.currentTarget.src = "/assets/icons/circle-check.svg";
          }}
        />
      </div>

      <div>
        <h3 className="mb-5 text-30 font-light leading-[1.333] -tracking-[0.02em] text-secondary">
          {item.title}
        </h3>
        <p className=" text-19 text-paragraph leading-[1.526315789473684] mb-1">
          <span className="font-semibold">Division: </span><span className="">{item.division}</span>
        </p>
        <p className="text-paragraph text-description   ">
          <span className="font-semibold">Section: </span><span className="">{item.section}</span>
        </p>
      </div>

      <div className="mt-30 flex items-center justify-between gap-4">
        {/* CTA Button */}
        <BorderButton text="Download Specification" href={item.link} px="px-[21px] 3xl:px-9" borderColor="black" textColor="black" iconColor="primary" hoverBg="black" className="w-fit" />
      </div>
    </motion.div>
  );
}

export default function DownloadSection({downloadData}:{downloadData:DownloadData}) {
  const pairs = chunk(downloadData.sections, 2) as [
    DownloadItem,
    DownloadItem | undefined,
  ][];

  const [rowHeights, setRowHeights] = useState<[number, number] | null>(null);

  const topRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bottomRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    function measure() {
      [...topRefs.current, ...bottomRefs.current].forEach((el) => {
        if (el) el.style.height = "";
      });

      let maxTop = 0;
      let maxBottom = 0;

      topRefs.current.forEach((el) => {
        if (!el) return;
        const h = el.getBoundingClientRect().height;
        if (h > maxTop) maxTop = h;
      });

      bottomRefs.current.forEach((el) => {
        if (!el) return;
        const h = el.getBoundingClientRect().height;
        if (h > maxBottom) maxBottom = h;
      });

      if (maxTop > 0) setRowHeights([maxTop, maxBottom]);
    }

    const t = setTimeout(measure, 150);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="relative w-full bg-white">
      <SecondaryNoise />
      <div className="container relative z-10 py-[50px] md:py-50 xl:py-140 3xl:py-150">
        <SectionTitle text={downloadData.sectionTitle} className="section-heading-90 mb-50 text-secondary uppercase" />
        <div className="w-full">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            watchOverflow={true}
            breakpoints={{
              640: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
            className="download-section-swiper !overflow-hidden !px-[1px]  [&_.swiper-pagination-bullet-active]:!bg-primary [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!bg-primary/40 [&_.swiper-pagination-bullet]:!opacity-100"
          >
            {pairs.map((pair, idx) => {
              const [top, bottom] = pair;
              return (
                <SwiperSlide key={top.id} className="!h-auto">
                  <div className="flex flex-col">
                    {top && (
                      <Cell
                        item={top}
                        isTopRow={true}
                        isFirstSlide={idx === 0}
                        fixedHeight={rowHeights?.[0]}
                        onRef={(el) => {
                          topRefs.current[idx] = el;
                        }}
                        delay={idx * 0.1}
                      />
                    )}
                    {bottom && (
                      <Cell
                        item={bottom}
                        isTopRow={false}
                        isFirstSlide={idx === 0}
                        fixedHeight={rowHeights?.[1]}
                        onRef={(el) => {
                          bottomRefs.current[idx] = el;
                        }}
                        delay={idx * 0.1}
                      />
                    )}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
        
      </div>
    </section>
  );
}
