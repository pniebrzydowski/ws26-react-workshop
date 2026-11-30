import { useGpsCoordinates } from "../hooks/useGpsCoordinates";

interface GpsCoordinatesProps {
  tripName: string;
}

export function GpsCoodinates({ tripName }: GpsCoordinatesProps) {
  const { gpsCoordinates, isLoading } = useGpsCoordinates(tripName);

  if (isLoading) return <p>Loading GPS coordinates...</p>;
  if (!gpsCoordinates) return <p>GPS coordinates not found</p>;

  return (
    <>
      <p>Latitude: {gpsCoordinates.latitude}</p>
      <p>Longitude: {gpsCoordinates.longitude}</p>
    </>
  );
}
