import { create } from "zustand";
import { trips, type Trip } from "../_mocks_/trips";

interface TripsState {
    trips: Trip[];
    getTripById: (id: number) => Trip | undefined;
    addTrip: (trip: Trip) => void;
}

export const useTrips = create<TripsState>((set) => ({
    trips,
    getTripById: (id: number) => trips.find((trip) => trip.id === id),
    addTrip: (trip: Trip) => set((state: TripsState) => ({ trips: [...state.trips, trip] }))
}))