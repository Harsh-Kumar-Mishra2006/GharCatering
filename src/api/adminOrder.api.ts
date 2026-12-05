import { axiosClient } from './axiosClient';
import type { Order } from '../types/order.types';

export const adminOrderApi = {
  getUnassignedOrders: () =>
    axiosClient.get<{ orders: Order[] }>('/admin/orders/unassigned').then((r) => r.data.orders),

  getAvailableChefs: () =>
    axiosClient.get<{ chefs: any[] }>('/admin/chefs/available').then((r) => r.data.chefs),

  assignChef: (orderId: number, chefId: number, notes?: string) =>
    axiosClient.put(`/admin/orders/${orderId}/assign-chef`, { chefId, notes }).then((r) => r.data),
};