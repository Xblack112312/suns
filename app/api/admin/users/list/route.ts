import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await ConnectToDatabase();
    const body = await req.json();
    
    if (body.adminCode !== "252525") {
      return NextResponse.json({ success: false, message: "Unauthorized" });
    }

    const users = await User.find().select("-password");
    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false, message: "Error fetching users" });
  }
}
