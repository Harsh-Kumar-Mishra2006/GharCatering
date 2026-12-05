import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../api/order.api";
import type { ApiErrorShape } from "../../types/api.types";
import type { Order } from "../../types/order.types";

const SHORT_LABEL: Record<string, string> = {
  pending_payment: "Awaiting Payment",
  payment_under_review: "Under Review",
  awaiting_chef_assignment: "Confirmed",
  confirmed: "Confirmed",
  preparing: "Preparing",
  out_for_delivery: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
  payment_rejected: "Payment rejected",
  disputed: "Disputed",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    orderApi
      .getMyOrders()
      .then((r) => setOrders(r.orders))
      .catch((err) => setError((err as ApiErrorShape).message || "Failed"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const cancel = async (id: number) => {
    if (!confirm("Cancel this order?")) return;
    try {
      await orderApi.cancelOrder(id);
      load();
    } catch (err) {
      alert((err as ApiErrorShape).message || "Failed to cancel");
    }
  };

  if (loading)
    return <div className="py-16 text-center text-slate-500">Loading…</div>;
  if (error)
    return <div className="py-16 text-center text-rose-600">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold text-slate-900">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-slate-500">
          No orders yet.{" "}
          <Link
            to="/menu"
            className="text-blue-600 font-semibold hover:underline"
          >
            Browse menu →
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((o) => {
            const canPay = o.status === "pending_payment";
            const canCancel = [
              "pending_payment",
              "payment_under_review",
            ].includes(o.status);

            return (
              <div key={o.id} className="rounded-2xl border bg-white p-5">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-xs text-slate-400 font-mono">
                      #{o.orderNumber}
                    </p>
                    <p className="text-lg font-semibold text-slate-900 mt-0.5">
                      {SHORT_LABEL[o.status] ?? o.status}
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {new Date(o.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="font-bold text-slate-900">
                      ₹{Number(o.totalAmount).toFixed(0)}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 text-sm text-slate-700 space-y-1">
                  {o.items?.map((it) => (
                    <li key={it.id} className="flex justify-between">
                      <span>
                        {it.name} × {it.quantity}
                      </span>
                      <span>₹{Number(it.lineTotal).toFixed(0)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2">
                  {canPay && (
                    <Link
                      to={`/payment/${o.id}`}
                      className="px-3 py-1.5 rounded-lg bg-cta-gradient text-white text-xs font-semibold"
                    >
                      Complete Payment
                    </Link>
                  )}
                  {o.status === "payment_under_review" && (
                    <Link
                      to={`/order-confirmation/${o.id}`}
                      className="px-3 py-1.5 rounded-lg border border-blue-200 text-blue-700 text-xs font-semibold"
                    >
                      Track Status
                    </Link>
                  )}
                  {canCancel && (
                    <button
                      onClick={() => cancel(o.id)}
                      className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
