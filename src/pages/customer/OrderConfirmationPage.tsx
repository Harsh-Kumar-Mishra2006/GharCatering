import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { orderApi } from "../../api/order.api";
import type { Order } from "../../types/order.types";

const STATUS_LABEL: Record<string, string> = {
  pending_payment: "Awaiting payment",
  payment_under_review: "Payment under review",
  awaiting_chef_assignment: "Confirmed — assigning chef",
  confirmed: "Confirmed",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
  payment_rejected: "Payment rejected",
  disputed: "Disputed",
};

const STATUS_COLOR: Record<string, string> = {
  pending_payment: "bg-amber-50 text-amber-700 border-amber-200",
  payment_under_review: "bg-blue-50 text-blue-700 border-blue-200",
  awaiting_chef_assignment: "bg-blue-50 text-blue-700 border-blue-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  preparing: "bg-indigo-50 text-indigo-700 border-indigo-200",
  out_for_delivery: "bg-violet-50 text-violet-700 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-slate-100 text-slate-600 border-slate-200",
  payment_rejected: "bg-rose-50 text-rose-700 border-rose-200",
  disputed: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const id = Number(orderId);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () =>
    orderApi
      .getMyOrderById(id)
      .then(setOrder)
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));

  useEffect(() => {
    if (!id) return;
    load();
    const t = setInterval(() => {
      // poll until final
      setOrder((cur) => {
        if (
          cur &&
          ["delivered", "cancelled", "payment_rejected"].includes(cur.status)
        ) {
          return cur;
        }
        load();
        return cur;
      });
    }, 8000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading)
    return <div className="py-16 text-center text-slate-500">Loading…</div>;
  if (!order)
    return (
      <div className="py-16 text-center text-rose-600">Order not found</div>
    );

  const badge =
    STATUS_COLOR[order.status] ??
    "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold text-slate-900">
        Order #{order.orderNumber}
      </h1>

      <div
        className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 border text-sm font-semibold ${badge}`}
      >
        {STATUS_LABEL[order.status] ?? order.status}
      </div>

      <div className="mt-6 rounded-2xl border bg-white p-5 space-y-3">
        <h2 className="font-semibold text-slate-900">Items</h2>
        {order.items?.map((it) => (
          <div key={it.id} className="flex justify-between text-sm">
            <span className="text-slate-700">
              {it.name} × {it.quantity}
            </span>
            <span className="font-medium text-slate-900">
              ₹{Number(it.lineTotal).toFixed(0)}
            </span>
          </div>
        ))}
        <div className="border-t pt-3 space-y-1 text-sm">
          <Row
            label="Subtotal"
            value={`₹${Number(order.subtotal).toFixed(0)}`}
          />
          <Row
            label="Delivery"
            value={`₹${Number(order.deliveryFee).toFixed(0)}`}
          />
          <Row
            label="Convenience"
            value={`₹${Number(order.convenienceFee).toFixed(0)}`}
          />
          <div className="flex justify-between font-bold text-slate-900 pt-1">
            <span>Total</span>
            <span>₹{Number(order.totalAmount).toFixed(0)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border bg-white p-5">
        <h2 className="font-semibold text-slate-900">Delivery</h2>
        <p className="text-sm text-slate-700 mt-1 whitespace-pre-line">
          {order.deliveryAddress}
        </p>
        <p className="text-sm text-slate-500 mt-1">📞 {order.contactPhone}</p>
      </div>

      <div className="mt-6 flex gap-2">
        <Link
          to="/menu"
          className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
        >
          Back to Menu
        </Link>
        <Link
          to="/my-orders"
          className="px-4 py-2 rounded-xl bg-cta-gradient text-white font-semibold hover:shadow-glow"
        >
          My Orders
        </Link>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-slate-600">
      <span>{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}
