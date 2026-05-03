import api from "./api";

export const fetchItems = async () => {
  const response = await api.get("/items");
  return response.data.items;
};

export const createItem = async (itemData) => {
  const response = await api.post("/items", itemData);
  return response.data;
};

export const updateItem = async (id, updatedData) => {
  const response = await api.put(`/items/${id}`, updatedData);
  return response.data;
};

export const deleteItem = async (id) => {
  const response = await api.delete(`/items/${id}`);
  return response.data;
};