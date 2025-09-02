import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { cartSlice, CartState } from "./cartSlice";

// Load from localStorage
const loadCartFromLocalStorage = (): CartState => {
  if (typeof window === "undefined") {
    return { cartItems: [] }; // SSR: return default state
  }

  try {
    const serialized = localStorage.getItem("cart");
    if (serialized === null) return { cartItems: [] };
    return JSON.parse(serialized);
  } catch (e) {
    console.warn("Failed to parse cart from localStorage", e);
    return { cartItems: [] };
  }
};


// Save to localStorage
const saveCartToLocalStorage = (state: CartState) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("cart", serialized);
  } catch (e) {
    console.warn("Failed to save cart to localStorage", e);
  }
};

const preloadedState = {
  cart: loadCartFromLocalStorage(),
};

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
  preloadedState,
});

// Save to localStorage on state change
store.subscribe(() => {
  saveCartToLocalStorage(store.getState().cart);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
