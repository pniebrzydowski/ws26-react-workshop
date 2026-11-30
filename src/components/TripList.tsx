import { useState } from "react";
import type { Trip } from "../_mocks_/trips";
import { TripListItem } from "./TripListItem";
import { useTrips } from "../store/useTrips";

export function TripList() {
  const [lastClickedTrip, setLastClickedTrip] = useState<Trip["id"]>();
  const trips = useTrips((state) => state.trips);

  return (
    <>
      {trips.length < 2 && <p>Hey, you need to plan more trips!</p>}

      <ul>
        {trips.map((trip) => (
          <TripListItem key={trip.id} trip={trip} onButtonClick={setLastClickedTrip} isLastClicked={lastClickedTrip === trip.id} />
        ))}
      </ul>
    </>
  );
}
