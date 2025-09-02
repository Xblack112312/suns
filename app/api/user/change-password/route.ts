// app/api/user/change-password/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import User from "@/models/User";
import ConnectToDatabase from "@/lib/database";
import argon2 from "argon2";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { oldPassword, newPassword } = await req.json();
  await ConnectToDatabase();

  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return NextResponse.json(
      { success: false, error: "User not found" },
      { status: 404 }
    );
  }

  // ✅ Use argon2 to verify old password
  const isMatch = await argon2.verify(user.password, oldPassword);
  if (!isMatch) {
    return NextResponse.json(
      { success: false, error: "Incorrect old password" },
      { status: 400 }
    );
  }

  // ✅ Use argon2 to hash new password
  const hashed = await argon2.hash(newPassword);

  user.password = hashed;
  await user.save();

  return NextResponse.json({ success: true });
}
