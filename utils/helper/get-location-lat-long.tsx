"use client";
import { useEffect, useState } from "react";

export const useCurrentLocation = () => {
  const [location, setLocation] = useState<{
    lat: number | null;
    lng: number | null;
    error: string;
    locationName: string;
    getLocationLoading: boolean;
  }>({
    lat: null,
    lng: null,
    error: "",
    locationName: "",
    getLocationLoading: true,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation not supported",
        getLocationLoading: false,
      }));
      return;
    }

    setLocation((prev) => ({ ...prev, getLocationLoading: true }));

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        try {
          const res = await fetch(
            `https://corsproxy.io/?https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
          );
          const data = await res.json();

          setLocation({
            lat,
            lng,
            error: "",
            locationName: data?.display_name || "Location name not found",
            getLocationLoading: false,
          });
        } catch {
          setLocation({
            lat,
            lng,
            error: "Unable to fetch address",
            locationName: "",
            getLocationLoading: false,
          });
        }
      },
      (err) => {
        setLocation({
          lat: null,
          lng: null,
          error: err.message || "Failed to get location",
          locationName: "",
          getLocationLoading: false,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  }, []);

  return location;
};
