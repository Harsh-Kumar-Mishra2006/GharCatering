// src/types/order.types.ts
import type { User } from "./auth.types"; // Assuming you have a basic User type

export type OrderStatus =
  | "pending_payment"
  | "payment_under_review"
  | "confirmed"
  | "awaiting_chef_assignment"
  | "chef_assigned"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "payment_rejected"
  | "disputed"
  | "not_delivered";

export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "rejected";

export interface OrderItem {
  id: number;
  orderId: number;
  foodItemId: number;
  name: string;
  priceAtOrder: string;
  quantity: number;
  lineTotal: string;
}

export interface CustomerSnapshot {
  id: number;
  name: string;
  email: string;
  phone: string | null;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerId: number;
  chefId: number | null;
  chef?: User | null; // Populated when admin fetches details
  chefAssignedAt?: string | null;
  customerSnapshot: CustomerSnapshot;
  deliveryAddress: string;
  contactPhone: string;
  subtotal: string;
  deliveryFee: string;
  convenienceFee: string;
  totalAmount: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  customerNotes?: string | null;
  adminNotes?: string | null;
  items?: OrderItem[];
  customer?: { id: number; name: string; email: string; phone: string | null };
  payment?: Payment | null;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: number;
  paymentId: string;
  orderId: number;
  customerId: number;
  amount: string;
  paymentStatus: "pending" | "paid" | "rejected";
  screenshotUrl: string;
  screenshotPublicId: string;
  screenshotFileName?: string | null;
  verifiedBy?: number | null;
  verifiedAt?: string | null;
  verificationNotes?: string | null;
  order?: {
    id: number;
    orderNumber: string;
    customerSnapshot: CustomerSnapshot;
    status: OrderStatus;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PlaceOrderPayload {
  items: { foodItemId: number; quantity: number }[];
  deliveryAddress: string;
  contactPhone: string;
  customerNotes?: string;
}