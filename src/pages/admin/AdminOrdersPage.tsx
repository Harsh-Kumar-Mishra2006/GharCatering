// src/pages/admin/AdminOrdersPage.tsx
import { useCallback, useEffect, useState } from "react";
import { orderApi } from "../../api/order.api";
import type { ApiErrorShape } from "../../types/api.types";
import type { Order, Payment } from "../../types/order.types";
import AssignChefModal from "../../components/modals/AssignChefModal";

const STATUS_LABEL: Record<string, string> = {
  pending_payment: "Awaiting Payment",
  payment_under_review: "Under Review",
  awaiting_chef_assignment: "Confirmed (Unassigned)",
  chef_assigned: "Chef Assigned",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
  payment_rejected: "Payment rejected",
  disputed: "Disputed",
};

type Tab = "payments" | "orders";

export default function AdminOrdersPage() {
  const [tab, setTab] = useState<Tab>("payments");

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Orders & Payments</h1>
        <p className="text-sm text-slate-500">
          Verify payments and assign chefs to confirmed orders.
        </p>
      </div>

      <div className="inline-flex rounded-xl bg-slate-100 p-1">
        <TabBtn active={tab === "payments"} onClick={() => setTab("payments")}>
          💳 Pending Payments
        </TabBtn>
        <TabBtn active={tab === "orders"} onClick={() => setTab("orders")}>
          📦 All Orders
        </TabBtn>
      </div>

      {tab === "payments" ? <PendingPaymentsPanel /> : <AllOrdersPanel />}
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-white text-blue-700 shadow-sm"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

// ─────────────────────────────────────────────────────────
function PendingPaymentsPanel() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(() => {
    setLoading(true);
    orderApi
      .getPendingPayments()
      .then((r) => setPayments(r.payments))
      .catch((err) => setError((err as ApiErrorShape).message || "Failed"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const decide = async (paymentId: string, action: "approve" | "reject") => {
    setActionId(paymentId);
    try {
      await orderApi.verifyPayment(paymentId, action, notes[paymentId]);
      load();
    } catch (err) {
      alert((err as ApiErrorShape).message || "Action failed");
    } finally {
      setActionId(null);
    }
  };

  if (loading)
    return <div className="py-10 text-center text-slate-500">Loading…</div>;
  if (error)
    return (
      <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-rose-700 text-sm">
        {error}
      </div>
    );

  if (payments.length === 0)
    return (
      <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
        No pending payments 🎉
      </div>
    );

  return (
    <div className="space-y-4">
      {payments.map((p) => (
        <div key={p.id} className="rounded-2xl border bg-white p-4 md:p-5">
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href={p.screenshotUrl}
              target="_blank"
              rel="noreferrer"
              className="block w-full md:w-40 h-40 rounded-xl overflow-hidden border bg-slate-50"
            >
              <img
                src={p.screenshotUrl}
                alt="payment screenshot"
                className="w-full h-full object-cover"
              />
            </a>

            <div className="flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-400 font-mono">
                    #{p.order?.orderNumber ?? "—"}
                  </p>
                  <p className="text-lg font-semibold text-slate-900 mt-0.5">
                    ₹{Number(p.amount).toFixed(0)}
                  </p>
                </div>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">
                    {p.order?.customerSnapshot?.name ?? "Customer"}
                  </p>
                  <p>{p.order?.customerSnapshot?.phone ?? ""}</p>
                </div>
              </div>

              <input
                value={notes[p.paymentId] ?? ""}
                onChange={(e) =>
                  setNotes((n) => ({ ...n, [p.paymentId]: e.target.value }))
                }
                placeholder="Optional note (visible to customer on rejection)"
                className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  disabled={actionId === p.paymentId}
                  onClick={() => decide(p.paymentId, "approve")}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50"
                >
                  ✓ Approve
                </button>
                <button
                  disabled={actionId === p.paymentId}
                  onClick={() => decide(p.paymentId, "reject")}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 disabled:opacity-50"
                >
                  ✕ Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
function AllOrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("");

  // Modal state
  const [assignModalOrder, setAssignModalOrder] = useState<Order | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    orderApi
      .getAllOrdersAdmin(statusFilter ? { status: statusFilter } : undefined)
      .then((r) => setOrders(r.orders))
      .catch((err) => setError((err as ApiErrorShape).message || "Failed"))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(load, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-sm text-slate-600">Filter</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          {Object.keys(STATUS_LABEL).map((k) => (
            <option key={k} value={k}>
              {STATUS_LABEL[k]}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-10 text-center text-slate-500">Loading…</div>
      ) : error ? (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-rose-700 text-sm">
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
          No orders.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3 text-left">Order</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-right">Total</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50 align-top">
                  <td className="p-3">
                    <p className="font-mono text-xs text-slate-400">
                      #{o.orderNumber}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {new Date(o.createdAt).toLocaleString()}
                    </p>
                  </td>
                  <td className="p-3">
                    <p className="font-semibold text-slate-900">
                      {o.customerSnapshot?.name ?? o.customer?.name}
                    </p>
                    <p className="text-xs text-slate-500">{o.contactPhone}</p>
                    <p className="text-xs text-slate-400 max-w-[220px]">
                      {o.deliveryAddress}
                    </p>
                  </td>
                  <td className="p-3">
                    <ul className="text-xs text-slate-700 space-y-0.5">
                      {o.items?.map((it) => (
                        <li key={it.id}>
                          {it.name} × {it.quantity}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-3 text-right font-semibold text-slate-900">
                    ₹{Number(o.totalAmount).toFixed(0)}
                  </td>
                  <td className="p-3">
                    <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                      {STATUS_LABEL[o.status] ?? o.status}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">
                      payment: {o.paymentStatus}
                    </p>
                  </td>
                  <td className="p-3 text-right">
                    {/* Show Assign Chef button if payment is approved but no chef is assigned yet */}
                    {o.status === "awaiting_chef_assignment" && (
                      <button
                        onClick={() => setAssignModalOrder(o)}
                        className="mb-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold hover:bg-blue-200 block w-full"
                      >
                        Assign Chef
                      </button>
                    )}

                    {/* Show assigned chef name if there is one */}
                    {o.chef && (
                      <p className="text-xs text-slate-600 mb-1 font-semibold">
                        Chef: {o.chef.name}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Render the Modal */}
      {assignModalOrder && (
        <AssignChefModal
          order={assignModalOrder}
          onClose={() => setAssignModalOrder(null)}
          onSuccess={load} // Reload the table to show the assigned chef
        />
      )}
    </div>
  );
}
