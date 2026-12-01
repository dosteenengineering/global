"use client"
import { useCallback, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import BorderButton from "@/app/components/common/BorderButton";
import SectionTitle from "../../../common/animations/SectionTitle";
import { moveUp } from "@/app/components/motionVariants";
import FloodBarrierSelectorModal, { FLOOD_SELECTOR_LINK } from "./FloodBarrierSelector";
interface Props {
  data: {
    title: string;
    items: {
      id: number;
      title: string;
      desc: string;
      buttonText: string;
      link?: string;
    }[];
  }
}
const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const subscribeToNothing = () => () => {};

const SpecTools = ({ data }: Props) => {
  // A card's button opens the Flood Barrier Selector in a modal unless the card has a real Button Link
  // (empty, "#" or FLOOD_SELECTOR_LINK all open it); /resource#flood-barrier-selector opens it directly.
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const isClient = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const [clicked, setClicked] = useState(false);
  const selectorOpen = clicked || hash === FLOOD_SELECTOR_LINK;

  const closeSelector = useCallback(() => {
    setClicked(false);
    if (window.location.hash === FLOOD_SELECTOR_LINK) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, []);

  return (
    <section className="py-[70px] md:py-120 md:py-140 2xl:py-200">
      <div className="container">
        <SectionTitle text={data.title} className="text-left section-heading-90 uppercase !mb-50  whitespace-pre-line !leading-[1.1] " />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-20">
          {
            data.items.map((item, index) => {
              const link = item.link?.trim();
              const opensSelector = !link || link === "#" || link === FLOOD_SELECTOR_LINK;
              return (
                <motion.div variants={moveUp(index*0.2)} initial="hidden" whileInView={"show"} viewport={{once:true}} key={item.id}>
                  <div key={item.id} className="border border-bdr-gray p-5 md:px-8 md:py-10 2xl:py-50 2xl:px-10 relative group overflow-hidden spec-card">
                    {/* <img src={item.image} alt={item.title} className="w-full h-auto object-cover" /> */}
                    <h3 className="text-30 leading-[1.333333333333333] font-light mb-2.5 md:mb-3 xl:mb-4 2xl:mb-20 group-hover:text-white transition-all ease-in-out duration-700">{item.title}</h3>
                    <p className="text-19 leading-[1.526315789473684] font-light text-paragraph mb-5 xl:mb-4 2xl:mb-30 group-hover:text-white transition-all ease-in-out duration-700">{item.desc}</p>
                    <BorderButton
                      text={item.buttonText}
                      {...(opensSelector ? { type: "button" as const, onClick: () => setClicked(true) } : { href: link || "#" })}
                      className="px-[27px] md:px-5 py-2 w-fit group-hover:text-white group-hover:border-white 2xl:px-[35px]"
                      textColor="black"
                      borderColor="black"
                      hoverBg="white"
                    />
                  </div>
                </motion.div>
              );
            })
          }
        </div>
      </div>
      {isClient && createPortal(
        <AnimatePresence>
          {selectorOpen && <FloodBarrierSelectorModal key="flood-barrier-selector" onClose={closeSelector} />}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}

export default SpecTools;
