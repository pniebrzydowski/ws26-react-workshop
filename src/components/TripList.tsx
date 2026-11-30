import { trips } from "../_mocks_/trips";
import { TripListItem } from "./TripListItem";

export function TripList() {
  return (
    <>
      {trips.length < 2 && <p>Hey, you need to plan more trips!</p>}

      <ul>
        {trips.map((trip) => (
          <TripListItem key={trip.id} trip={trip} />
        ))}
      </ul>
    </>
  );
}
