import { useEffect, useState } from "react";

interface GpsCoordinatesOutput {
    gpsCoordinates: { latitude: number; longitude: number } | undefined;
    isLoading: boolean;
}

export const useGpsCoordinates = (tripName: string): GpsCoordinatesOutput => {
    const [gpsCoordinates, setGpsCoordinates] = useState<{ latitude: number; longitude: number }>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getGeoLocationFromName = async (name: string) => {
            const urlParams = `?name=${name}`;
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search${urlParams}`);
            const json = await response.json();
            return json;
        };

        getGeoLocationFromName(tripName).then((data) => {
            const { latitude, longitude } = data.results[0];
            setGpsCoordinates({ latitude, longitude });
            setIsLoading(false);
            console.log("gps data:", data);
        });

        return () => {
            // clean up
        };
    }, [tripName]);

    return { gpsCoordinates, isLoading };
};