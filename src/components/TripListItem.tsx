import type { Trip } from "../_mocks_/trips";

interface TripListItemProps {
  trip: Trip;
}

export function TripListItem({ trip }: TripListItemProps) {
  return (
    <li>
      {trip.name} | {trip.date} | {trip.description}
    </li>
  );
}
