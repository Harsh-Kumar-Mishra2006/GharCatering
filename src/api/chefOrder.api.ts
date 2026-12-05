import { axiosClient } from './axiosClient';
import type { Order } from '../types/order.types';

export const chefOrderApi = {
  // Get orders assigned specifically to this chef
  getMyOrders: () =>
    axiosClient.get<{ orders: Order[] }>('/chef/my-orders').then((r) => r.data.orders),

  // Update status (preparing -> out_for_delivery -> delivered)
  updateStatus: (orderId: number, status: string) =>
    axiosClient.patch(`/chef/orders/${orderId}/status`, { status }).then((r) => r.data),
};