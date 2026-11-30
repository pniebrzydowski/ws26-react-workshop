import { Link } from "@tanstack/react-router";
import type { Trip } from "../_mocks_/trips";
import styles from "./TripListItem.module.css";

interface TripListItemProps {
  trip: Trip;
  isLastClicked?: boolean;
  onButtonClick: (tripId: Trip["id"]) => void;
}

export function TripListItem({ trip, isLastClicked, onButtonClick }: TripListItemProps) {
  return (
    <li className={isLastClicked ? styles.yellow : ""}>
      {trip.name} | {trip.date} | {trip.description} |{" "}
      <Link to="/trip-detail/$tripId" params={{ tripId: String(trip.id) }}>
        Go to details
      </Link>
      <button
        type="button"
        onClick={() => {
          onButtonClick(trip.id);
        }}
      >
        Which trip?
      </button>
    </li>
  );
}
