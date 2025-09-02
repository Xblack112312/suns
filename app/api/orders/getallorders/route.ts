import { authOptions } from "@/lib/auth";
import ConnectToDatabase from "@/lib/database";
import { Order } from "@/models/Order";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await ConnectToDatabase();

    const OrderList = await Order.find({}).lean(); // lean() returns plain objects

    // Ensure totalAmount and price are numbers
    const safeOrders = OrderList.map((o: any) => ({
      ...o,
      totalAmount: Number(o.totalAmount) || 0,
      items: o.items.map((item: any) => ({
        ...item,
        price: Number(item.price) || 0,
      })),
    }));

    return NextResponse.json({ success: true, orders: safeOrders }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Failed To Get Orders list" },
      { status: 502 }
    );
  }
}
