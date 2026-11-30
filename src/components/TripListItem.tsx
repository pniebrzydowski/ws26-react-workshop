import { Link } from "@tanstack/react-router";
import type { Trip } from "../_mocks_/trips";

interface TripListItemProps {
  trip: Trip;
}

export function TripListItem({ trip }: TripListItemProps) {
  return (
    <li>
      {trip.name} | {trip.date} | {trip.description} |{" "}
      <Link to="/trip-detail/$tripId" params={{ tripId: String(trip.id) }}>
        Go to details
      </Link>
    </li>
  );
}
