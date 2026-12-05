import { useEffect, useState } from "react";
import { adminOrderApi } from "../../api/adminOrder.api";
import type { Order } from "../../types/order.types";

interface Props {
  order: Order;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AssignChefModal({ order, onClose, onSuccess }: Props) {
  const [chefs, setChefs] = useState<any[]>([]);
  const [selectedChef, setSelectedChef] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminOrderApi.getAvailableChefs().then(setChefs).catch(console.error);
  }, []);

  const handleAssign = async () => {
    if (!selectedChef) return;
    setLoading(true);
    try {
      await adminOrderApi.assignChef(order.id, Number(selectedChef), notes);
      onSuccess();
      onClose();
    } catch (err) {
      alert("Failed to assign chef");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-4">
          Assign Chef to Order #{order.orderNumber}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Chef
            </label>
            <select
              value={selectedChef}
              onChange={(e) => setSelectedChef(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="">-- Choose a chef --</option>
              {chefs.map((chef) => (
                <option key={chef.id} value={chef.id}>
                  {chef.name} ({chef.activeOrders} active orders)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Notes (Optional)
            </label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="E.g., Rush order, handle carefully"
            />
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-50 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleAssign}
              disabled={!selectedChef || loading}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Assigning..." : "Assign Chef"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
