import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/hooks";
import { orderApi } from "../api/order.api";
import type { ApiErrorShape } from "../types/api.types";

interface BuyNowItem {
  foodItemId: number;
  name: string;
  price: number;
  imageUrl?: string | null;
  isVeg?: boolean;
}

const DELIVERY_FEE = 30;
const CONVENIENCE_FEE_PERCENT = 2;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const buyNow = (location.state as { buyNow?: BuyNowItem } | null)?.buyNow;

  // Guard: if page reloaded / direct visit, send back to menu
  if (!buyNow) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <p className="text-slate-600">No item selected.</p>
        <button
          onClick={() => navigate("/menu")}
          className="mt-4 px-4 py-2 bg-cta-gradient text-white rounded-xl font-semibold"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address ?? "");
  const [contactPhone, setContactPhone] = useState(user?.phone ?? "");
  const [customerNotes, setCustomerNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = useMemo(
    () => buyNow.price * quantity,
    [buyNow.price, quantity],
  );
  const convenienceFee = Math.round(subtotal * (CONVENIENCE_FEE_PERCENT / 100));
  const total = subtotal + DELIVERY_FEE + convenienceFee;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!deliveryAddress.trim())
      return setError("Delivery address is required");
    if (!contactPhone.trim()) return setError("Contact phone is required");
    if (quantity < 1) return setError("Quantity must be at least 1");

    setSubmitting(true);
    try {
      const order = await orderApi.placeOrder({
        items: [{ foodItemId: buyNow.foodItemId, quantity }],
        deliveryAddress: deliveryAddress.trim(),
        contactPhone: contactPhone.trim(),
        customerNotes: customerNotes.trim() || undefined,
      });
      navigate(`/payment/${order.id}`, { replace: true });
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold text-slate-900">
        Checkout
      </h1>
      <p className="text-slate-500 mt-1">
        Review your item and share delivery details.
      </p>

      <form onSubmit={onSubmit} className="mt-8 grid md:grid-cols-5 gap-6">
        {/* Left: item + delivery */}
        <div className="md:col-span-3 space-y-6">
          {/* Item */}
          <div className="rounded-2xl border bg-white p-4 flex gap-4">
            <div className="w-24 h-24 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden">
              {buyNow.imageUrl ? (
                <img
                  src={buyNow.imageUrl}
                  alt={buyNow.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                  No Image
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-bold text-slate-900">{buyNow.name}</h3>
                <span className="text-blue-600 font-bold">₹{buyNow.price}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {buyNow.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm text-slate-600">Plates:</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg border border-slate-200 font-bold"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-16 text-center rounded-lg border border-slate-200 py-1"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-lg border border-slate-200 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="rounded-2xl border bg-white p-4 space-y-4">
            <h2 className="font-semibold text-slate-900">Delivery Details</h2>

            <label className="block">
              <span className="text-sm text-slate-700">Delivery Address</span>
              <textarea
                rows={3}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                placeholder="Flat, street, city, PIN"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-700">Contact Phone</span>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                placeholder="9876543210"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-700">Notes (optional)</span>
              <textarea
                rows={2}
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                placeholder="e.g. less spicy, no onion"
              />
            </label>
          </div>
        </div>

        {/* Right: summary */}
        <aside className="md:col-span-2 h-fit rounded-2xl border bg-white p-5 sticky top-4">
          <h2 className="font-semibold text-slate-900">Order Summary</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <Row
              label={`Subtotal (${quantity} × ₹${buyNow.price})`}
              value={`₹${subtotal}`}
            />
            <Row label="Delivery fee" value={`₹${DELIVERY_FEE}`} />
            <Row
              label={`Convenience (${CONVENIENCE_FEE_PERCENT}%)`}
              value={`₹${convenienceFee}`}
            />
            <div className="border-t pt-2 flex justify-between font-bold text-slate-900">
              <dt>Total</dt>
              <dd>₹{total}</dd>
            </div>
          </dl>

          {error && (
            <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-rose-700 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full py-3 rounded-xl font-semibold text-white bg-cta-gradient hover:shadow-glow transition disabled:opacity-60"
          >
            {submitting ? "Placing order…" : "Continue to Payment"}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-slate-600">
      <dt>{label}</dt>
      <dd className="font-medium text-slate-800">{value}</dd>
    </div>
  );
}
