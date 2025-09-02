import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import User from "@/models/User";
import ConnectToDatabase from "@/lib/database";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { name } = await req.json();

  if (!name) {
    return NextResponse.json(
      { success: false, error: "Missing fields" },
      { status: 400 }
    );
  }

  await ConnectToDatabase();

  // Only update allowed fields (not email)
  const updatedUser = await User.findOneAndUpdate(
    { email: session.user.email }, // always match by session email
    { name },
    { new: true }
  ).select("-password"); // don’t return password

  if (!updatedUser) {
    return NextResponse.json(
      { success: false, error: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, user: updatedUser });
}
