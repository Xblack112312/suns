
import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { CartItem, Product } from "@/interfaces";

export interface CartState {
  cartItems: CartItem[];
}

const initialState: CartState = {
  cartItems: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    increment: (
      state,
      action: PayloadAction<{ product: Product; qty: number }>
    ) => {
      const { product, qty } = action.payload;
      const item = state.cartItems.find((el) => el.product._id === product._id);

      if (item) {
        item.qty += qty;
      } else {
        state.cartItems.push({ product, qty });
      }
    },

    decrement: (state, action: PayloadAction<Product>) => {
      const item = state.cartItems.find(
        (el) => el.product._id === action.payload._id
      );

      if (item) {
        item.qty--;
        if (item.qty <= 0) {
          state.cartItems = state.cartItems.filter(
            (el) => el.product._id !== action.payload._id
          );
        }
      }
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter(
        (el) => el.product._id !== action.payload
      );
    },

    // ✅ Clears the entire cart
    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

const cartItems = (state: RootState) => state.cart.cartItems;

export const totalCartItemSelector = createSelector([cartItems], (cartItem) =>
  cartItem.reduce((total: number, curr: CartItem) => total + curr.qty, 0)
);

export const totalPriceSelector = createSelector([cartItems], (cartItem) =>
  cartItem.reduce(
    (total: number, curr: CartItem) => total + curr.qty * curr.product.price,
    0
  )
);

export const productQtySelector = (productId: string) =>
  createSelector([cartItems], (items) => {
    const item = items.find((el) => el.product._id === productId);
    return item ? item.qty : 0;
  });

export const cartItemsSelector = (state: RootState) => state.cart.cartItems;

export const { increment, decrement, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
