"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionTitle from "@/app/components/common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";

type Props = {
  data: {
    title: string;
    items: { title: string; image: string; imageAlt: string; link: string }[];
  };
};

// Sector cards: a photo over a label bar with a circled arrow (825 x 378 photo and 160px bar at 1920).
// The bar is a light gradient and turns blue on hover, as on the design's second card, where the label
// and arrow also sit 15px and 30px further out.
const SectorServices = ({ data }: Props) => {
  return (
    <section className="bg-white w-full relative select-none py-140 3xl:py-200">
      <div className="container">
        <SectionTitle text={data.title} className="section-heading-90 text-secondary uppercase lg:max-w-[15em] mb-[30px] md:mb-50" />

        <div className="grid lg:grid-cols-2 gap-20 lg:gap-30">
          {data.items.map((item, index) => (
            <motion.div key={item.title} variants={moveUp(0.2 + index * 0.1)} initial="hidden" whileInView="show"
              viewport={{ once: true, amount: 0.3 }}>
              <Link href={item.link} className="group block">
                <div className="relative w-full aspect-[825/378] overflow-hidden">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>

                <div className="relative flex items-center justify-between gap-4 h-[80px] md:h-[110px] 3xl:h-[160px] px-20 md:px-30 xl:pl-[50px] xl:pr-80
                  border border-t-0 border-[#DCDCDC] bg-[linear-gradient(90deg,#EDF1FB_0%,#FFFFFF_100%)]">
                  {/* Blue hover layer, stretched over the 1px border so the edges turn blue too */}
                  <span aria-hidden className="absolute -left-px -right-px -bottom-px top-0 bg-[linear-gradient(180deg,#3B47D2_0%,#26239D_100%)]
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <h3 className="relative text-[18px] md:text-30 font-light leading-[1.333] tracking-[-0.02em] text-secondary
                    group-hover:text-white transition-all duration-500 ease-out xl:group-hover:-translate-x-[15px]">
                    {item.title}
                  </h3>

                  <span aria-hidden className="relative shrink-0 flex items-center justify-center w-[40px] h-[40px] md:w-[50px] md:h-[50px] 3xl:w-[60px] 3xl:h-[60px]
                    rounded-full border border-secondary text-primary group-hover:border-white group-hover:text-white
                    transition-all duration-500 ease-out xl:group-hover:translate-x-30">
                    <svg viewBox="0 0 18 18" fill="none" className="w-[14px] h-[14px] 3xl:w-[18px] 3xl:h-[18px]">
                      <path d="M1.055 1.057H16.944V16.944" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M16.946 1.057L1.133 16.944" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorServices;
