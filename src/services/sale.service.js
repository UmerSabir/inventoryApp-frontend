import api from "./api";

export const createSale = async (saleData) => {
  const response = await api.post("/sales", saleData);
  return response.data;
};

export const fetchSales = async (params = {}) => {
  const response = await api.get("/sales", { params });
  return response.data.sales;
};


export const updateSale = async (saleId, data) => {
  const response = await api.put(`/sales/${saleId}`, data);
  return response.data;
};


export const deleteSale = async (saleId) => {
  const response = await api.delete(`/sales/${saleId}`);
  return response.data;
};
