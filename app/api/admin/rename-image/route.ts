import { NextRequest, NextResponse } from "next/server";
import { renameSiteImage, UploadRejectedError } from "@/lib/blobUpload";
import { verifyAdmin } from "@/lib/verifyAdmin";

// POST { url, name } -> { url, fileName, requested }
// Gives a site image a new file name (see renameSiteImage). Nothing in the database changes here:
// the admin form stores the returned URL when it is submitted.
export async function POST(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const url = typeof body?.url === "string" ? body.url : "";
  const name = typeof body?.name === "string" ? body.name : "";
  if (!url || !name || url.length > 500 || name.length > 200) {
    return NextResponse.json({ error: "Enter a file name." }, { status: 400 });
  }
  try {
    return NextResponse.json(await renameSiteImage(url, name));
  } catch (error) {
    if (error instanceof UploadRejectedError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("Error renaming image:", error);
    return NextResponse.json({ error: "Failed to rename the image" }, { status: 500 });
  }
}
