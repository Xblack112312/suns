import { NextResponse } from "next/server";
import { Order } from "@/models/Order";
import ConnectToDatabase from "@/lib/database";
import Address from "@/models/Address";

export async function POST(req: Request) {
  try {
    const {
      customerName,
      addressId,
      items,
      total,
      paymentMethod,
      paymentDetails,
      userId,
    } = await req.json();

    if (!customerName || !addressId || !items || !total || !paymentMethod) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    await ConnectToDatabase();

    // Fetch address
    const addressDoc = await Address.findById(addressId);
    if (!addressDoc) {
      return NextResponse.json(
        { success: false, message: "Address not found" },
        { status: 404 }
      );
    }

    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 2);

    // Create order with embedded address
    const newOrder = await Order.create({
      customerName,
      userId,
      address: {
        fullName: addressDoc.fullName,
        street: addressDoc.street,
        city: addressDoc.city,
        state: addressDoc.state,
        postalCode: addressDoc.postalCode,
        country: addressDoc.country,
      },
      estimatedDelivery,
      items,
      total,
      paymentMethod,
      paymentDetails: paymentMethod === "card" ? paymentDetails : undefined,
      status: "pending",
    });

    return NextResponse.json({ success: true, newOrder, status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create order" },
      { status: 500 }
    );
  }
}
