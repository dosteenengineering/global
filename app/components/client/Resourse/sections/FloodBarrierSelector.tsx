"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SecondaryNoise from "@/app/components/common/noise/SecondaryNoise";
import { getSpecPackWhatsappAction, submitSpecPackAction } from "@/lib/actions/specPack";

/** Button Link value (set in admin: Resources → Specification Tools) that opens this tool. */
export const FLOOD_SELECTOR_LINK = "#flood-barrier-selector";

const waLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

// ─── Content and selection logic ─────────────────────────────────────────────

type TypeKey = "manual" | "automatic" | "portable" | "custom" | "door";

const TYPES: Record<TypeKey, { name: string; blurb: string }> = {
  manual: { name: "Manual / demountable barrier", blurb: "Removable panels or posts fitted into a pre-installed frame by trained staff when a warning is issued." },
  automatic: { name: "Automatic flood barrier", blurb: "Deploys without human action (hydrostatic or powered), suited to unattended sites and short warning." },
  portable: { name: "Portable / temporary barrier", blurb: "Flexible, no-frame option for wide or irregular openings and short-term needs." },
  custom: { name: "Custom-engineered barrier", blurb: "Designed to the opening for non-standard geometry, high water head or tight tolerances." },
  door: { name: "Flood defence door", blurb: "Permanent flood-rated door for high-footfall entrances needing daily use." },
};

type StepId = "opening" | "deploy" | "exposure" | "constraints";
type Option = { value: string; label: string; hint: string };

const STEPS: { id: StepId; summary: string; title: string; options: Option[] }[] = [
  {
    id: "opening",
    summary: "Opening",
    title: "Which opening needs protection?",
    options: [
      { value: "basement", label: "Basement / ramp", hint: "Sloped access below ground level" },
      { value: "garage", label: "Garage entry", hint: "Villa or building garage opening" },
      { value: "entrance", label: "Entrance door", hint: "Main or secondary pedestrian entry" },
      { value: "loading", label: "Loading bay / service", hint: "Service and delivery openings" },
      { value: "carpark", label: "Car park entry", hint: "Vehicle ramp into a car park" },
      { value: "perimeter", label: "Site perimeter / gate", hint: "Compound or plot boundary" },
    ],
  },
  {
    id: "deploy",
    summary: "Deployment",
    title: "Who deploys it, and with how much warning?",
    options: [
      { value: "staffed", label: "Trained staff on site", hint: "24h+ warning, planned deployment" },
      { value: "sometimes", label: "Staff sometimes present", hint: "A few hours' warning" },
      { value: "unattended", label: "Usually unattended", hint: "Under 2h warning, no one on site" },
    ],
  },
  {
    id: "exposure",
    summary: "Exposure",
    title: "What is the flood exposure?",
    options: [
      { value: "low", label: "Under 30 cm", hint: "Urban flash flood, street runoff" },
      { value: "mid", label: "30-60 cm", hint: "Wadi or drainage overflow" },
      { value: "high", label: "60 cm - 1 m+", hint: "Wadi, coastal surge" },
      { value: "unknown", label: "Not sure", hint: "An engineer will confirm depth" },
    ],
  },
  {
    id: "constraints",
    summary: "Constraints",
    title: "Any usage constraints?",
    options: [
      { value: "daily", label: "Used daily", hint: "People or vehicles pass through" },
      { value: "removable", label: "Removable / hidden", hint: "Clear opening when not in use" },
      { value: "irregular", label: "Irregular or very wide", hint: "Non-standard geometry" },
      { value: "none", label: "No special constraints", hint: "Standard opening" },
    ],
  },
];

const CHECKLIST = [
  "Minimum protection height (flood depth plus freeboard)",
  "Seal material suited to heat, UV and salt-laden air",
  "Corrosion category / coating for coastal exposure",
  "Frame fixings and anchorage into slab and walls",
  "Deployment time, storage location and staff training plan",
  "Maintenance and annual test schedule",
  "Authority / community approval requirements",
];

type Answers = Partial<Record<StepId, string>>;

function recommend(a: Answers) {
  const s: Record<TypeKey, number> = { manual: 0, automatic: 0, portable: 0, custom: 0, door: 0 };
  const why: string[] = [];
  if (a.deploy === "unattended") { s.automatic += 4; why.push("Unattended sites with short warning need a barrier that deploys without people."); }
  if (a.deploy === "sometimes") { s.automatic += 2; s.manual += 1; why.push("Staffing is unreliable, so automatic deployment reduces risk."); }
  if (a.deploy === "staffed") { s.manual += 3; s.portable += 1; why.push("Trained staff and good warning make demountable systems practical."); }
  if (a.exposure === "high") { s.custom += 3; s.automatic += 1; why.push("Higher water depth needs engineered sealing and anchorage."); }
  if (a.exposure === "mid") { s.manual += 1; s.automatic += 1; s.custom += 1; }
  if (a.exposure === "low") { s.portable += 2; s.manual += 1; }
  if (a.exposure === "unknown") why.push("Depth is unconfirmed; an engineer should set the minimum protection height.");
  if (a.constraints === "daily") { s.door += 4; s.automatic += 1; why.push("Daily use points to a flood-rated door or automatic system rather than removable panels."); }
  if (a.constraints === "removable") { s.manual += 2; s.portable += 1; why.push("A removable system keeps the opening clear when not needed."); }
  if (a.constraints === "irregular") { s.custom += 3; s.portable += 2; why.push("Irregular or wide openings need a bespoke or flexible solution."); }
  if (a.opening === "entrance") s.door += 2;
  if (a.opening === "basement" || a.opening === "carpark") { s.automatic += 1; s.custom += 1; }
  if (a.opening === "perimeter") { s.portable += 1; s.custom += 1; }
  const ranked = (Object.entries(s) as [TypeKey, number][]).sort((x, y) => y[1] - x[1]);
  return { primary: ranked[0][0], runner: ranked[1][0], why };
}

const optionLabel = (step: StepId, value?: string) =>
  STEPS.find((s) => s.id === step)?.options.find((o) => o.value === value);

// ─── Icons (64×64, stroke drawn in currentColor) ─────────────────────────────

const ICONS: Record<string, ReactNode> = {
  basement: <><path d="M6 14h52M6 14v14h18l14 18h20" /><path d="M6 28v28h52V46" /></>,
  garage: <><path d="M8 56V24L32 10l24 14v32" /><path d="M18 56V34h28v22M18 42h28M18 49h28" /></>,
  entrance: <><rect x="16" y="8" width="32" height="48" rx="2" /><circle cx="40" cy="34" r="2" /><path d="M8 56h48" /></>,
  loading: <><path d="M6 52V20h34v32M40 28h12l6 10v14H40" /><circle cx="48" cy="52" r="4" /><circle cx="20" cy="52" r="4" /></>,
  carpark: <><rect x="8" y="8" width="48" height="48" rx="6" /><path d="M26 44V20h9a7 7 0 010 14h-9" /></>,
  perimeter: <path d="M6 56V16M58 56V16M6 24h52M6 40h52M22 56V16M42 56V16" />,
  staffed: <><circle cx="32" cy="18" r="8" /><path d="M14 56c0-12 8-20 18-20s18 8 18 20" /></>,
  sometimes: <><circle cx="32" cy="32" r="22" /><path d="M32 18v14l10 6" /></>,
  unattended: <><circle cx="32" cy="18" r="8" strokeDasharray="4 5" /><path d="M14 56c0-12 8-20 18-20s18 8 18 20" strokeDasharray="4 5" /><path d="M8 8l48 48" /></>,
  low: <><path d="M10 10v38h44" /><path d="M4 56c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0" /><path d="M10 46h10" /></>,
  mid: <><path d="M10 8v48M10 20h8M10 32h8M10 44h8" /><path d="M26 36c5-4 9-4 14 0s9 4 14 0M26 48c5-4 9-4 14 0s9 4 14 0" /></>,
  high: <><path d="M10 8v48M10 16h8M10 28h8M10 40h8" /><path d="M26 20c5-4 9-4 14 0s9 4 14 0M26 34c5-4 9-4 14 0s9 4 14 0M26 48c5-4 9-4 14 0s9 4 14 0" /></>,
  unknown: <><circle cx="32" cy="32" r="22" /><path d="M25 26a7 7 0 1113 3c-3 2-6 3-6 8M32 45v1" /></>,
  daily: <path d="M10 22h40l-8-8M54 42H14l8 8" />,
  removable: <><rect x="12" y="22" width="40" height="30" rx="2" strokeDasharray="5 5" /><path d="M32 6v22M24 14l8-8 8 8" /></>,
  irregular: <path d="M6 52V30l12-14 14 8 12-10 14 12v26z" />,
  none: <><circle cx="32" cy="32" r="22" /><path d="M21 33l8 8 14-16" /></>,
};

const OptionIcon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true" fill="none" stroke="currentColor"
    strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    {ICONS[name]}
  </svg>
);

// Analytics events, sent only if Google Analytics (gtag) is on the page.
const track = (event: string, params: Record<string, string> = {}) =>
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, params);

// ─── Lead form ───────────────────────────────────────────────────────────────

// `website` is a hidden honeypot field: people never see it, bots fill it in.
type LeadValues = { name: string; companyName: string; email: string; website: string };

// Opening width / height (step 1)
const inputClass =
  "w-full border-b border-[#C2C2C2] pb-3 pt-1 text-[15px] md:text-[16px] font-poppins font-[300] -tracking-[0.02em] text-secondary placeholder:text-paragraph focus:outline-none focus:border-primary transition-colors bg-transparent";

// Spec pack form fields
const boxInputClass =
  "w-full rounded-md border border-[#C5D1EC] bg-white px-4 py-3.5 text-[15px] md:text-[16px] font-poppins font-[300] text-secondary placeholder:text-paragraph focus:outline-none focus:border-primary transition-colors";

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-red-500 text-[12px] mt-1">{message}</p> : null;

// ─── Modal ───────────────────────────────────────────────────────────────────

export default function FloodBarrierSelectorModal({ onClose }: { onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const [whatsapp, setWhatsapp] = useState(""); // Admin → Settings → Spec Pack WhatsApp

  const done = step >= STEPS.length;
  const result = useMemo(() => (done ? recommend(answers) : null), [done, answers]);
  const size = width && height ? ` (${width} x ${height} m)` : "";

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<LeadValues>();

  // Lock page scroll, close on Escape, and return focus to the button that opened the tool.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  // Each step starts at the top of the panel.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [step]);

  // The WhatsApp links show only once a number is set in admin.
  useEffect(() => {
    let live = true;
    getSpecPackWhatsappAction()
      .then((number) => {
        if (live) setWhatsapp(number);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const pick = (id: StepId, value: string) => {
    track("flood_selector_step", { step: id, value });
    setAnswers((a) => ({ ...a, [id]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setWidth("");
    setHeight("");
    setSent(false);
    setServerError("");
    reset();
  };

  const recommended = result ? TYPES[result.primary].name : "";
  const alsoConsider = result ? TYPES[result.runner].name : "";

  // The visitor's answers in step order, e.g. { question: "Opening", answer: "Garage entry (3 x 2 m) – Villa or building garage opening" }.
  const answerList = () =>
    STEPS.map((s) => {
      const o = optionLabel(s.id, answers[s.id]);
      return { question: s.summary, answer: o ? `${o.label}${s.id === "opening" ? size : ""} – ${o.hint}` : "-" };
    });

  // WhatsApp message to the company number, e.g.
  // "Flood barrier enquiry. Opening: garage, 3x2 m. Recommended: Manual / demountable barrier" (size only if entered).
  const whatsappText = `Flood barrier enquiry. Opening: ${answers.opening ?? "-"}${width && height ? `, ${width}x${height} m` : ""}. Recommended: ${recommended || "-"}`;

  // Saves the request (Admin → Forms → Spec Pack Submissions), then opens WhatsApp with the enquiry.
  const onSubmit = async (values: LeadValues) => {
    setServerError("");
    try {
      const res = await submitSpecPackAction({ ...values, recommended, alsoConsider, answers: answerList() });
      if (!res.success) {
        setServerError(res.message || "Something went wrong. Please try again.");
        return;
      }
      track("flood_selector_lead", { result: result?.primary ?? "" });
      setWhatsapp(res.whatsappNumber);
      setSent(true);
      if (res.whatsappNumber) {
        // If the browser blocks this new tab, the "Continue on WhatsApp" link below does the same.
        const tab = window.open(waLink(res.whatsappNumber, whatsappText), "_blank");
        if (tab) tab.opener = null;
      }
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  };

  const current = STEPS[step];

  return (
    <motion.div
      ref={overlayRef}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-4 md:px-5 md:py-8 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fbs-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
        className="relative w-full max-w-[1080px] max-h-full overflow-y-auto overscroll-contain bg-white outline-none"
      >
        <div className="relative grid lg:grid-cols-[1fr_300px]">
          {/* ─── Main column (texture spans its full height, even when the panel scrolls) ─── */}
          <div className="relative px-5 py-8 md:px-10 md:py-12">
            <SecondaryNoise />
            <div className="relative">
            <div className="flex items-start justify-between gap-6 mb-6">
              <p id="fbs-title" className="font-poppins text-[13px] uppercase tracking-[0.08em] text-primary font-normal pt-2">
                Flood Barrier Selector
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="shrink-0 flex h-9 w-9 border border-secondary rounded-full items-center justify-center text-secondary transition-colors hover:text-primary group hover:border-primary duration-300"
              >
                <X size={20} strokeWidth={1.5} className="group-hover:scale-125 transition-transform duration-300" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {!done ? (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="font-poppins text-[13px] text-paragraph">
                    Step {step + 1} of {STEPS.length}
                    <div className="h-[3px] bg-[#E4EAF7] mt-2">
                      <div className="h-[3px] bg-primary transition-[width] duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
                    </div>
                  </div>
                  <h2 className="font-poppins text-[22px] md:text-[28px] font-light leading-[1.3] tracking-[-0.02em] text-secondary mt-6 mb-6">
                    {current.title}
                  </h2>

                  {current.id === "opening" && (
                    <div className="flex flex-wrap items-end gap-x-6 gap-y-3 mb-8">
                      <input aria-label="Opening width in metres" placeholder="Width (m)" inputMode="decimal" value={width}
                        onChange={(e) => setWidth(e.target.value)} className={`${inputClass} !w-[140px]`} />
                      <input aria-label="Opening height in metres" placeholder="Height (m)" inputMode="decimal" value={height}
                        onChange={(e) => setHeight(e.target.value)} className={`${inputClass} !w-[140px]`} />
                      <span className="font-poppins text-[13px] text-paragraph pb-3">Optional</span>
                    </div>
                  )}

                  <div className={`grid grid-cols-2 gap-3 md:gap-4 ${current.options.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
                    {current.options.map((o) => {
                      const selected = answers[current.id] === o.value;
                      return (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => pick(current.id, o.value)}
                          className={`flex flex-col items-center text-center gap-2 px-3 py-5 border transition-all duration-200 text-primary hover:border-primary hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(41,69,150,0.15)] focus-visible:outline-none focus-visible:border-primary ${selected ? "border-primary bg-primary/5" : "border-[#C2C2C2] bg-white/60"}`}
                        >
                          <OptionIcon name={o.value} />
                          <span className="font-poppins text-[15px] font-normal text-secondary leading-[1.3]">{o.label}</span>
                          <span className="font-poppins text-[12px] font-light text-paragraph leading-[1.4]">{o.hint}</span>
                        </button>
                      );
                    })}
                  </div>

                  {step > 0 && (
                    <button type="button" onClick={() => setStep(step - 1)}
                      className="mt-6 font-poppins text-[14px] text-primary underline underline-offset-4">
                      Back
                    </button>
                  )}
                </motion.div>
              ) : (
                result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="font-poppins text-secondary"
                  >
                    <p className="text-[13px] uppercase tracking-[0.08em] text-primary font-normal">Recommended</p>
                    <h2 className="text-[22px] md:text-[28px] font-light leading-[1.3] tracking-[-0.02em] mt-2 mb-3">
                      {TYPES[result.primary].name}
                    </h2>
                    <p className="text-[15px] font-light leading-[1.6] text-paragraph">{TYPES[result.primary].blurb}</p>

                    <h3 className="text-[17px] font-normal mt-7 mb-2">Why this fits</h3>
                    <ul className="list-disc pl-5 space-y-1 text-[15px] font-light leading-[1.6] text-paragraph">
                      {result.why.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <p className="text-[15px] font-light mt-4">
                      <span className="font-normal">Also consider:</span> {TYPES[result.runner].name}
                    </p>

                    <h3 className="text-[17px] font-normal mt-7 mb-2">Specification checklist</h3>
                    <ul className="list-disc pl-5 space-y-1 text-[15px] font-light leading-[1.6] text-paragraph">
                      {CHECKLIST.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <p className="text-[13px] font-light text-paragraph mt-5">
                      Preliminary selection only. Depth rating, anchorage and certification must be confirmed by an engineer for your site.
                    </p>

                    <div className="mt-8 pt-8 border-t border-[#E4EAF7]">
                      {sent ? (
                        <p className="text-[15px] font-medium text-[#0a7a3d]">
                          Thanks. The spec pack is on its way and an engineer will follow up.
                        </p>
                      ) : (
                        <form onSubmit={(e) => handleSubmit(onSubmit)(e)} noValidate className="grid gap-3">
                          <h3 className="text-[19px] md:text-[21px] font-semibold leading-[1.35] text-secondary mb-3">
                            Get the spec pack (PDF) and an engineer site check
                          </h3>
                          <div>
                            <input placeholder="Name" aria-label="Name" autoComplete="name" className={boxInputClass}
                              {...register("name", { required: "Name is required", validate: (v) => v.trim().length > 0 || "Name is required" })} />
                            <FieldError message={errors.name?.message} />
                          </div>
                          <div>
                            <input placeholder="Company" aria-label="Company" autoComplete="organization" className={boxInputClass}
                              {...register("companyName", { required: "Company is required", validate: (v) => v.trim().length > 0 || "Company is required" })} />
                            <FieldError message={errors.companyName?.message} />
                          </div>
                          <div>
                            <input type="email" placeholder="Work email" aria-label="Work email" autoComplete="email" className={boxInputClass}
                              {...register("email", {
                                required: "Work email is required",
                                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                              })} />
                            <FieldError message={errors.email?.message} />
                          </div>
                          <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
                            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                          </div>

                          {serverError && <p className="text-red-500 text-[13px]">{serverError}</p>}

                          <button type="submit" disabled={isSubmitting}
                            className="w-full rounded-full bg-primary py-3.5 text-[15px] md:text-[16px] font-normal text-white transition-colors hover:bg-[#1f3677] disabled:opacity-60 cursor-pointer">
                            {isSubmitting ? "Sending…" : "Send me the spec pack"}
                          </button>
                        </form>
                      )}

                      <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 text-[15px]">
                        {whatsapp && (
                          <a target="_blank" rel="noopener noreferrer" href={waLink(whatsapp, whatsappText)}
                            className="text-primary underline underline-offset-4">
                            {sent ? "Continue on WhatsApp" : "Or continue on WhatsApp"}
                          </a>
                        )}
                        <button type="button" onClick={restart} className="text-primary underline underline-offset-4">
                          Start over
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
            </div>
          </div>

          {/* ─── Project summary ─── */}
          <aside className="bg-primary text-white px-5 py-8 md:px-8 md:py-12 font-poppins">
            <h4 className="text-[17px] font-normal">Your project</h4>
            <dl className="mt-2">
              {STEPS.map((s) => (
                <div key={s.id} className="mt-4">
                  <dt className="text-[12px] uppercase tracking-[0.06em] text-white/70">{s.summary}</dt>
                  <dd className="text-[15px] font-light mt-0.5">
                    {optionLabel(s.id, answers[s.id])?.label ?? "-"}
                    {s.id === "opening" && answers.opening ? size : ""}
                  </dd>
                </div>
              ))}
              <div className="mt-4">
                <dt className="text-[12px] uppercase tracking-[0.06em] text-white/70">Result</dt>
                <dd className="text-[15px] font-light mt-0.5">{result ? TYPES[result.primary].name : "-"}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
