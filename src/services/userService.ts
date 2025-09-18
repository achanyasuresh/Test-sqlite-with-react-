import { api } from "../api";
import type { User } from "../types";

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get("/api");
  return res.data.users;
};

export const addUser = async (name: string, email: string): Promise<User> => {
  const res = await api.post("/api", { name, email });
  return { id: res.data.id, name, email };
};

export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(`/api?id=${id}`);
};
