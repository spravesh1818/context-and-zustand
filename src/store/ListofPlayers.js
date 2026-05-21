import { create } from "zustand";



export const useListofPlayers = create((set, get) => ({
    players: ["John", "Jane", "Jim", "Jill"],
    getPlayers: () => get().players,
}));