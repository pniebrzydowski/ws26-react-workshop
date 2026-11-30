import { createFileRoute } from "@tanstack/react-router";
import { TripList } from "../components/TripList";

export const Route = createFileRoute("/trip-overview")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <h2>Trip Overview</h2>
      <TripList />
    </>
  );
}
