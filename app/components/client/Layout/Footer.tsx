"use client";

import Image from "next/image";
import Link from "next/link";
import { footerData } from "./data";
import FooterCallBackForm from "../../layout/FooterCallBackForm";
import SecondaryNoise from "../../common/noise/SecondaryNoise";
import ContainerAnchor from "../../layout/ContainerAnchor";
import { useGetContainerSpacing } from "@/app/hooks/useGetContainerSpacing";
import { useRef, useState, useLayoutEffect, useEffect } from "react";
import FooterNoise from "../../common/noise/FooterNoise";
import BorderButton from "../../common/BorderButton";
import { moveUp } from "../../motionVariants";
import { motion } from "framer-motion";
// import ReCAPTCHA from "react-google-recaptcha";

import dynamic from "next/dynamic";

import type ReCAPTCHA from "react-google-recaptcha";
import type { ComponentType } from "react";
import type { ReCAPTCHAProps } from "react-google-recaptcha";

const ReCAPTCHAComponent = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
}) as ComponentType<ReCAPTCHAProps & { ref?: React.Ref<ReCAPTCHA> }>;

type FooterProps = {
  solutionsRaw: any;
};

const SocialIcon = ({
  name,
  href,
  icon,
}: {
  name: string;
  href: string;
  icon: string;
}) => {
  const icons: Record<string, React.ReactNode> = {
    instagram: (
      <Image
        src={icon}
        alt={name}
        width={20}
        height={20}
        className="object-contain w-5 h-5 xl:w-[20px]  xl:h-[20px] group-hover:invert group-hover:brightness-0 transition-colors duration-300 pointer-events-none"
      />
    ),
    facebook: (
      <Image
        src={icon}
        alt={name}
        width={11}
        height={20}
        className="object-contain w-5 h-5 xl:w-[11px]  xl:h-[20px] group-hover:invert group-hover:brightness-0 transition-colors duration-300 pointer-events-none"
      />
    ),
    linkedin: (
      <Image
        src={icon}
        alt={name}
        width={18}
        height={17}
        className="object-contain w-5 h-5 xl:w-[18px]  xl:h-[17px] group-hover:invert group-hover:brightness-0 transition-colors duration-300 pointer-events-none"
      />
    ),
    youtube: (
      <Image
        src={icon}
        alt={name}
        width={21}
        height={15}
        className="object-contain w-5 h-5 xl:w-[23px]  xl:h-[16px] group-hover:invert group-hover:brightness-0 transition-colors duration-300 pointer-events-none"
      />
    ),
  };

  return (
    <Link
      target="_blank"
      href={href}
      className="w-[40px] h-[40px] 2xl:w-[42px] 2xl:h-[42px] rounded-full border border-[#C2C2C2] flex items-center justify-center group hover:bg-primary transition-colors duration-300"
      aria-label={name}
    >
      {icons[name]}
    </Link>
  );
};

/* ── Mobile accordion item ── */
const AccordionItem = ({
  title,
  links,
  isOpen,
  onToggle,
}: {
  title: string;
  links: { label: string; href: string }[];
  isOpen: boolean;
  onToggle: () => void;
}) => {
  const innerRef = useRef<HTMLUListElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (innerRef.current) {
      setHeight(innerRef.current.scrollHeight);
    }
  }, [links]);

  return (
    <div className="border-b border-[#C2C2C2]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-[15px] font-medium font-poppins -tracking-[2%] text-secondary leading-[1.52]"
      >
        <span className="text-left text-[14px]">{title}</span>
        <span
          className="text-12 leading-none"
          style={{
            display: "inline-block",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform 400ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          +
        </span>
      </button>

      <div
        style={{
          height: isOpen ? height : 0,
          overflow: "hidden",
          transition: "height 400ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <ul ref={innerRef} className="pb-[14px] flex flex-col gap-[2px]">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-[12px] md:text-[17px] text-paragraph font-[300] font-poppins leading-[2.53] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ── Mobile callback popup ── */
const CallbackPopup = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[998] bg-black/50 transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-x-0 bottom-0 z-[999] rounded-t-[24px] overflow-hidden"
        style={{
          transform: open ? "translateY(0)" : "translateY(100%)",
          transition: "transform 420ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="relative overflow-hidden">
          <SecondaryNoise />
          <div className="relative z-10 px-6 pt-6 pb-40">
            <div className="flex items-center justify-between mb-6">
              <motion.p
                variants={moveUp(0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.1, once: true }}
                className="text-[22px] lg:text-30 font-medium font-poppins text-secondary leading-[1.2]"
              >
                Get a Call Back
              </motion.p>
              <motion.button
                variants={moveUp(0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.1, once: true }}
                onClick={onClose}
                aria-label="Close"
                className="w-[36px] h-[36px] rounded-full border border-[#C2C2C2] flex items-center justify-center text-secondary text-[20px] leading-none hover:bg-primary hover:text-white hover:border-primary transition-colors duration-300"
              >
                ×
              </motion.button>
            </div>
            <div className="overflow-y-auto max-h-[70vh]">
              <FooterCallBackForm hideTitle />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Footer = ({ solutionsRaw }: FooterProps) => {
  
  const { contact, socials, certifications, bottomLinks } = footerData;
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPadding = useGetContainerSpacing(containerRef);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const industries: any[] = solutionsRaw?.thirdSection?.items ?? [];

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState("");
  const [recaptchaNeeded, setRecaptchaNeeded] = useState(false);

  // const handleNewsletterSubmit = async () => {
  //   const trimmed = newsletterEmail.trim();
  //   if (!trimmed) return;

  //   setNewsletterStatus("loading");
  //   setNewsletterMessage("");

  //   try {
  //     const res = await fetch("/api/admin/newsletter", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ email: trimmed }),
  //     });
  //     const data = await res.json();

  //     if (data.success) {
  //       setNewsletterStatus("success");
  //       setNewsletterMessage(data.message);
  //       setNewsletterEmail("");
  //     } else {
  //       setNewsletterStatus("error");
  //       setNewsletterMessage(data.message);
  //     }
  //   } catch {
  //     setNewsletterStatus("error");
  //     setNewsletterMessage("Something went wrong. Please try again.");
  //   }
  // };


  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const handleNewsletterSubmit = async () => {
  const trimmed = newsletterEmail.trim();

  if (!trimmed) {
    setNewsletterStatus("error");
    setNewsletterMessage("Please enter your email address.");
    return;
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    setNewsletterStatus("error");
    setNewsletterMessage("Please enter a valid email address.");
    return;
  }

  const captchaValue = await recaptchaRef?.current?.executeAsync();

  // console.log(captchaValue)
  recaptchaRef?.current?.reset();
  if (!captchaValue) {
    setCaptchaError("Please verify yourself to continue");
    return;
  }
  setCaptchaError("");

  setNewsletterStatus("loading");
  setNewsletterMessage("");

  try {
    const res = await fetch("/api/admin/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: trimmed, captchaValue }),
    });

    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error("Invalid server response");
    }

    if (res.ok && data.success) {
      setNewsletterStatus("success");
      setNewsletterMessage(data.message ?? "Subscribed successfully!");
      setNewsletterEmail("");
    } else {
      setNewsletterStatus("error");
      setNewsletterMessage(data.message ?? "Subscription failed. Please try again.");
    }
  } catch {
    setNewsletterStatus("error");
    setNewsletterMessage("Something went wrong. Please try again.");
  }
};

  // const residentialCol = {
  //   title: "Residential Developments",
  //   links: (
  //     industries.find((i: any) => i.slug === "residential-developments")
  //       ?.systemSection?.items ?? []
  //   ).map((s: any) => ({
  //     label: s.firstSection?.shortTitle || s.firstSection?.title || "",
  //     href: `/solutions/residential-developments/${s.slug}`,
  //   })),
  // };

  // const commercialCol = {
  //   title: "Commercial Buildings",
  //   links: (
  //     industries.find((i: any) => i.slug === "commercial-buildings")
  //       ?.systemSection?.items ?? []
  //   ).map((s: any) => ({
  //     label: s.firstSection?.shortTitle || s.firstSection?.title || "",
  //     href: `/solutions/commercial-buildings/${s.slug}`,
  //   })),
  // };
  // const industrialCol = {
  //   title: "Industrial Facilities",
  //   links: (
  //     industries.find((i: any) => i.slug === "industrial-facilities")
  //       ?.systemSection?.items ?? []
  //   ).map((s: any) => ({
  //     label: s.firstSection?.shortTitle || s.firstSection?.title || "",
  //     href: `/solutions/industrial-facilities/${s.slug}`,
  //   })),
  // };

  // const governmentCol = {
  //   title: "Government Facilities",
  //   links: (
  //     industries.find((i: any) => i.slug === "government-facilities")
  //       ?.systemSection?.items ?? []
  //   ).map((s: any) => ({
  //     label: s.firstSection?.shortTitle || s.firstSection?.title || "",
  //     href: `/solutions/industrial-facilities/${s.slug}`,
  //   })),
  // };

  const EXCLUDED_SLUGS = ["government"];

  const industryCols = industries
    .filter((i: any) => !EXCLUDED_SLUGS.includes(i.slug))
    .map((industry: any) => ({
      title: industry.homeTitle, // adjust to whatever field holds the display label — see note below
      links: (industry.systemSection?.items ?? []).map((s: any) => ({
        label: s.firstSection?.shortTitle || s.firstSection?.title || "",
        href: `/solutions/${s.slug}`,
      })),
    }));

  const navColumns = [
    footerData.navColumns[0],
    ...industryCols,
    footerData.doorhanColumn,
    // residentialCol,
    // commercialCol,
    // industrialCol,
    // governmentCol,
  ];

  // Columns that get merged into one stacked column on lg→2xl
  const MERGED = ["Quick Links", "Services"];

  const mergedCols = MERGED.map((t) =>
    navColumns.find((c) => c.title === t),
  ).filter(Boolean) as typeof navColumns;
  const otherCols = navColumns.filter((c) => !MERGED.includes(c.title));

  return (
    <footer className="relative overflow-hidden">
      <ContainerAnchor ref={containerRef} />
      <SecondaryNoise />

      {/* ═══════════════════════════════════════════════════════
          DESKTOP LAYOUT
      ════════════════════════════════════════════════════════ */}
      {/* <div className="hidden min-[1110px]:flex relative pt-140 3xl:pt-[143px]"> */}
      <div className="hidden min-[1110px]:flex relative pt-100 3xl:pt-[143px]">
        {/* ── LEFT COLUMN ── */}
        <div className="flex lg:flex-col flex-1 justify-between border-r border-[#C2C2C2]">
          <motion.div
            variants={moveUp(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            style={{ paddingLeft: leftPadding }}
            className="flex flex-col"
          >
            {/* ── Top strip ── */}
            {/* lg → 2xl */}
            <div className="2xl:hidden pb-40 pr-30">
              {/* Row 1 — logo left, socials right */}
              <motion.div
                variants={moveUp(0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.1, once: true }}
                className="flex items-center justify-between  mb-30"
              >
                <div className="shrink-0 w-[222px] h-[55px]">
                  <Image
                    src={footerData.logo.src}
                    alt={footerData.logo.alt}
                    width={222}
                    height={55}
                    className="object-contain pointer-events-none"
                  />
                </div>
                <div className="flex items-center gap-[6px]">
                  {socials.map((s) => (
                    <SocialIcon
                      key={s.name}
                      name={s.name}
                      href={s.href}
                      icon={s.icon}
                    />
                  ))}
                </div>
              </motion.div>
              {/* Row 2 — email + phone at left */}
              <motion.div
                variants={moveUp(0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.1, once: true }}
                className="flex items-center flex-wrap gap-5 text-19 leading-[2.1] font-medium font-poppins -tracking-[2%]"
              >
                <Link
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 group"
                >
                  <Image
                    src="/assets/icons/footer/social/mail.svg"
                    alt="Mail"
                    width={35}
                    height={28}
                    className="shrink-0 pointer-events-none group-hover:brightness-0"
                  />
                  <span className="group-hover:text-primary">{contact.email}</span>
                </Link>
                <Link
                  href={`mailto:${contact.email2}`}
                  className="flex items-center gap-3 group"
                >
                  <Image
                    src="/assets/icons/footer/social/mail.svg"
                    alt="Mail"
                    width={35}
                    height={28}
                    className="shrink-0 pointer-events-none group-hover:brightness-0"
                  />
                  <span className="group-hover:text-primary">{contact.email2}</span>
                </Link>
                <div className="w-[1px] h-[28px] bg-black/35"></div>
                <Link
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 group"
                >
                  <Image
                    src="/assets/icons/footer/social/phone.svg"
                    alt="Phone"
                    width={36}
                    height={35}
                    className="shrink-0 pointer-events-none group-hover:brightness-0"
                  />
                  <span className="group-hover:text-primary">{contact.phone}</span>
                </Link>
                <Link
                  href={`tel:${contact.phone2.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 group"
                >
                  <Image
                    src="/assets/icons/footer/social/phone.svg"
                    alt="Phone"
                    width={36}
                    height={35}
                    className="shrink-0 pointer-events-none group-hover:brightness-0"
                  />
                  <span className="group-hover:text-primary">{contact.phone2}</span>
                </Link>
              </motion.div>
            </div>

            {/* 2xl+ — original single row */}
            <div className="hidden 2xl:flex items-start justify-between pb-40 3xl:pb-[62px] 2xl:pr-20 3xl:pr-[57px] gap-x-2 lg:gap-x-4">
              <motion.div
                variants={moveUp(0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.1, once: true }}
                className="shrink-0 w-[222px] h-[55px]"
              >
                <Image
                  src={footerData.logo.src}
                  alt={footerData.logo.alt}
                  width={222}
                  height={55}
                  className="object-contain pointer-events-none"
                />
              </motion.div>
              <div className="flex flex-wrap gap-15 3xl:gap-[80px]">
                <motion.div
                  variants={moveUp(0.3)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ amount: 0.1, once: true }}
                  className="flex flex-col 2xl:w-[280px] 3xl:w-[312px] text-19 leading-[2.1] font-medium font-poppins -tracking-[2%]"
                >
                  <Link
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-3 3xl:gap-4  3xl:pb-0 group"
                  >
                    <Image
                      src="/assets/icons/footer/social/mail.svg"
                      alt="Mail"
                      width={35}
                      height={28}
                      className="shrink-0 pointer-events-none group-hover:brightness-0"
                    />
                    <span className="group-hover:text-primary">{contact.email}</span>
                  </Link>
                  <Link
                    href={`mailto:${contact.email2}`}
                    className="flex items-center gap-3 3xl:gap-4 border-b pb-3 3xl:pb-[14px] border-black/35 group"
                  >
                    <Image
                      src="/assets/icons/footer/social/mail.svg"
                      alt="Mail"
                      width={35}
                      height={28}
                      className="shrink-0 pointer-events-none group-hover:brightness-0 opacity-0"
                    />
                    <span className="group-hover:text-primary">{contact.email2}</span>
                  </Link>
                  <Link
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-4 pt-4 3xl:pt-[18px] group"
                  >
                    <Image
                      src="/assets/icons/footer/social/phone.svg"
                      alt="Phone"
                      width={36}
                      height={35}
                      className="shrink-0 pointer-events-none group-hover:brightness-0"
                    />
                    <span className="group-hover:text-primary">{contact.phone}</span>
                  </Link>
                  <Link
                    href={`tel:${contact.phone2.replace(/\s/g, "")}`}
                    className="flex items-center gap-4  group"
                  >
                    <Image
                      src="/assets/icons/footer/social/phone.svg"
                      alt="Phone"
                      width={36}
                      height={35}
                      className="shrink-0 pointer-events-none group-hover:brightness-0 opacity-0"
                    />
                    <span className="group-hover:text-primary">{contact.phone2}</span>
                  </Link>
                </motion.div>
                <motion.div
                  variants={moveUp(0.4)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ amount: 0.1, once: true }}
                  className="flex items-start gap-[6.39px] shrink-0"
                >
                  {socials.map((s) => (
                    <SocialIcon
                      key={s.name}
                      name={s.name}
                      href={s.href}
                      icon={s.icon}
                    />
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Divider */}
            <motion.div
              variants={moveUp(0.4)}
              initial="hidden"
              whileInView="show"
              viewport={{ amount: 0.1, once: true }}
              className="border-t border-[#C2C2C2]"
            />

            {/* Nav columns */}
            <div className="pt-40 3xl:pt-60 pb-50 3xl:pb-70 font-poppins -tracking-[2%] 2xl:pr-40 3xl:pr-[57px] relative overflow-hidden">
              {/* <div className="flex gap-70 3xl:gap-80"> */}
              <div className="flex gap-x-60 gap-y-50 xl:gap-x-6 3xl:gap-x-50 xl:gap-y-50 flex-wrap">
                {/* ── lg → 2xl: merged column (Services + Quick Links stacked) ── */}
                {/* <div className="flex-shrink-0 flex flex-col gap-8 3xl:hidden ">
                  {mergedCols.map((col, i) => (
                    <motion.div
                      variants={moveUp(i * 0.2)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ amount: 0.1, once: true }}
                      key={col.title}
                    >
                      <h3 className="text-19 font-medium text-secondary mb-5 leading-[1.52] max-w-[210px] 2xl:max-w-none">
                        {col.title}
                      </h3>
                      <ul>
                        {col.links.map(
                          (
                            link: { href: string; label: string },
                            j: number,
                          ) => (
                            <motion.li
                              variants={moveUp(j * 0.11)}
                              initial="hidden"
                              whileInView="show"
                              viewport={{ amount: 0.1, once: true }}
                              key={link.label}
                            >
                              <Link
                                href={link.href}
                                className="text-15 text-paragraph font-[300] leading-[2.13] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
                              >
                                {link.label}
                              </Link>
                            </motion.li>
                          ),
                        )}
                      </ul>
                    </motion.div>
                  ))}
                </div> */}
                {/* ── lg → 2xl: remaining columns separately ── */}
                {otherCols.map((col, i) => (
                  <motion.div
                    variants={moveUp(i * 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ amount: 0.1, once: true }}
                    key={col.title}
                    className=" 3xl:hidden"
                  >
                    <p className="text-19 font-medium text-secondary mb-3 3xl:mb-5 leading-[1.52] max-w-[210px] xl:max-w-none 2xl:max-w-none">
                      {col.title}
                    </p>
                    <ul>
                      {col.links.map(
                        (link: { href: string; label: string }, j: number) => (
                          <motion.li
                            variants={moveUp(j * 0.11)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ amount: 0.1, once: true }}
                            key={link.label}
                          >
                            <Link
                              href={link.href}
                              className="text-15 text-paragraph font-light leading-[2.13] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
                            >
                              {link.label}
                            </Link>
                          </motion.li>
                        ),
                      )}
                    </ul>
                  </motion.div>
                ))}
                {/* ── 3xl+: all columns separate (original) ── */}
                {/* {navColumns.map((col, i) => ( */}
                {navColumns
                  .filter((col) => col.title !== "Quick Links")
                  .map((col, i) => (
                    <motion.div
                      variants={moveUp(i * 0.2)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ amount: 0.1, once: true }}
                      key={`xl-${col.title}`}
                      className="hidden 3xl:block"
                    >
                      <p className="text-19 font-medium text-secondary mb-5 leading-[1.52]">
                        {col.title}
                      </p>
                      <ul>
                        {col.links.map((link: any, j: number) => (
                          <motion.li
                            variants={moveUp(j * 0.11)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ amount: 0.1, once: true }}
                            key={link.label}
                          >
                            <Link
                              href={link.href}
                              className="text-15 text-paragraph font-[300] leading-[2.13] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
                            >
                              {link.label}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                {/* <div className="hidden 3xl:block absolute bottom-50 3xl:bottom-70 pb-[10px] left-0">
                  <div className="flex items-center justify-center xl:justify-start gap-20">
                    {certifications.map((cert, index) => (
                      <motion.div
                        variants={moveUp(index * 0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ amount: 0.1, once: true }}
                        key={cert.alt}
                        className={`relative h-[50px] 3xl:h-[73px] shrink-0 ${
                          index === certifications.length - 1
                            ? "w-[70px] 2xl:w-[112px]"
                            : "w-[50px] 2xl:w-[73px]"
                        }`}
                      >
                        <Image
                          src={cert.src}
                          alt={cert.alt}
                          fill
                          className="object-contain object-center pointer-events-none"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div> */}
              </div>
            </div>
            <div className="3xl:mt-40 mb-10  3xl:mb-[78.31px]">
              <div className="flex items-center justify-start gap-20">
                {certifications.map((cert, index) => (
                  <motion.div
                    variants={moveUp(index * 0.1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ amount: 0.1, once: true }}
                    key={cert.alt}
                    className={`relative h-[50px] 2xl:h-[68px] shrink-0 ${index === certifications.length - 1
                      ? "w-[70px] 2xl:w-[104px]"
                      : "w-[50px] 2xl:w-[68px]"
                      }`}
                  >
                    <Image
                      src={cert.src}
                      alt={cert.alt}
                      fill
                      className="object-contain object-center pointer-events-none"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── BOTTOM BAR ── */}
          <div style={{ paddingLeft: leftPadding }} className="relative pr-50 3xl:pr-[57px]"
          >
            <FooterNoise />
            <div className="relative flex flex-wrap gap-x-[30px] items-center justify-between py-[14px] -tracking-[2%]">
              <div className="flex flex-wrap items-center gap-6 2xl:gap-[30px]">
                {bottomLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    className="text-15 font-light font-poppins text-paragraph leading-[1.66] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <p className="text-15 font-light font-poppins text-paragraph leading-[1.66]">
                ©{new Date().getFullYear()} Dosteen. All Rights Reserved
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <motion.div
          variants={moveUp(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.1, once: true }}
          className="flex flex-col justify-between max-2xl:max-w-[450px]"
        >
          <div
            style={{ paddingRight: leftPadding }}
            className="pl-40 3xl:pl-90 pb-50"
          >
            <FooterCallBackForm />
          </div>
          <div
            style={{ paddingRight: leftPadding }}
            className="pt-8 pb-8 3xl:pt-40 3xl:pb-[42px] border-t border-[#D0CFC9] pl-40 3xl:pl-90"
          >
            <div className="">

              <p className="text-19 tracking-[-2%] leading-[1.52] font-medium mb-30 font-poppins text-secondary">
                Subscribe to our newsletter
              </p>
              {/* reCAPTCHA */}
              {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && recaptchaNeeded && (
                <motion.div
                  variants={moveUp(0.95)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="mb-30"
                >
                  <ReCAPTCHAComponent
                  size="invisible"
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY  || ""}
                    ref={recaptchaRef}
                  />
                  {captchaError && (
                    <p className="mt-1 text-sm text-red-600">{captchaError}</p>
                  )}
                </motion.div>
              )}
              <div className="flex items-center w-full max-w-[477px] h-[50px] md:h-[60px] rounded-full border border-[#454545] pr-0 min-w-max cursor-pointer">
                <input
                  type="email"
                  // onChange={(e) => setNewsletterEmail(e.target.value)}
                  onFocus={() => setRecaptchaNeeded(true)}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus === "error") {
                      setNewsletterStatus("idle");
                      setNewsletterMessage("");
                    }
                  }}
                  placeholder="Enter Your Email"
                  className="flex-1 h-full bg-transparent px-20 3xl:px-[25px] text-15 leading-[2.133] text-secondary placeholder:text-paragraph placeholder:tracking-[-2%] placeholder:text-15 font-light font-poppins placeholder:font-light outline-none "
                />
                <button onClick={handleNewsletterSubmit} type="button" disabled={newsletterStatus === "loading"} className="relative flex items-center gap-3 h-[calc(100%+2px)]
                 -my-[1px] -mr-[1px] px-20 3xl:px-[27px] rounded-[50px] border border-primary text-secondary text-15 leading-[1.73333] uppercase group overflow-hidden cursor-pointer"
                >
                  <span className="absolute inset-0 bg-secondary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out rounded-[50px]" />
                  <span className="relative grid group-hover:text-white transition-colors duration-300 ease-in-out">
                    <span className={`col-start-1 row-start-1 ${newsletterStatus === "loading" ? "invisible" : "visible"}`}>
                      Subscribe
                    </span>
                    <span className={`col-start-1 row-start-1 ${newsletterStatus === "loading" ? "visible" : "invisible"}`}>
                      Subscribing...
                    </span>
                  </span>
                  <Image
                    src="/assets/icons/button-arrow-top-right.svg"
                    alt=""
                    width={25}
                    height={25}
                    className="relative w-auto h-[18px] pointer-events-none group-hover:rotate-45 group-hover:invert group-hover:brightness-0 transition-transform duration-300 ease-in-out"
                  />
                </button>
              </div>
              {newsletterMessage && (
                <p
                  className={`mt-3 text-13 font-poppins ${newsletterStatus === "success" ? "text-green-600" : "text-red-500"
                    }`}
                >
                  {newsletterMessage}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          MOBILE LAYOUT
      ════════════════════════════════════════════════════════ */}
      <div className="min-[1120px]:hidden relative pt-[50px] md:pt-120">
        <div className="flex flex-wrap">
          <motion.div
            variants={moveUp(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="mb-[30px] md:mb-40 container"
          >
            <Image
              src={footerData.logo.src}
              alt={footerData.logo.alt}
              width={222}
              height={55}
              className="object-contain w-[169px] md:w-[222px] h-[42px] md:h-[55px]"
            />
          </motion.div>

          <motion.div
            variants={moveUp(0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-[10px] sm:gap-20 mb-[20px]  sm:mb-40 container"
          >
            <div className="border-b border-black/35 pb-[10px]">
              <Link
                href={`mailto:${contact.email}`}
                className="flex items-center gap-[10px] md:gap-3 text-19 font-medium font-poppins -tracking-[2%] leading-[1.52] text-secondary  max-lg:mb-3"
              >
                <Image
                  src="/assets/icons/footer/social/mail.svg"
                  alt="Mail"
                  width={24}
                  height={20}
                  className="shrink-0 w-[30px] h-[30px]"
                />
                <span>{contact.email}</span>
              </Link>
              <Link
                href={`mailto:${contact.email2}`}
                className="flex items-center gap-[10px] md:gap-3 text-19 font-medium font-poppins -tracking-[2%] leading-[1.52] text-secondary"
              >
                <Image
                  src="/assets/icons/footer/social/mail.svg"
                  alt="Mail"
                  width={24}
                  height={20}
                  className="shrink-0 w-[30px] h-[30px]"
                />
                <span>{contact.email2}</span>
              </Link>
            </div>
            <div className="sm:border-b border-black/35 sm:pb-[10px] xl:pb-0">
              <Link
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-[10px] md:gap-3 text-19 font-medium font-poppins -tracking-[2%] leading-[1.52] text-secondary max-lg:mb-3"
              >
                <Image
                  src="/assets/icons/footer/social/phone.svg"
                  alt="Phone"
                  width={24}
                  height={24}
                  className="shrink-0 w-[30px] h-[30px]"
                />
                <span>{contact.phone}</span>
              </Link>
              <Link
                href={`tel:${contact.phone2.replace(/\s/g, "")}`}
                className="flex items-center gap-[10px] md:gap-3 text-19 font-medium font-poppins -tracking-[2%] leading-[1.52] text-secondary"
              >
                <Image
                  src="/assets/icons/footer/social/phone.svg"
                  alt="Phone"
                  width={24}
                  height={24}
                  className="shrink-0 w-[30px] h-[30px]"
                />
                <span>{contact.phone2}</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={moveUp(0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="flex items-center gap-[9px] shrink-0 mb-[30px] sm:mb-40 container"
          >
            {socials.map((s) => (
              <SocialIcon
                key={s.name}
                name={s.name}
                href={s.href}
                icon={s.icon}
              />
            ))}
          </motion.div>

          <div className="container">
            <div className="border-t border-[#C2C2C2] mb-[30px] sm:mb-40">
              {/* {navColumns.map((col, i) => ( */}
              {navColumns
                .filter((col) => col.title !== "Quick Links")
                .map((col, i) => (
                  <motion.div
                    variants={moveUp(i * 0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ amount: 0.1, once: true }}
                    key={col.title}
                  >
                    <AccordionItem
                      title={col.title}
                      links={col.links}
                      isOpen={openIndex === i}
                      onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                    />
                  </motion.div>
                ))}
            </div>
          </div>

          <motion.div
            variants={moveUp(0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="mb-[30px] sm:mb-40 container w-full"
          >
            <BorderButton
              text="Get a Call Back"
              borderColor="black"
              textColor="black"
              px="px-6"
              onClick={() => setCallbackOpen(true)}
            />
          </motion.div>
          <motion.div
            variants={moveUp(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="flex flex-col justify-between"
          >
            <div className="py-[30px] md:py-40 3xl:pt-40 3xl:pb-[42px] border-t border-[#D0CFC9]  ">
              <div className="container">
                <p className="text-[18px] lg:text-19 tracking-[-2%] leading-[1.52] font-medium mb-30 font-poppins text-secondary">
                  Subscribe to our newsletter
                </p>
                {/* reCAPTCHA */}
                {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && recaptchaNeeded && (
                  <motion.div
                    variants={moveUp(0.95)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="mb-30"
                  >
                    <ReCAPTCHAComponent
                    size="invisible"
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                      ref={recaptchaRef}
                    />
                    {captchaError && (
                      <p className="mt-1 text-sm text-red-600">{captchaError}</p>
                    )}
                  </motion.div>
                )}
                <div className="flex items-center relative w-full 3xl:max-w-[477px] h-auto rounded-full border border-[#454545] 
                overflow-visible pr-0 sm:max-w-[70%] md:max-w-[100%] max-md:min-w-[60vw]">
                  <input
                    type="email"
                    onFocus={() => setRecaptchaNeeded(true)}
                    placeholder="Enter Your Email"
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 min-w-0 h-full bg-transparent pl-4 pr-0 3xl:pl-[25px] text-15 leading-[2.133] text-secondary placeholder:text-paragraph placeholder:tracking-[-2%]
                     placeholder:text-15 font-light font-poppins placeholder:font-light outline-none"
                  />
                  <button onClick={handleNewsletterSubmit}
                    disabled={newsletterStatus === "loading"} className="flex flex-shrink-0 items-center gap-1 sm:gap-3 h-full -my-[1px] -mr-[1px] py-4 pl-6 pr-5 
                    sm:px-[29.5px] 3xl:px-[27px] rounded-[50px] border border-primary text-secondary text-[12px] sm:text-15 leading-[1.73333] uppercase group overflow-hidden relative z-50
                    whitespace-nowrap">
                    {/* <span className="absolute inset-0 bg-secondary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out rounded-[50px]" /> */}
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300 ease-in-out">
                      {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}
                    </span>
                    <Image
                      src="/assets/icons/button-arrow-top-right.svg"
                      alt=""
                      width={25}
                      height={25}
                      className="relative z-10 w-auto md:h-[18px] pointer-events-none group-hover:rotate-45 group-hover:invert group-hover:brightness-0 transition-transform duration-300 ease-in-out"
                    />
                  </button>
                </div>
                {newsletterMessage && (
                  <p
                    className={`mt-3 text-13 font-poppins ${newsletterStatus === "success" ? "text-green-600" : "text-red-500"
                      }`}
                  >
                    {newsletterMessage}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
          <motion.div
            variants={moveUp(0.6)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.1, once: true }}
            className="  border-t border-[#D0CFC9] pt-[30px] pb-20"
          >
            <div className="flex items-center gap-[25px]  container">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.alt}
                  variants={moveUp(index * 0.1)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ amount: 0.1, once: true }}
                  className={`relative h-[62px] pointer-events-none ${index === certifications.length - 1 ? "w-[96px]" : "w-[62px]"}`}
                >
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={moveUp(0.7)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.1, once: true }}
          className="relative "
        >
          <FooterNoise />
          <div className="container">
            <div className="relative py-5 flex flex-col gap-[10px] -tracking-[2%]">
              <div className="flex flex-wrap items-center justify-left gap-x-30">
                {bottomLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-15 font-[300] font-poppins text-paragraph leading-[1.66] hover:underline underline-offset-4 hover:text-primary transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <p className="text-15 font-[300]  font-poppins text-paragraph leading-[1.66]">
                ©{new Date().getFullYear()} Dosteen. All Rights Reserved
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="lg:hidden">
        <CallbackPopup
          open={callbackOpen}
          onClose={() => setCallbackOpen(false)}
        />
      </div>
    </footer>
  );
};

export default Footer;
