import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  IErrorResponse,
  IProduct,
  IProductResponse,
  IProductUpdate,
  ProductInput,
} from "../types/product.types";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  tagTypes: ["Products"],
  endpoints: (build) => ({
    getProducts: build.query<IProduct[], void>({
      query: () => "products",
      transformResponse: (response: IProductResponse) => response.products,
      transformErrorResponse: (response: IErrorResponse) => ({
        status: response.status,
        message: response.data.message || "Помилка завантаження продуктів",
      }),
      providesTags: ["Products"],
      keepUnusedDataFor: 600,
    }),

    addProduct: build.mutation<IProduct, ProductInput>({
      query: (newProduct) => ({
        url: `products/add`,
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: [{ type: "Products" }],
      transformErrorResponse: (response: IErrorResponse) => ({
        status: response.status,
        message: response.data.message || "Помилка додавання продукта",
      }),
    }),

    updateProduct: build.mutation<IProduct, IProductUpdate>({
      query: ({ id, product }) => ({
        url: `products/${id}`,
        method: "PUT",
        body: product,
      }),
      invalidatesTags: ["Products"],
      transformErrorResponse: (response: IErrorResponse) => ({
        status: response.status,
        message: response.data.message || "Помилка оновлення продукту",
      }),
    }),

    deleteProduct: build.mutation<void, number>({
      query: (id) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
      transformErrorResponse: (response: IErrorResponse) => ({
        status: response.status,
        message: response.data.message || "Помилка видалення продукту",
      }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
