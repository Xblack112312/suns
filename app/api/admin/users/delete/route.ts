import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await ConnectToDatabase();
    const { userId } = await req.json();
    
    if (!userId) {
      return NextResponse.json({ success: false, message: "Missing userId" });
    }

    await User.findByIdAndDelete(userId);
    return NextResponse.json({ success: true, message: "User deleted" });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false, message: "Delete failed" });
  }
}
