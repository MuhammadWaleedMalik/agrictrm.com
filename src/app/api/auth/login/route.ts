import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin@123456";

    let user;
    const isSystemAdmin = email.toLowerCase() === adminEmail.toLowerCase() && password === adminPassword;

    if (isSystemAdmin) {
      // Find or create admin user in DB
      user = await User.findOne({ email: adminEmail.toLowerCase() });
      if (!user) {
        const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
        user = await User.create({
          name: "Admin",
          email: adminEmail.toLowerCase(),
          password: hashedAdminPassword,
          fullName: "System Admin",
          description: "Main website administrator",
          experience: "Senior",
          age: 30,
          role: "admin",
          package: "none",
          packageStatus: "active",
        });
      } else if (user.role !== "admin") {
        user.role = "admin";
        await user.save();
      }
    } else {
      // Regular user lookup
      user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
      }

      // Check if user is system admin but typed wrong password
      if (user.email.toLowerCase() === adminEmail.toLowerCase()) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
      }
    }

    // Create JWT
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      process.env.JWT_SECRET || "supersecretkey123",
      { expiresIn: "1d" }
    );

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    const userResponse = {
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
    };

    return NextResponse.json({ success: true, user: userResponse });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
