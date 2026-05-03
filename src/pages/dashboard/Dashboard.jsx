import { useEffect, useState } from "react";
import {
  fetchInventoryOverview,
  fetchDailySales,
  fetchMonthlySales,
  fetchTopSellingItems
} from "../../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [
          inventory,
          daily,
          monthly,
          topSelling
        ] = await Promise.all([
          fetchInventoryOverview(),
          fetchDailySales(),
          fetchMonthlySales(),
          fetchTopSellingItems()
        ]);

        setData({
          inventory,
          daily,
          monthly,
          topSelling
        });
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="text-gray-400">Loading dashboard…</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="mt-6 grid grid-cols-4 gap-4">
        <Stat label="Items" value={data.inventory.totalItems} />
        <Stat label="Stock Qty" value={data.inventory.totalStockQuantity} />
        <Stat label="Sales Today" value={data.daily.totalSalesToday} />
        <Stat label="Profit Today" value={data.daily.totalProfitToday} />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Stat label="Monthly Sales" value={data.monthly.totalSalesThisMonth} />
        <Stat label="Monthly Profit" value={data.monthly.totalProfitThisMonth} />
        <Stat label="Transactions" value={data.monthly.totalTransactions} />
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold">Top Selling Items</h2>

        <table className="mt-4 w-full text-sm border border-border">
          <thead className="bg-surface text-gray-400">
            <tr>
              <th className="px-4 py-2 text-left">Item</th>
              <th className="px-4 py-2 text-left">Sold</th>
              <th className="px-4 py-2 text-left">Revenue</th>
              <th className="px-4 py-2 text-left">Profit</th>
            </tr>
          </thead>
          <tbody>
            {data.topSelling.map(item => (
              <tr key={item.itemId} className="border-t border-border">
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">{item.totalQuantitySold}</td>
                <td className="px-4 py-2">{item.totalRevenue}</td>
                <td className="px-4 py-2">{item.totalProfit}</td>
              </tr>
            ))}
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
      <div className="mt-1 text-xl font-semibold text-white">
        {value}
      </div>
    </div>
  );
}

export default Dashboard;