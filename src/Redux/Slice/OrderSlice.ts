// features/orders/ordersSlice.ts
//
// Drop this into your existing Redux store (e.g. store/slices/ordersSlice.ts)
// and add `orders: ordersReducer` to your root reducer.
//
// It assumes a backend with two REST routes backed by MongoDB:
//   GET  /api/orders          -> Order[]            (reads the "orders" collection)
//   POST /api/invoices        -> InvoicePayload      (writes to the "invoices" collection)
//
// Adjust the URLs/field names to match your actual API once it's built —
// everything else (loading/error state, selectors, the component) will keep working.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { sampleOrders } from "../../Data/SampleOrders";
// ---------- Types (mirror your MongoDB documents) ----------

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  _id: string;
  orderNo: string;

  customerName: string;
  billingAddress: string;
  contactEmail: string;

  items: OrderItem[];

  subtotal: number;
  taxRate: number;
  taxAmount: number;
  amount: number;

  status: "PAID" | "PENDING" | "SHIPPED";

  createdAt: string;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

export interface InvoicePayload {
  invoiceNumber: string; // e.g. "INV-2026-9921"
  orderId: string;
  customerName: string;
  billingAddress: string;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  taxRate: number; // e.g. 0.085
  taxAmount: number;
  total: number;
  status: "draft" | "issued";
}

interface OrdersState {
  list: Order[];
  loading: boolean;
  error: string | null;
  invoiceSaving: boolean;
  invoiceError: string | null;
  lastIssuedInvoice: InvoicePayload | null;
}

const initialState: OrdersState = {
  list: [],
  loading: false,
  error: null,
  invoiceSaving: false,
  invoiceError: null,
  lastIssuedInvoice: null,
};

// ---------- Thunks ----------

// export const fetchOrders = createAsyncThunk<Order[]>(
//   "orders/fetchOrders",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await fetch("/api/orders");
//       if (!res.ok) throw new Error(`Failed to fetch orders (${res.status})`);
//       return (await res.json()) as Order[];
//     } catch (err) {
//       return rejectWithValue(
//         err instanceof Error ? err.message : "Unknown error"
//       );
//     }
//   }
// );
export const fetchOrders = createAsyncThunk<Order[]>(
  "orders/fetchOrders",
  async () => {
    return sampleOrders;
  }
);

export const issueInvoice = createAsyncThunk<InvoicePayload, InvoicePayload>(
  "orders/issueInvoice",
  async (invoice, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoice),
      });
      if (!res.ok) throw new Error(`Failed to save invoice (${res.status})`);
      return (await res.json()) as InvoicePayload;
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Unknown error"
      );
    }
  }
);

// ---------- Slice ----------

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearInvoiceStatus(state) {
      state.invoiceError = null;
      state.lastIssuedInvoice = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchOrders.fulfilled,
        (state, action: PayloadAction<Order[]>) => {
          state.loading = false;
          state.list = action.payload;
        }
      )
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? "Failed to load orders";
      })
      .addCase(issueInvoice.pending, (state) => {
        state.invoiceSaving = true;
        state.invoiceError = null;
      })
      .addCase(
        issueInvoice.fulfilled,
        (state, action: PayloadAction<InvoicePayload>) => {
          state.invoiceSaving = false;
          state.lastIssuedInvoice = action.payload;
        }
      )
      .addCase(issueInvoice.rejected, (state, action) => {
        state.invoiceSaving = false;
        state.invoiceError =
          (action.payload as string) ?? "Failed to issue invoice";
      });
  },
});

export const { clearInvoiceStatus } = ordersSlice.actions;
export default ordersSlice.reducer;