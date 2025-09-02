export interface Product {
  _id: string;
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

export interface CartItem {
    product: Product;
    qty: number
}