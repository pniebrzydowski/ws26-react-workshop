import { useState } from "react";
import { trips, type Trip } from "../_mocks_/trips";
import { TripListItem } from "./TripListItem";

export function TripList() {
  const [lastClickedTrip, setLastClickedTrip] = useState<Trip["id"]>();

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
