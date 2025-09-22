import axios from "axios";

const API = "http://127.0.0.1:5000/items";

export interface Item {
  id?: number;
  title: string;
  description: string;
}

// ✅ Explicit generic with AxiosResponse
export const getItems = async () => {
  const res = await axios.get<Item[]>(API);
  return res;
};

export const addItem = async (item: Item) => {
  const res = await axios.post(API, item);
  return res;
};

export const deleteItem = async (id: number) => {
  const res = await axios.delete(`${API}/${id}`);
  return res;
};
