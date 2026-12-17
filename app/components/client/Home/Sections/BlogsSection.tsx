"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

// import { BlogPost } from "../data";
import NavButton from "@/app/components/common/NavigationButton";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import { useGetContainerSpacing } from "@/app/hooks/useGetContainerSpacing";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { motion } from "framer-motion";
import { moveRight, moveUp } from "@/app/components/motionVariants";
import { blogs } from "../../Blog/data";

type BlogPost = {
  key: string;
  title: string;
  category: string;
  date: string;
  image: string;
  imageAlt?: string;
  href: string;
};

type BlogsData = {
  title: string;
  posts: BlogPost[];
};

const SLIDE_GAP = 80;

export default function BlogsSection({blogsData}:{blogsData:BlogsData}) {
// console.log(`blogs`,blogs)
  
  // ── Desktop swiper ──
  const swiperRef = useRef<SwiperType | null>(null);
  const slideRef = useRef<HTMLDivElement | null>(null);
  const [swiperHeight, setSwiperHeight] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftInset = useGetContainerSpacing(containerRef);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 520);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ── Mobile swiper ──
  const mobileSwiperRef = useRef<SwiperType | null>(null);

  const handleSwiper = useCallback((s: SwiperType) => {
    swiperRef.current = s;
  }, []);
  const slidePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const slideNext = useCallback(() => {
    // console.log("active", swiperRef.current?.activeIndex);
    // console.log("real", swiperRef.current?.realIndex);
    // console.log("isEnd", swiperRef.current?.isEnd);
    swiperRef.current?.slideNext();
    // console.log(swiperRef.current);
  }, []);

  const mobileSlidePrev = useCallback(
    () => mobileSwiperRef.current?.slidePrev(),
    [],
  );
  const mobileSlideNext = useCallback(
    () => mobileSwiperRef.current?.slideNext(),
    [],
  );

  useEffect(() => {
    if (!slideRef.current) return;
    const measure = () => {
      if (slideRef.current)
        setSwiperHeight(slideRef.current.offsetHeight * 2 + SLIDE_GAP);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section className="w-full relative overflow-hidden">
      <SecondaryNoise />

      {/* ═══════════════════════════════════════════════════════
          DESKTOP LAYOUT
      ════════════════════════════════════════════════════════ */}
      <div className="hidden lg:block relative container py-140 3xl:py-150">
        <div className="grid grid-cols-[auto_1fr]">
          {/* Row 1 */}
          <div />

          {/* Row 1 */}
          <SectionTitle
            title={blogsData.title}
            className="text-secondary section-heading-90 mb-70 xl:mb-80 3xl:mb-[70px] "
          />

          {/* Row 2 */}
       
      
            <div className={`flex flex-col gap-[15px] items-start px-90 3xl:px-[112px] ${blogsData.posts.length > 2 ? '' : 'opacity-0'}`}>
            <motion.div
              variants={moveRight(0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <NavButton
                onClick={slidePrev}
                direction="up"
                disabled={false}
                ariaLabel="Previous blog"
                disableMode="dark"
              />
            </motion.div>
            <motion.div
              variants={moveRight(0.35)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <NavButton
                onClick={slideNext}
                direction="down"
                disabled={false}
                ariaLabel="Next blog"
                disableMode="dark"
              />
              
            </motion.div>
          </div>
      
          {/* Row 2 */}
          <motion.div
            variants={moveUp(0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="overflow-hidden"
            style={{ height: swiperHeight || "auto" }}
          >
            <Swiper
              direction="vertical"
              loop={true}
              modules={[Autoplay]}
              onSwiper={handleSwiper}
              slidesPerView="auto"
              spaceBetween={SLIDE_GAP}
              speed={700}
              allowTouchMove={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              style={{ height: "100%" }}
            >
              {blogsData.posts.map((post: BlogPost, i: number) => (
                <SwiperSlide key={post.key} style={{ height: "auto" }}>
                  {/* Divider line sits in the gap above this slide (hidden on first) */}
                  <div
                    className="absolute left-0 right-0 border-t border-[#c2c2c2] group"
                    style={{ top: -(SLIDE_GAP / 2) }}
                  />
                  <Link
                    ref={
                      i === 0
                        ? (slideRef as React.Ref<HTMLAnchorElement>)
                        : undefined
                    }
                    href={post.href}
                    className="flex flex-row items-stretch gap-[62px] group"
                  >
                    {/* Image — no padding, aligns flush to top */}
                    <div className="flex-shrink-0 relative w-[350px] h-[220px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.imageAlt?.trim() || post.title}
                        fill
                        className="object-cover group-hover:scale-[1.06] transition-transform duration-450"
                      />
                    </div>

                    {/* Text content */}
                    <div className="flex-1 flex flex-col justify-between py-5">
                      <p className="text-30 text-secondary font-light font-poppins -tracking-[2%] leading-[1.33] max-w-[537px] group-hover:text-secondary transition-colors duration-300">
                        {post.title}
                      </p>
                      <div className="flex items-center justify-between gap-5 text-paragraph font-poppins font-light text-19 leading-[1.52] max-w-[537px]">
                        <span>{post.category}</span>
                        <span>{post.date}</span>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0 self-start w-[60px] h-[50px] pt-2">
                      <Image
                        src="/assets/icons/arrowblue.svg"
                        alt="arrow"
                        width={49}
                        height={49}
                        className="w-[28px] h-[28px] 3xl:w-auto 3xl:h-auto group-hover:rotate-45 transition-all duration-300 shrink-0"
                      />
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          MOBILE LAYOUT
      ════════════════════════════════════════════════════════ */}
      <div className="lg:hidden relative py-12.5 md:py-140">
        <div
          ref={containerRef}
          className="container flex items-center justify-between mb-[30px] md:mb-12"
        >
          <span className="text-secondary section-heading-90 w-full" aria-hidden="true">
            {blogsData.title}
          </span>
          {/* Nav buttons — left aligned */}
          <div className="flex items-center gap-[10px]">
            <NavButton
              onClick={mobileSlidePrev}
              direction="left"
              disabled={false}
              ariaLabel="Previous blog"
              disableMode="dark"
            />
            <NavButton
              onClick={mobileSlideNext}
              direction="right"
              disabled={false}
              ariaLabel="Next blog"
              disableMode="dark"
            />
          </div>
        </div>

        {/* Horizontal swiper */}
        <div className="container">
          <Swiper
            loop={true}
            modules={[Autoplay]}
            onSwiper={(s) => {
              mobileSwiperRef.current = s;
            }}
            slidesPerView={1}
            breakpoints={{
              500: { slidesPerView: 1.4 },
              680: { slidesPerView: 1.75 },
            }}
            spaceBetween={16}
            speed={600}
            allowTouchMove={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            className="w-full"
          >
            {blogsData.posts.map((post: BlogPost) => (
              <SwiperSlide key={post.key}>
                <Link href={post.href} className="block group">
                  {/* Image with arrow inside top-right */}
                  <div className="relative w-full h-[220px] overflow-hidden mb-3">
                    <Image
                      src={post.image}
                      alt={post.imageAlt?.trim() || post.title}
                      fill
                      className="object-cover"
                    />
                    {/* Arrow — top-right inside image */}
                    <div className="absolute top-4 right-4 z-10">
                      <Image
                        src="/assets/icons/button-arrow-top-right.svg"
                        alt="arrow"
                        width={28}
                        height={28}
                        className="w-[28px] h-[28px] group-hover:rotate-45 transition-all duration-300"
                      />
                    </div>
                  </div>
                  {/* Title */}
                  <p className="text-30 text-secondary font-[300] font-poppins -tracking-[2%] leading-[1.33] mb-[10px] sm:mb-20">
                    {post.title}
                  </p>
                  {/* Category left, date right */}
                  <div className="flex items-center justify-between gap-4 text-paragraph font-poppins font-[300] text-19 leading-[1.52]">
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <div className="w-full h-px mt-[10px] bg-[#c2c2c2]" />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
