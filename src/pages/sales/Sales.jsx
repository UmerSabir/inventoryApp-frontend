import { useEffect, useState } from "react";
import {
  fetchSales,
  createSale,
  updateSale,
  deleteSale
} from "../../services/sale.service";
import { fetchItems } from "../../services/item.service";
import useAuthStore from "../../store/authStore";



function Sales() {
  const { user } = useAuthStore();
  const role = user?.role;

  const canViewSales = role === "OWNER" || role === "MANAGER";
  const canEditSales = role === "OWNER" || role === "MANAGER";
  const canDeleteSales = role === "OWNER";

  const [sales, setSales] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddSale, setShowAddSale] = useState(false);

  const [editingSale, setEditingSale] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formData, setFormData] = useState({
    itemId: "",
    customerName: "",
    quantitySold: "",
    sellingPrice: ""
  });

  const loadSales = async () => {
    try {
      const data = await fetchSales();
      setSales(data);
    } catch {
      setError("Failed to load sales.");
    } finally {
      setLoading(false);
    }
  };

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
    } catch {
      setError("Failed to load items.");
    }
  };

  useEffect(() => {
    loadItems();
    if (canViewSales) {
      loadSales();
    } else {
      setLoading(false);
    }
  }, [role]);

  const startEdit = (sale) => {
    setEditingSale(sale);
    setFormData({
      customerName: sale.customerName,
      quantitySold: sale.quantitySold,
      sellingPrice: sale.sellingPrice
    });
  };

  const submitEdit = async (e) => {
    e.preventDefault();

    await updateSale(editingSale._id, {
      customerName: formData.customerName,
      quantitySold: Number(formData.quantitySold),
      sellingPrice: Number(formData.sellingPrice)
    });

    setEditingSale(null);
    loadSales();
  };

  const confirmDelete = async () => {
    await deleteSale(deleteTarget._id);
    setDeleteTarget(null);
    loadSales();
  };

  if (loading) {
    return <div className="text-gray-400">Loading sales…</div>;
  }

  return (
    <div> 
        <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Sales</h1>

        {(role === "OWNER" || role === "MANAGER" || role === "STAFF") && (
            <button
            onClick={() => setShowAddSale(true)}
            className="rounded-md bg-primary px-4 py-2 text-sm text-white"
            >
            Add Sale
            </button>
        )}
        </div>

      {/* STAFF info message */}
      {!canViewSales && (
        <div className="mt-6 rounded-md border border-border bg-surface p-4 text-sm text-gray-400">
          You can create sales, but you are not allowed to view sales history.
        </div>
      )}

      {canViewSales && (
        <div className="mt-6 overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-surface text-gray-400">
              <tr>
                <th className="px-4 py-2 text-left">Item</th>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Qty</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Profit</th>
                {(canEditSales || canDeleteSales) && (
                  <th className="px-4 py-2 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale._id} className="border-t border-border">
                  <td className="px-4 py-2">{sale.itemId?.name}</td>
                  <td className="px-4 py-2">{sale.customerName}</td>
                  <td className="px-4 py-2">{sale.quantitySold}</td>
                  <td className="px-4 py-2">{sale.sellingPrice}</td>
                  <td className="px-4 py-2">{sale.profit}</td>

                  {(canEditSales || canDeleteSales) && (
                    <td className="px-4 py-2 flex gap-3">
                      {canEditSales && (
                        <button
                          className="text-primary hover:underline"
                          onClick={() => startEdit(sale)}
                        >
                          Edit
                        </button>
                      )}
                      {canDeleteSales && (
                        <button
                          className="text-red-400 hover:underline"
                          onClick={() => setDeleteTarget(sale)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}

              {sales.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-6 text-center text-gray-400"
                  >
                    No sales recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

            {showAddSale && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60">
            <form
            onSubmit={async (e) => {
                e.preventDefault();
                setError("");

                if (!formData.itemId) {
                  setError("Please select an item");
                  return;
                }

                if (!formData.quantitySold || formData.quantitySold <= 0) {
                  setError("Quantity sold must be at least 1");
                  return;
                }

                if (!formData.sellingPrice || formData.sellingPrice < 0) {
                  setError("Selling price cannot be negative");
                  return;
                }

                try {
                  await createSale({
                    itemId: formData.itemId,
                    customerName: formData.customerName || "Walk-in Customer",
                    quantitySold: Number(formData.quantitySold),
                    sellingPrice: Number(formData.sellingPrice)
                  });

                  setShowAddSale(false);
                  setFormData({
                    itemId: "",
                    customerName: "",
                    quantitySold: "",
                    sellingPrice: ""
                  });
                  loadSales();
                } catch (err) {
                  setError(err.response?.data?.message || "Failed to add sale");
                }
            }}
            className="w-full max-w-sm rounded-lg bg-surface p-6"
            >
            <h2 className="text-lg font-semibold">Add Sale</h2>

            {error && (
              <div className="mt-3 rounded-md bg-red-500/20 px-3 py-2 text-sm text-red-400">
                {error}
              </div>
            )}

            <select
                required
                value={formData.itemId}
                onChange={(e) =>
                setFormData({ ...formData, itemId: e.target.value })
                }
                className="mt-4 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            >
              <option value="">Select Item</option>
              {items.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} (Stock: {item.quantity})
                </option>
              ))}
            </select>

            <input
                type="text"
                placeholder="Customer Name (optional)"
                value={formData.customerName}
                onChange={(e) =>
                setFormData({ ...formData, customerName: e.target.value })
                }
                className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <input
                type="number"
                placeholder="Quantity Sold"
                min="1"
                required
                value={formData.quantitySold}
                onChange={(e) =>
                setFormData({ ...formData, quantitySold: e.target.value })
                }
                className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <input
                type="number"
                placeholder="Selling Price"
                min="0"
                step="0.01"
                required
                value={formData.sellingPrice}
                onChange={(e) =>
                setFormData({ ...formData, sellingPrice: e.target.value })
                }
                className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <div className="mt-6 flex justify-end gap-2">
                <button
                type="button"
                onClick={() => {
                  setShowAddSale(false);
                  setError("");
                }}
                className="rounded-md border border-border px-4 py-2 text-sm text-gray-400"
                >
                Cancel
                </button>
                <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2 text-sm text-white"
                >
                Save
                </button>
            </div>
            </form>
        </div>
        )}

      {/* Edit Sale Modal */}

      {editingSale && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60">
          <form
            onSubmit={submitEdit}
            className="w-full max-w-sm rounded-lg bg-surface p-6"
          >
            <h2 className="text-lg font-semibold">Edit Sale</h2>

            <input
              type="text"
              placeholder="Customer Name"
              value={formData.customerName}
              onChange={(e) =>
                setFormData({ ...formData, customerName: e.target.value })
              }
              className="mt-4 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <input
              type="number"
              placeholder="Quantity Sold"
              min="1"
              required
              value={formData.quantitySold}
              onChange={(e) =>
                setFormData({ ...formData, quantitySold: e.target.value })
              }
              className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <input
              type="number"
              placeholder="Selling Price"
              min="0"
              required
              value={formData.sellingPrice}
              onChange={(e) =>
                setFormData({ ...formData, sellingPrice: e.target.value })
              }
              className="mt-3 w-full rounded-md border border-border bg-background px-3 py-2 text-white"
            />

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="rounded-md border border-border px-4 py-2 text-sm text-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2 text-sm text-white"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-sm rounded-lg bg-surface p-6">
            <p className="text-sm text-gray-400">
              Are you sure you want to delete this sale?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-md border border-border px-4 py-2 text-sm text-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-md bg-red-600 px-4 py-2 text-sm text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sales;