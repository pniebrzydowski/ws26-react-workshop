import { useState } from "react";
import { GpsCoodinates } from "./GpsCoordinates";

export function TripFields() {
  const [tripName, setTripName] = useState("");
  return (
    <>
      <label htmlFor="tripName">Trip Name</label>
      <input id="tripName" type="text" name="name" value={tripName} onChange={(e) => setTripName(e.target.value)} />

      {tripName && <GpsCoodinates tripName={tripName} />}
    </>
  );
}
