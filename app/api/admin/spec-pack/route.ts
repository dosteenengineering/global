import { NextRequest, NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import connectDB from "@/lib/mongodb";
import SpecPackSubmission from "@/app/models/SpecPackSubmission";
import { verifyAdmin } from "@/lib/verifyAdmin";

const unauthorized = () => NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

// Admin → Forms → Spec Pack Submissions
export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) return unauthorized();
  try {
    await connectDB();
    const entries = await SpecPackSubmission.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: entries });
  } catch (error) {
    console.error("Error fetching spec pack submissions", error);
    return NextResponse.json({ success: false, message: "Failed to fetch submissions" }, { status: 500 });
  }
}

// Body: { ids: string[] } (one id for a single delete)
export async function DELETE(request: NextRequest) {
  if (!(await verifyAdmin(request))) return unauthorized();
  try {
    const { ids } = await request.json().catch(() => ({ ids: null }));
    const validIds = Array.isArray(ids) ? ids.filter((id) => typeof id === "string" && isValidObjectId(id)) : [];
    if (!validIds.length) {
      return NextResponse.json({ success: false, message: "No IDs provided" }, { status: 400 });
    }
    await connectDB();
    const { deletedCount } = await SpecPackSubmission.deleteMany({ _id: { $in: validIds } });
    return NextResponse.json({ success: true, message: "Deleted successfully", deletedCount });
  } catch (error) {
    console.error("Error deleting spec pack submissions", error);
    return NextResponse.json({ success: false, message: "Failed to delete" }, { status: 500 });
  }
}
