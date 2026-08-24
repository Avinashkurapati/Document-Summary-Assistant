import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided in request." },
        { status: 400 }
      );
    }

    // Validate size (25MB limit)
    const MAX_SIZE = 25 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 25MB maximum size limit." },
        { status: 400 }
      );
    }

    const fileType = file.type || "application/octet-stream";
    const fileName = file.name || "uploaded-document";

    return NextResponse.json({
      success: true,
      fileId: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fileName,
      fileSize: file.size,
      fileType,
      uploadedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Upload API Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process upload." },
      { status: 500 }
    );
  }
}
