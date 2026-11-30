import { createFileRoute } from "@tanstack/react-router";
import { trips } from "../_mocks_/trips";

export const Route = createFileRoute("/trip-detail/$tripId")({
  component: RouteComponent,
  loader: async ({ params }) => {
    const { tripId } = params;
    const trip = trips.find((trip) => trip.id === Number(tripId));
    return { trip };
  },
});

function RouteComponent() {
  const { tripId } = Route.useParams();
  const { trip } = Route.useLoaderData();

  return (
    <>
      <h2>Trip Detail</h2>
      <p>ID: {tripId}</p>
      {trip ? (
        <>
          <p>Name: {trip.name}</p>
          <p>Date: {trip.date}</p>
          <p>Description: {trip.description}</p>
        </>
      ) : (
        <p>Trip not found</p>
      )}
    </>
  );
}
