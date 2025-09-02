import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import configurations from "@/lib/config";
import ConnectToDatabase from "@/lib/database";
import Product from "@/models/Product";

cloudinary.config({
  cloud_name: configurations.env.cloudinary.cloud_name,
  api_key: configurations.env.cloudinary.api_key,
  api_secret: configurations.env.cloudinary.api_secret,
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = Number(formData.get("price"));
    const category = formData.get("category") as string;
    const subCategory = formData.get("subCategory") as string;
    const qty = Number(formData.get("qty"));

    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file uploaded" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Wrap Cloudinary upload in a typed promise
    const result: { secure_url: string } = await new Promise(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { resource_type: "auto" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result as { secure_url: string });
          }
        );
        stream.end(buffer);
      }
    );

    await ConnectToDatabase();

    const newProduct = await Product.create({
      title,
      description,
      price,
      category,
      subCategory,
      qty,
      sizes: ["lg", "md", "sm"],
      image: result.secure_url,
    });

    return NextResponse.json(
      { success: true, message: "Product Added Successfully", newProduct },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error(err);
    const message =
      err instanceof Error
        ? err.message
        : "There was a problem adding the product.";

    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
