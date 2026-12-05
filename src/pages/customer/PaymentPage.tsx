import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { orderApi } from "../../api/order.api";
import type { ApiErrorShape } from "../../types/api.types";
import type { Order } from "../../types/order.types";

/**
 * File: public/payment-qr.jpg
 * Served by Vite at `/payment-qr.jpg`
 */
const QR_SRC = "/payment-qr.jpg";

export default function PaymentPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const id = Number(orderId);

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  // Fetch order
  useEffect(() => {
    if (!id) return;
    orderApi
      .getMyOrderById(id)
      .then((o) => {
        if (o.paymentStatus === "paid") {
          navigate(`/order-confirmation/${o.id}`, { replace: true });
          return;
        }
        setOrder(o);
      })
      .catch((err) =>
        setError((err as ApiErrorShape).message || "Order not found"),
      )
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(f.type)) {
      setError("Please upload a JPG, PNG or WEBP image");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("Image must be under 5 MB");
      return;
    }
    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    if (!file) return setError("Please attach the payment screenshot");
    setError(null);
    setSubmitting(true);
    try {
      await orderApi.uploadScreenshot(order.id, file);
      setUploaded(true);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Upload failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="py-16 text-center text-slate-500">Loading order…</div>
    );
  if (error && !order)
    return <div className="py-16 text-center text-rose-600">{error}</div>;
  if (!order) return null;

  if (uploaded) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl">🧾</div>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Screenshot submitted
        </h1>
        <p className="mt-2 text-slate-600">
          Your payment for order <strong>#{order.orderNumber}</strong> is under
          review. You'll see the update in <em>My Orders</em>.
        </p>
        <div className="mt-6 flex gap-2 justify-center">
          <button
            onClick={() => navigate("/my-orders")}
            className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
          >
            My Orders
          </button>
          <button
            onClick={() => navigate(`/order-confirmation/${order.id}`)}
            className="px-4 py-2 rounded-xl bg-cta-gradient text-white font-semibold hover:shadow-glow"
          >
            View status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-6">
        <p className="text-sm text-slate-500">
          Order <span className="font-mono">#{order.orderNumber}</span>
        </p>
        <h1 className="text-3xl font-display font-bold text-slate-900">
          Complete Payment
        </h1>
        <p className="text-slate-600 mt-1">
          Scan the QR, pay <strong>₹{order.totalAmount}</strong>, then upload
          the screenshot below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* QR side */}
        <div className="rounded-2xl border bg-white p-6 text-center">
          <h2 className="font-semibold text-slate-900">Scan & Pay</h2>
          <div className="mt-4 inline-block rounded-xl border-4 border-slate-100 p-2 bg-white">
            <img
              src={QR_SRC}
              alt="Payment QR"
              className="w-64 h-64 object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "data:image/svg+xml;utf8," +
                  encodeURIComponent(
                    `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><rect width='100%' height='100%' fill='#f1f5f9'/><text x='50%' y='50%' text-anchor='middle' font-family='sans-serif' font-size='14' fill='#64748b'>QR not found\nput public/payment-qr.jpg</text></svg>`,
                  );
              }}
            />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Amount: <strong>₹{order.totalAmount}</strong>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            After paying, take a screenshot and upload on the right →
          </p>
        </div>

        {/* Upload side */}
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border bg-white p-6 space-y-4"
        >
          <h2 className="font-semibold text-slate-900">Upload Payment Proof</h2>

          <label className="block">
            <div className="rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center cursor-pointer hover:border-blue-400 transition">
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="mx-auto max-h-64 rounded-xl object-contain"
                />
              ) : (
                <>
                  <div className="text-4xl">📎</div>
                  <p className="text-sm text-slate-600 mt-2">
                    Click to choose a screenshot (JPG/PNG/WEBP, ≤ 5 MB)
                  </p>
                </>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onFile}
                className="hidden"
              />
            </div>
          </label>

          {file && (
            <p className="text-xs text-slate-500 truncate">
              Selected: <span className="font-mono">{file.name}</span>
            </p>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-rose-700 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !file}
            className="w-full py-3 rounded-xl font-semibold text-white bg-cta-gradient hover:shadow-glow transition disabled:opacity-60"
          >
            {submitting ? "Uploading…" : "Submit Payment Screenshot"}
          </button>
        </form>
      </div>
    </div>
  );
}
