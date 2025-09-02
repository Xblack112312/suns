import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import ConnectToDatabase from "@/lib/database";
import Address from "@/models/Address";

export async function GET() {
  try {
    await ConnectToDatabase();

    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const addresses = await Address.find({ userId });

    return NextResponse.json({ success: true, addresses }, { status: 200 });
  } catch (error) {
    console.error("Error fetching addresses:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
