// src/pages/chef/ChefOrdersPage.tsx
import { useEffect, useState } from "react";
import { chefOrderApi } from "../../api/chefOrder.api";
import type { Order } from "../../types/order.types";
import type { ApiErrorShape } from "../../types/api.types";

const STATUS_BADGES: Record<string, string> = {
  chef_assigned: "bg-amber-100 text-amber-700",
  preparing: "bg-blue-100 text-blue-700",
  out_for_delivery: "bg-purple-100 text-purple-700",
  delivered: "bg-emerald-100 text-emerald-700",
};

export default function ChefOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await chefOrderApi.getMyOrders();
      setOrders(data);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId: number, newStatus: string) => {
    try {
      await chefOrderApi.updateStatus(orderId, newStatus);
      loadOrders(); // Refresh the list
    } catch (err) {
      alert((err as ApiErrorShape).message || "Failed to update status");
    }
  };

  if (loading)
    return (
      <div className="p-12 text-center text-slate-500">
        Loading your orders...
      </div>
    );
  if (error)
    return <div className="p-12 text-center text-rose-600">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">
        Chef Dashboard
      </h1>
      <p className="text-slate-500 mb-8">Manage the orders assigned to you.</p>

      <div className="space-y-6">
        {orders.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
            <p className="text-slate-500">No orders assigned to you yet.</p>
          </div>
        )}

        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden"
          >
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Order #{order.orderNumber}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <span
                className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${STATUS_BADGES[order.status] || "bg-slate-100"}`}
              >
                {order.status.replace(/_/g, " ")}
              </span>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-slate-700 mb-2">
                  Items to Prepare
                </h4>
                <ul className="space-y-2">
                  {order.items?.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between text-sm bg-blue-50/50 p-2 rounded-lg text-slate-700"
                    >
                      <span className="font-bold">{item.quantity}x</span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-slate-700 mb-2">
                  Delivery Details
                </h4>
                <div className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl space-y-2">
                  <p>
                    <strong>Name:</strong> {order.customerSnapshot?.name}
                  </p>
                  <p>
                    <strong>Phone:</strong> {order.contactPhone}
                  </p>
                  <p>
                    <strong>Address:</strong> {order.deliveryAddress}
                  </p>
                </div>

                {/* Action Buttons based on current status */}
                <div className="mt-4 flex gap-2">
                  {order.status === "chef_assigned" && (
                    <button
                      onClick={() => updateStatus(order.id, "preparing")}
                      className="w-full py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
                    >
                      Start Preparing
                    </button>
                  )}
                  {order.status === "preparing" && (
                    <button
                      onClick={() => updateStatus(order.id, "out_for_delivery")}
                      className="w-full py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
                    >
                      Out for Delivery
                    </button>
                  )}
                  {order.status === "out_for_delivery" && (
                    <button
                      onClick={() => updateStatus(order.id, "delivered")}
                      className="w-full py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700"
                    >
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
