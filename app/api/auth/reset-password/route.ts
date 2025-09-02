import { NextResponse } from "next/server";
import argon2 from "argon2";
import User from "@/models/User";
import ResetToken from "@/models/ResetToken";
import ConnectToDatabase from "@/lib/database";

export async function POST(request: Request) {
  try {
    const { token, password } = await request.json();
    if (!token || !password) {
      return NextResponse.json({ success: false, message: "Missing data" }, { status: 400 });
    }

    await ConnectToDatabase();
    const resetToken = await ResetToken.findOne({ token });

    if (!resetToken || resetToken.expiresAt < new Date()) {
      return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 400 });
    }

    const hashedPassword = await argon2.hash(password);
    await User.findByIdAndUpdate(resetToken.userId, { password: hashedPassword });

    await ResetToken.deleteOne({ _id: resetToken._id });

    return NextResponse.json({ success: true, message: "Password reset successful" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}
