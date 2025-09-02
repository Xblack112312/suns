import Address from "@/models/Address";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import ConnectToDatabase from "@/lib/database";

export async function POST(req: Request) {
  try {
    await ConnectToDatabase();

    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { fullName, street, city, state, postalCode, country } = await req.json();

    if (!fullName || !street || !city || !state || !postalCode || !country) {
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
    }

    const newAddress = await Address.create({
      userId: session.user.id,
      fullName,
      street,
      city,
      state,
      postalCode,
      country,
    });

    return NextResponse.json({ success: true, newAddress }, { status: 201 }); // ✅ FIXED
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
