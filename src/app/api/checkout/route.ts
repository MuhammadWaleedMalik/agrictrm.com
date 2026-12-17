import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Please log in first" }, { status: 401 });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecretkey123");
    } catch (err) {
      return NextResponse.json({ error: "Invalid session, please log in again" }, { status: 401 });
    }

    const body = await req.json();
    const { packageName } = body;

    if (typeof packageName !== "string" || !packageName) {
      return NextResponse.json({ error: "Choose a valid package" }, { status: 400 });
    }

    if (!["basic", "standard", "premium"].includes(packageName.toLowerCase())) {
      return NextResponse.json({ error: "Invalid package selection" }, { status: 400 });
    }

    await dbConnect();
    const user = await User.findById(decoded.id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.role === "admin") {
      return NextResponse.json({ error: "Administrators cannot purchase user packages" }, { status: 403 });
    }

    user.package = packageName.toLowerCase();
    user.packageStatus = "active";
    

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Package purchased successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        description: user.description,
        experience: user.experience,
        age: user.age,
        role: user.role,
        package: user.package,
        packageStatus: user.packageStatus,
      },
    });
  } catch (error: any) {
    console.error("Checkout API error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
