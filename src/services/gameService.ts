import { api } from "../api";
import type { Game } from "../types";

export const getGames = async (): Promise<Game[]> => {
  const res = await api.get("/api/games"); // backend route for gametable
  return res.data.games;
};

export const addGame = async (name: string, email: string): Promise<Game> => {
  const res = await api.post("/api/games", { name, email });
  return { id: res.data.id, name, email };
};

export const deleteGame = async (id: number): Promise<void> => {
  await api.delete(`/api/games?id=${id}`);
};
