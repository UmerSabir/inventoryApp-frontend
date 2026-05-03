import api from "./api";

export const fetchInventoryOverview = async () => {
  const response = await api.get("/dashboard/inventory-overview");
  return response.data;
};

export const fetchDailySales = async () => {
  const response = await api.get("/dashboard/daily-sales");
  return response.data;
};

export const fetchMonthlySales = async () => {
  const response = await api.get("/dashboard/monthly-sales");
  return response.data;
};

export const fetchTopSellingItems = async () => {
  const response = await api.get("/dashboard/top-selling-items");
  return response.data;
};

export const fetchLowStockItems = async () => {
  const response = await api.get("/dashboard/low-stock");
  return response.data;
};
``