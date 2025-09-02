import mongoose, { Schema, Model, Types, HydratedDocument } from "mongoose";

export interface IOrderItem {
  productId: Types.ObjectId; // use ObjectId reference to Product
  qty: number;
  price: number;
  image?: string;
  productName: string; // Price at time of purchase
}

export interface IAddress {
  fullName: string;
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

// Plain interface — don't extend Document
export interface IOrder {
  _id?: Types.ObjectId;
  customerName: string;
  address: IAddress;
  userId: string;
  items: IOrderItem[];
  total: number;
  paymentMethod: "card" | "cod";
  paymentDetails?: {
    cardNumber?: string;
    expiryDate?: string;
    cvv?: string;
  };
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt?: Date;
  updatedAt?: Date;
  estimatedDelivery?: Date;
}

// Schema
const OrderSchema = new Schema<IOrder>(
  {
    customerName: { type: String, required: true },
    userId: { type: String, required: true },
    address: {
      fullName: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        qty: { type: Number, required: true },
        image: { type: String },
        price: { type: Number, required: true },
        productName: { type: String, required: true },
      },
    ],
    total: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["card", "cod"], required: true },
    paymentDetails: {
      cardNumber: { type: String },
      expiryDate: { type: String },
      cvv: { type: String },
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    estimatedDelivery: { type: Date },
  },
  { timestamps: true }
);

// Model type with hydrated docs
export type OrderDocument = HydratedDocument<IOrder>;

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
