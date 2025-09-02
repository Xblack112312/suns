// models/Product.ts
import { Schema, model, models, Document } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  category: string;
  subCategory?: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
  qty: number;
  sizes: string[]
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    subCategory: { type: String },
    image: { type: String, required: true },
    qty: { type: Number, required: true },
    sizes: { type: [String], required: true }
  },
  {
    timestamps: true,
  }
);

const Product = models.Product || model<IProduct>("Product", ProductSchema);
export default Product;
