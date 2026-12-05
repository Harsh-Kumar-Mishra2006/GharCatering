// src/api/orderApi.ts
import { axiosClient } from "./axiosClient";
import type {
  Order,
  Payment,
  PaymentStatus,
  PlaceOrderPayload,
} from "../types/order.types";

export interface Paged<T> {
  total: number;
  page: number;
  pages: number;
  data: T[]; 
}

const ORDER_BASE = "/orders";
const PAYMENT_BASE = "/payments";

export const orderApi = {
  // ── Customer ────────────────────────────────────────
  placeOrder: (payload: PlaceOrderPayload) =>
    axiosClient
      .post<{ message: string; order: Order }>(ORDER_BASE, payload)
      .then((r) => r.data.order),

  getMyOrders: (page = 1, limit = 10) =>
    axiosClient
      .get<Paged<Order> & { orders: Order[] }>(`${ORDER_BASE}/my-orders`, {
        params: { page, limit },
      })
      .then((r) => r.data),

  getMyOrderById: (id: number) =>
    axiosClient
      .get<{ order: Order }>(`${ORDER_BASE}/my-orders/${id}`)
      .then((r) => r.data.order),

  cancelOrder: (id: number) =>
    axiosClient
      .patch<{ message: string; order: Order }>(`${ORDER_BASE}/my-orders/${id}/cancel`)
      .then((r) => r.data),

  // ── Customer: payment ───────────────────────────────
  uploadScreenshot: (orderId: number, file: File) => {
    const fd = new FormData();
    fd.append("orderId", String(orderId));
    fd.append("screenshot", file);
    return axiosClient
      .post<{
        message: string;
        data: { paymentId: string; paymentStatus: PaymentStatus; orderStatus: string };
      }>(`${PAYMENT_BASE}/upload-screenshot`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data);
  },

  getPaymentStatus: (orderId: number) =>
    axiosClient
      .get<{
        data: {
          paymentId: string;
          amount: string;
          paymentStatus: PaymentStatus;
          orderStatus: string;
          screenshotUrl: string;
          verificationNotes?: string | null;
        };
      }>(`${PAYMENT_BASE}/status/${orderId}`)
      .then((r) => r.data.data),

  // ── Admin ────────────────────────────────────────────
  getAllOrdersAdmin: (params?: { status?: string; page?: number; limit?: number }) =>
    axiosClient
      .get<Paged<Order> & { orders: Order[] }>(`${ORDER_BASE}/admin/all`, { params })
      .then((r) => r.data),

  updateOrderStatusAdmin: (id: number, status: string) =>
    axiosClient
      .patch<{ message: string; order: Order }>(`${ORDER_BASE}/admin/${id}/status`, {
        status,
      })
      .then((r) => r.data),

  getPendingPayments: (page = 1, limit = 20) =>
    axiosClient
      .get<Paged<Payment> & { payments: Payment[] }>(`${PAYMENT_BASE}/admin/pending`, {
        params: { page, limit },
      })
      .then((r) => r.data),

  verifyPayment: (paymentId: string, action: "approve" | "reject", notes?: string) =>
    axiosClient
      .put<{
        message: string;
        data: {
          paymentId: string;
          orderNumber: string;
          paymentStatus: PaymentStatus;
          orderStatus: string;
        };
      }>(`${PAYMENT_BASE}/admin/verify/${paymentId}`, { action, notes })
      .then((r) => r.data),
};