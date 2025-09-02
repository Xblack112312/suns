import ConnectToDatabase from "@/lib/database";
import { Order } from "@/models/Order";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await ConnectToDatabase();

    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }

    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 }) // latest orders first
      .lean();

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { message: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
