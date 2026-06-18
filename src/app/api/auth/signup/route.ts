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
    const { name, email, password, fullName, description, experience, age } = body;

    // Validation
    if (!name || !email || !password || !fullName || age === undefined) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, password, fullName, age)" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Determine role (check if matches admin env just in case, but usually user)
    const isAdminEmail = email.toLowerCase() === (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
    const role = isAdminEmail ? "admin" : "user";

    // Create user
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      fullName,
      description: description || "",
      experience: experience || "",
      age: Number(age),
      role,
      package: "none",
      packageStatus: "active",
    });

    // Create JWT
    const token = jwt.sign(
      {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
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

    // Return user info (except password)
    const userResponse = {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      fullName: newUser.fullName,
      description: newUser.description,
      experience: newUser.experience,
      age: newUser.age,
      role: newUser.role,
      package: newUser.package,
      packageStatus: newUser.packageStatus,
    };

    return NextResponse.json({ success: true, user: userResponse });
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
