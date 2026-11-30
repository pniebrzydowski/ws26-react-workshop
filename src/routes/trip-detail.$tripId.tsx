import { createFileRoute } from "@tanstack/react-router";
import { useTrips } from "../store/useTrips";
import { GpsCoodinates } from "../components/GpsCoordinates";

export const Route = createFileRoute("/trip-detail/$tripId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { tripId } = Route.useParams();
  const getTripById = useTrips((state) => state.getTripById);
  const trip = getTripById(Number(tripId));

  return (
    <>
      <h2>Trip Detail</h2>
      <p>ID: {tripId}</p>
      {trip ? (
        <>
          <p>Name: {trip.name}</p>
          <p>Date: {trip.date}</p>
          <p>Description: {trip.description}</p>
          <GpsCoodinates tripName={trip.name} />
        </>
      ) : (
        <p>Trip not found</p>
      )}
    </>
  );
}
