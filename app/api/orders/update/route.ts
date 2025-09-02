import ConnectToDatabase from "@/lib/database";
import { Order } from "@/models/Order";
import { NextResponse } from "next/server";

// ✅ Update order via POST (orderId in body)
export async function POST(request: Request) {
  try {
    await ConnectToDatabase();

    const { orderId, updateData } = await request.json();

    if (!orderId) {
      return NextResponse.json(
        { success: false, error: "orderId is required" },
        { status: 400 }
      );
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { ...updateData },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return NextResponse.json(
        { success: false, error: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, updatedOrder, status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
