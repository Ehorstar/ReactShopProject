import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ICart } from "../types/cart.types";
import type { RootState } from "./store";

interface ICartStore {
  entity: ICart | null;
}

const initialState: ICartStore = {
  entity: null,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{
        id: number;
        title: string;
        price: number;
        quantity?: number;
        discountPercentage: number;
        thumbnail: string;
      }>
    ) => {
      const {
        id,
        title,
        price,
        quantity = 1,
        discountPercentage,
        thumbnail,
      } = action.payload;

      if (!state.entity) {
        state.entity = {
          id: 1,
          products: [],
          total: 0,
          discountedTotal: 0,
          userId: 1,
          totalProducts: 0,
          totalQuantity: 0,
        };
      }

      const existingProduct = state.entity.products.find(
        (product) => product.id === id
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
        existingProduct.total =
          existingProduct.price * existingProduct.quantity;
        existingProduct.discountedTotal =
          existingProduct.total *
          (1 - existingProduct.discountPercentage / 100);
      } else {
        const total = price * quantity;
        const discountedTotal = total * (1 - discountPercentage / 100);

        state.entity.products.push({
          id,
          title,
          price,
          quantity,
          total,
          discountPercentage,
          discountedTotal,
          thumbnail,
          description: "",
        });

        state.entity.totalProducts += 1;
      }

      state.entity.total += price * quantity;
      state.entity.discountedTotal +=
        price * quantity * (1 - discountPercentage / 100);
      state.entity.totalQuantity += quantity;
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      if (state.entity) {
        const productId = action.payload;
        const product = state.entity.products.find(
          (product) => product.id === productId
        );
        if (product) {
          state.entity.products = state.entity.products.filter(
            (product) => product.id !== productId
          );
          state.entity.total -= product.total;
          state.entity.discountedTotal -= product.discountedTotal;
          state.entity.totalQuantity -= product.quantity;
          state.entity.totalProducts -= 1;

          if (!state.entity.products.length) {
            state.entity.total = 0;
            state.entity.discountedTotal = 0;
          }
        }
      }
    },

    clearCart: (state) => {
      if (state.entity) {
        state.entity.products = [];
        state.entity.total = 0;
        state.entity.discountedTotal = 0;
        state.entity.totalProducts = 0;
        state.entity.totalQuantity = 0;
      }
    },
  },
});

const { reducer: cartReducer, actions } = cartSlice;

export const getCart = (state: RootState) => state.cart.entity;
export const { addToCart, removeFromCart, clearCart } = actions;

export default cartReducer;
