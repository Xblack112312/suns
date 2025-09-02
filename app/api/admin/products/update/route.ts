import ConnectToDatabase from "@/lib/database";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        
        const { productId, title, description, price, qty, category, subCategory } = await request.json();

        if (!productId) {
            return NextResponse.json({ success: false, message: "Product Id Should Avaliable to Update Data in Database" }, { status: 404 })
        }

        await ConnectToDatabase();

        await Product.updateOne({_id: productId}, {
            title,
            description,
            price: Number(price),
            qty, 
            category,
            subCategory
        })

        return NextResponse.json({ success: true, message: "Product Updated Successfully." }, { status: 201 })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, message: "Failed to Update This Product Please, Try again" }, { status: 502 })
    }
}