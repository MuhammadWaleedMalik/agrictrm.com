import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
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

export async function DELETE(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  try {
    await verifyAdmin();
    const params = await props.params;
    const { id } = params;

    await dbConnect();
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.role === "admin") {
      return NextResponse.json({ error: "Cannot delete the administrator account" }, { status: 400 });
    }

    await User.findByIdAndDelete(id);

    return NextResponse.json({ success: true, message: "User deleted successfully" });
  } catch (error: any) {
    console.error("Admin delete user error:", error);
    const status = error.message === "Unauthorized" ? 401 : error.message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: error.message || "Internal server error" }, { status });
  }
}

export async function PATCH(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  try {
    await verifyAdmin();
    const params = await props.params;
    const { id } = params;

    const body = await req.json();
    const { packageStatus } = body;

    if (!packageStatus || !["active", "seized"].includes(packageStatus)) {
      return NextResponse.json({ error: "Invalid package status. Must be active or seized." }, { status: 400 });
    }

    await dbConnect();
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    user.packageStatus = packageStatus;
    await user.save();

    return NextResponse.json({
      success: true,
      message: `User package has been ${packageStatus === "seized" ? "seized temporarily" : "restored to active"}`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        package: user.package,
        packageStatus: user.packageStatus,
      },
    });
  } catch (error: any) {
    console.error("Admin patch user error:", error);
    const status = error.message === "Unauthorized" ? 401 : error.message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: error.message || "Internal server error" }, { status });
  }
}
