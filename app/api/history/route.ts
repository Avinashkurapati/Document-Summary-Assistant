import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "History synchronized locally via encrypted browser storage.",
  });
}

export async function DELETE() {
  return NextResponse.json({
    success: true,
    message: "History cleared successfully.",
  });
}
