import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import SpecPackSetting from "@/app/models/SpecPackSetting";
import { verifyAdmin } from "@/lib/verifyAdmin";

const unauthorized = () => NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

// Admin → Settings → Spec Pack WhatsApp
export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) return unauthorized();
  try {
    await connectDB();
    const setting = await SpecPackSetting.findOne({}).lean<{ whatsappNumber?: string } | null>();
    return NextResponse.json({ success: true, data: { whatsappNumber: String(setting?.whatsappNumber ?? "") } });
  } catch (error) {
    console.error("Error fetching spec pack settings", error);
    return NextResponse.json({ success: false, message: "Failed to fetch settings" }, { status: 500 });
  }
}

// Body: { whatsappNumber: string } — digits with country code; empty turns WhatsApp off.
export async function PATCH(request: NextRequest) {
  if (!(await verifyAdmin(request))) return unauthorized();
  try {
    const body = await request.json().catch(() => ({}));
    const whatsappNumber = String(body?.whatsappNumber ?? "").replace(/\D/g, "");
    if (whatsappNumber && (whatsappNumber.length < 8 || whatsappNumber.length > 15)) {
      return NextResponse.json(
        { success: false, message: "Enter the full number with country code, e.g. 971501234567." },
        { status: 400 },
      );
    }
    await connectDB();
    await SpecPackSetting.findOneAndUpdate({}, { whatsappNumber }, { upsert: true });
    return NextResponse.json({
      success: true,
      message: whatsappNumber ? "WhatsApp number saved" : "WhatsApp number removed",
      data: { whatsappNumber },
    });
  } catch (error) {
    console.error("Error saving spec pack settings", error);
    return NextResponse.json({ success: false, message: "Failed to save settings" }, { status: 500 });
  }
}
