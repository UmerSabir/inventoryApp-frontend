import { useEffect, useState } from "react";
import {
  fetchItems,
  createItem,
  updateItem,
  deleteItem
} from "../../services/item.service";
import useAuthStore from "../../store/authStore";
import useUIStore from "../../store/uiStore";

function Items() {
  const { user } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  const role = user?.role;

  const canAdd = role === "OWNER" || role === "MANAGER";
  const canEdit = role === "OWNER" || role === "MANAGER";
  const canDelete = role === "OWNER";

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    quantity: "",
    purchasePrice: "",
    sellingPrice: ""
  });

  const [submitting, setSubmitting] = useState(false);

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
    } catch {
      setError("Failed to load items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      sku: "",
      category: "",
      quantity: "",
      purchasePrice: "",
      sellingPrice: ""
    });
    setEditingItemId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      quantity: Number(formData.quantity),
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice: Number(formData.sellingPrice)
    };

    try {
      if (editingItemId) {
        await updateItem(editingItemId, payload);
      } else {
        await createItem(payload);
      }

      resetForm();
      await loadItems();
    } catch {
      alert("Action failed.");
    } finally {
      setSubmitting(false);
    }
    showToast("Item saved successfully");
  };

  const confirmDelete = async () => {
    await deleteItem(itemToDelete._id);
    setShowDeleteModal(false);
    setItemToDelete(null);
    loadItems();
    showToast("Item deleted successfully");
  };

  if (loading) return <div className="text-gray-400">Loading…</div>;

  if (error) {
    return (
      <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Inventory</h1>
          <p className="mt-1 text-sm text-gray-400">
            Manage your inventory items.
          </p>
        </div>

        {canAdd && (
          <button
            onClick={() => setShowForm(true)}
            className="rounded-md bg-primary px-4 py-2 text-sm text-white"
          >
            Add item
          </button>
        )}
      </div>

      {showForm && canAdd && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-6 gap-4 rounded-lg border border-border bg-surface p-4"
        >
          {["name", "sku", "category"].map((field) => (
            <input
              key={field}
              name={field}
              placeholder={field}
              value={formData[field]}
              onChange={(e) =>
                setFormData({ ...formData, [field]: e.target.value })
              }
              required
              className="rounded-md bg-background border border-border px-3 py-2 text-white"
            />
          ))}

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={(e) =>
              setFormData({ ...formData, quantity: e.target.value })
            }
            required
            className="rounded-md bg-background border border-border px-3 py-2 text-white"
          />

          <input
            type="number"
            name="purchasePrice"
            placeholder="Purchase price"
            value={formData.purchasePrice}
            onChange={(e) =>
              setFormData({ ...formData, purchasePrice: e.target.value })
            }
            required
            className="rounded-md bg-background border border-border px-3 py-2 text-white"
          />

          <input
            type="number"
            name="sellingPrice"
            placeholder="Selling price"
            value={formData.sellingPrice}
            onChange={(e) =>
              setFormData({ ...formData, sellingPrice: e.target.value })
            }
            required
            className="rounded-md bg-background border border-border px-3 py-2 text-white"
          />

          <div className="col-span-6 flex gap-2">
            
<button
  disabled={submitting}
  className={`bg-primary px-4 py-2 text-white rounded-md ${
    submitting ? "opacity-60 cursor-not-allowed" : ""
  }`}
>
  {submitting
    ? editingItemId
      ? "Updating…"
      : "Saving…"
    : editingItemId
    ? "Update"
    : "Save"}
</button>

            <button
              type="button"
              onClick={resetForm}
              className="border px-4 py-2 rounded-md"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <table className="mt-6 w-full border border-border text-sm">
        <thead className="bg-surface text-gray-400">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">SKU</th>
            <th className="px-4 py-2 text-left">Qty</th>
            <th className="px-4 py-2 text-left">Price</th>
            {(canEdit || canDelete) && (
              <th className="px-4 py-2 text-left">Actions</th>
            )}
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item._id} className="border-t border-border">
              <td className="px-4 py-2">{item.name}</td>
              <td className="px-4 py-2">{item.sku}</td>
              <td className="px-4 py-2">{item.quantity}</td>
              <td className="px-4 py-2">{item.sellingPrice}</td>

              {(canEdit || canDelete) && (
                <td className="px-4 py-2 flex gap-3">
                  {canEdit && (
                    <button
                      className="text-primary"
                      onClick={() => {
                        setEditingItemId(item._id);
                        setFormData(item);
                        setShowForm(true);
                      }}
                    >
                      Edit
                    </button>
                  )}

                  {canDelete && (
                    <button
                      className="text-red-400"
                      onClick={() => {
                        setItemToDelete(item);
                        setShowDeleteModal(true);
                      }}
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60">
          <div className="bg-surface p-6 rounded-lg w-80">
            <h3 className="text-lg text-white">Delete Item</h3>
            <p className="mt-2 text-gray-400">
              Delete {itemToDelete.name}?
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>
              
<button
  onClick={confirmDelete}
  disabled={submitting}
  className={`bg-red-600 text-white px-3 py-1 rounded ${
    submitting ? "opacity-60 cursor-not-allowed" : ""
  }`}
>
  {submitting ? "Deleting…" : "Delete"}
</button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Items;