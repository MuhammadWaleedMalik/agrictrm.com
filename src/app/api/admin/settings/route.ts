import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Settings from "@/models/Settings";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "supersecretkey123");
  if (decoded.role !== "admin") {
    throw new Error("Forbidden");
  }

  return decoded;
}

export async function GET() {
  try {
    await dbConnect();
    let settings = await Settings.findOne({});

    if (!settings) {
      // Seed default settings
      settings = await Settings.create({
        contactEmail: "info@agrictrm.com",
        contactPhone: "+31 20 123 4567",
        contactAddress: "Keizersgracht 421, 1016 EK Amsterdam, The Netherlands",
      });
    }

    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    console.error("Fetch settings error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await verifyAdmin();
    const body = await req.json();
    const { contactEmail, contactPhone, contactAddress } = body;

    if (!contactEmail || !contactPhone || !contactAddress) {
      return NextResponse.json({ error: "All contact fields are required" }, { status: 400 });
    }

    await dbConnect();
    let settings = await Settings.findOne({});

    if (!settings) {
      settings = new Settings({});
    }

    settings.contactEmail = contactEmail;
    settings.contactPhone = contactPhone;
    settings.contactAddress = contactAddress;

    await settings.save();

    return NextResponse.json({ success: true, message: "Settings updated successfully", settings });
  } catch (error: any) {
    console.error("Update settings error:", error);
    const status = error.message === "Unauthorized" ? 401 : error.message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: error.message || "Internal server error" }, { status });
  }
}
