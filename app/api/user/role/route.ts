import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import ConnectToDatabase from "@/lib/database";
import User from "@/models/User";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  // Only allow logged-in admins
  if (!session || session.user.role !== "admin") {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 403 }
    );
  }

  const { userId, role } = await req.json();

  if (userId === session?.user?.id) {
    return NextResponse.json(
      { success: false, error: "You can't change your role" },
      { status: 409 }
    );
  }

  if (!userId || !role) {
    return NextResponse.json(
      { success: false, error: "userId and role are required" },
      { status: 400 }
    );
  }

  if (!["user", "admin"].includes(role)) {
    return NextResponse.json(
      { success: false, error: "Invalid role" },
      { status: 400 }
    );
  }

  await ConnectToDatabase();

  const user = await User.findById(userId);
  if (!user) {
    return NextResponse.json(
      { success: false, error: "User not found" },
      { status: 404 }
    );
  }

  user.role = role;
  await user.save();

  return NextResponse.json({
    success: true,
    message: "User role updated successfully",
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}
