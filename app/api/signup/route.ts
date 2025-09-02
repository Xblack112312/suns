import { NextResponse } from "next/server";
import argon2 from "argon2";
import User from "@/models/User";
import ConnectToDatabase from "@/lib/database";

export async function POST(request: Request) {
  const { name, email, password } = await request.json();

  try {
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Missing Data" },
        { status: 403 }
      );
    }

    await ConnectToDatabase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 409 }
      );
    }

    const isHashedPassword = await argon2.hash(password);

    const user = new User({
      name,
      email,
      password: isHashedPassword
    });

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Your Account Created Successfully",
    });
    
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed To Sign Up..." },
      { status: 502 }
    );
  }
}
