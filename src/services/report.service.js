import api from "./api";

export const fetchSalesReport = async (params = {}) => {
  const response = await api.get("/sales", { params });
  return response.data.sales;
};