"use server";

import connectDB from "@/lib/mongodb";
import SpecPackSubmission from "@/app/models/SpecPackSubmission";
import SpecPackSetting from "@/app/models/SpecPackSetting";

export type SpecPackRequest = {
  name: string;
  companyName: string;
  email: string;
  recommended: string;
  alsoConsider: string;
  answers: { question: string; answer: string }[];
  /** Hidden field that people never see, so only bots fill it in. */
  website?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

async function readWhatsappNumber() {
  const setting = await SpecPackSetting.findOne({}).lean<{ whatsappNumber?: string } | null>();
  return String(setting?.whatsappNumber ?? "").replace(/\D/g, "");
}

/** The WhatsApp number set in Admin → Settings → Spec Pack WhatsApp, or "" when it is off. */
export async function getSpecPackWhatsappAction() {
  try {
    await connectDB();
    return await readWhatsappNumber();
  } catch (error) {
    console.error("Spec pack WhatsApp lookup error:", error);
    return "";
  }
}

/** Saves a spec pack request (Admin → Forms → Spec Pack Submissions) and returns the WhatsApp number to send it to. */
export async function submitSpecPackAction(request: SpecPackRequest) {
  try {
    const name = clean(request?.name, 120);
    const companyName = clean(request?.companyName, 160);
    const email = clean(request?.email, 160);

    if (!name || !companyName || !EMAIL.test(email)) {
      return { success: false, message: "Please enter your name, company and a valid work email.", whatsappNumber: "" };
    }

    await connectDB();

    // A filled hidden field means a bot: answer as normal but don't save it.
    if (!clean(request?.website, 200)) {
      const answers = (Array.isArray(request?.answers) ? request.answers : [])
        .slice(0, 10)
        .map((a) => ({ question: clean(a?.question, 80), answer: clean(a?.answer, 300) }))
        .filter((a) => a.question);

      await SpecPackSubmission.create({
        name,
        companyName,
        email,
        recommended: clean(request?.recommended, 120),
        alsoConsider: clean(request?.alsoConsider, 120),
        answers,
      });
    }

    return { success: true, message: "Request received", whatsappNumber: await readWhatsappNumber() };
  } catch (error) {
    console.error("Spec pack submission error:", error);
    return { success: false, message: "Something went wrong. Please try again.", whatsappNumber: "" };
  }
}
