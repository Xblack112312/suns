import ConnectToDatabase from "@/lib/database";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {

    const { VerificationCode } = await request.json();

        await ConnectToDatabase()

        console.log(VerificationCode);
        
        const Products = await Product.find({});
        
        return NextResponse.json({ success: true, products: Products, message: "Products Are Here" }, { status: 201 })

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Failed To Get Product List from Database." },
      { status: 502 }
    );
  }
}
