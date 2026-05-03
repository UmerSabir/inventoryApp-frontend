import { useEffect, useState } from "react";
import { fetchSalesReport } from "../../services/report.service";
import useAuthStore from "../../store/authStore";
import useUIStore from "../../store/uiStore";

function Reports() {
  const { user } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  const role = user?.role;

  const canViewReports = role === "OWNER" || role === "MANAGER";

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    customer: ""
  });

  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadReport = async () => {
    setLoading(true);

    // ✅ Use `search` instead of `customer` (case‑insensitive backend regex)
    const data = await fetchSalesReport({
      search: filters.customer || undefined,
      startDate: filters.startDate || undefined,
      endDate: filters.endDate || undefined
    });

    setSales(data);
    showToast("Report updated");
    setLoading(false);
  };

  useEffect(() => {
    if (canViewReports) {
      loadReport();
    }
  }, []);

  if (!canViewReports) {
    return (
      <div className="text-sm text-gray-400">
        You are not allowed to view reports.
      </div>
    );
  }

  const totalRevenue = sales.reduce(
    (sum, s) => sum + s.quantitySold * s.sellingPrice,
    0
  );

  const totalProfit = sales.reduce((sum, s) => sum + s.profit, 0);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Reports & Profit Summary</h1>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-4 gap-4 rounded-lg border border-border bg-surface p-4">
        {/* ✅ Start Date */}
        <div>
          <label className="text-xs text-gray-400">Start Date</label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              setFilters({ ...filters, startDate: e.target.value })
            }
            className="mt-1 w-full rounded-md bg-background border px-3 py-2 text-white"
          />
        </div>

        {/* ✅ End Date */}
        <div>
          <label className="text-xs text-gray-400">End Date</label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              setFilters({ ...filters, endDate: e.target.value })
            }
            className="mt-1 w-full rounded-md bg-background border px-3 py-2 text-white"
          />
        </div>

        {/* ✅ Case‑insensitive customer search */}
        <div>
          <label className="text-xs text-gray-400">Customer Name</label>
          <input
            placeholder="Search customer"
            value={filters.customer}
            onChange={(e) =>
              setFilters({ ...filters, customer: e.target.value })
            }
            className="mt-1 w-full rounded-md bg-background border px-3 py-2 text-white"
          />
        </div>

        <button
  onClick={loadReport}
  disabled={loading}
  className={`self-end rounded-md bg-primary px-4 py-2 text-white ${
    loading ? "opacity-60 cursor-not-allowed" : ""
  }`}
>
  {loading ? "Loading…" : "Apply Filters"}
</button>
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <Stat label="Total Revenue" value={totalRevenue} />
        <Stat label="Total Profit" value={totalProfit} />
        <Stat label="Transactions" value={sales.length} />
      </div>

      {/* Table */}
      <div className="mt-8 overflow-hidden rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-surface text-gray-400">
            <tr>
              <th className="px-4 py-2 text-left">Item</th>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Qty</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Profit</th>
              <th className="px-4 py-2 text-left">Date</th>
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
                <td className="px-4 py-2 text-gray-400">
                  {new Date(sale.saleDate).toLocaleDateString()}
                </td>
              </tr>
            ))}

            {sales.length === 0 && !loading && (
              <tr>
                <td
                  colSpan="6"
                  className="px-4 py-6 text-center text-gray-400"
                >
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="text-xs text-gray-400">{label}</div>
      <div className="mt-1 text-xl font-semibold">{value}</div>
    </div>
  );
}

export default Reports;