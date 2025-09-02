import ConnectToDatabase from "@/lib/database";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json(
        {
          success: false,
          message: "Product Id Required To Delete This Product",
        },
        { status: 403 }
      );
    }

    await ConnectToDatabase();

    await Product.findByIdAndDelete(productId);

    return NextResponse.json(
      { success: true, message: "Product Deleted Successfully" },
      { status: 201 }
        );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Failed To Delete This Product." },
      { status: 502 }
    );
  }
}
